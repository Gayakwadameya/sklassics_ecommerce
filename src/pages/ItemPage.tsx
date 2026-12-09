import "../styles/catalog-variants.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { addProductToCart } from "../lib/guestCart";
import { productDetailHref } from "../lib/productLinks";
import { findCatalogDetail } from "../lib/catalogProductLookup";
import { estimatedDelivery, productMoney } from "../lib/estimatedDelivery";
import type { CatalogCategory, CatalogItem, ProductMedia } from "../services/coreCommerceApi";
import "../styles/item-ecommerce.css";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
type Offer = { code: string; product_ids: string[]; discount_type: string; discount_value: number; minimum_order_amount: number; applicable_to?: string };
type RelatedProduct = { item: CatalogItem; category: CatalogCategory; priority: number };
const detailPath = (_c: CatalogCategory, item: CatalogItem) => productDetailHref(item.id);
const imageOf = (item: CatalogItem) => item.image_url || item.media?.find(m => m.type === "image")?.url || "";
function comparePrice(item: CatalogItem) { return Math.max(Number(item.price) || 0, Number(item.compare_price) || 0, Number(item.regular_price) || 0); }
function discountPercent(item: CatalogItem) { const mrp = comparePrice(item), price = Number(item.price) || 0; return mrp > price && price >= 0 ? Math.round((mrp - price) / mrp * 100) : 0; }
function ProductImage({ item, className = "" }: { item: CatalogItem; className?: string }) {
  const [failed, setFailed] = useState(false);
  const image = imageOf(item);
  useEffect(() => setFailed(false), [image]);
  return image && !failed ? <img className={className} src={image} alt={item.name} loading="lazy" onError={() => setFailed(true)} /> : <div className="ec-product-no-photo">Image coming soon</div>;
}
export function ItemPage() {
  const { categorySlug, itemSlug, itemId } = useParams();
  const navigate = useNavigate();
  const location=useLocation();
  const initialVariantId=new URLSearchParams(location.search).get("variant")||"";
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState("");
  const [selectedVariantId, setSelectedVariantId] = useState("");
  const relatedRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    Promise.all([
      fetch(`${BASE}/react/api/catalog/categories`, { signal: controller.signal, cache: "no-store" }).then(async r => { if (!r.ok) throw new Error("Product catalogue unavailable"); return r.json(); }),
      fetch(`${BASE}/react/api/store/product-offers`, { signal: controller.signal, cache: "no-store" }).then(r => r.ok ? r.json() : {}).catch(() => ({})),
    ]).then(([catalog, offerData]) => {
      setCategories(Array.isArray(catalog.categories) ? catalog.categories : []);
      setOffers(Array.isArray(offerData.offers) ? offerData.offers : []);
      setError("");
    }).catch(e => { if (!controller.signal.aborted) setError(e instanceof Error ? e.message : "Unable to load product"); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  useEffect(() => { setSelectedMedia(""); setSelectedVariantId(""); setQuantity(1); setAdded(false); setError(""); window.scrollTo?.({ top: 0, behavior: "auto" }); }, [categorySlug, itemSlug, itemId, location.search]);
  const matched = useMemo(() => findCatalogDetail(categories, { itemId, categorySlug, itemSlug }),
    [categories, itemId, categorySlug, itemSlug]);
  const category = matched?.category;
  const item = matched?.item;
  // Prefer a stocked option on first visit. A customer may still explicitly
  // select an out-of-stock color/size to see that specific variant.
  const selectedVariant = item?.variants?.find(v=>v.id===(selectedVariantId || initialVariantId || itemId))
    || item?.variants?.find(v=>Number(v.stock_quantity)>0)
    || item?.variants?.[0];
  const variantAttributes = item?.variants ? Array.from(new Set(item.variants.flatMap(v=>['color','size','material','capacity','style','weight','model'].filter(key=>Boolean((v as unknown as Record<string,unknown>)[key]))))) : [];
  const variantItem: CatalogItem | undefined = item && selectedVariant ? {...item,...selectedVariant,id:selectedVariant.id,image_url:selectedVariant.image_url || item.image_url,
    name:`${item.name} — ${variantAttributes.map(a=>String((selectedVariant as unknown as Record<string,unknown>)[a] || '')).filter(Boolean).join(' / ')}`,
    stock_quantity:selectedVariant.stock_quantity,price:selectedVariant.price,delivery_extra_fee:selectedVariant.delivery_extra_fee ?? item.delivery_extra_fee} : item;
  const chooseVariant = (attr:string,value:string) => {
    if(!item?.variants?.length)return;
    const selected = selectedVariant;
    const compatible = item.variants.find(v=>String((v as unknown as Record<string,unknown>)[attr]||'')===value &&
      variantAttributes.every(other=>other===attr || !(selected as unknown as Record<string,unknown>)?.[other] ||
        (v as unknown as Record<string,unknown>)[other]===(selected as unknown as Record<string,unknown>)[other]));
    const next = compatible || item.variants.find(v=>String((v as unknown as Record<string,unknown>)[attr]||'')===value);
    if(next){setSelectedVariantId(next.id);setSelectedMedia(next.image_url || '');setQuantity(1);setAdded(false);}
  };
  const media = useMemo(() => {
    if (!item) return [];
    const files: ProductMedia[] = [...(item.media || [])];
    for(const v of item.variants || []) if(v.image_url && !files.some(m=>m.url===v.image_url)) files.push({type:'image',url:v.image_url,name:[v.color,v.size].filter(Boolean).join(' / ') || 'Variant photo'});
    if (item.image_url) {
      const cover = files.find(f => f.url === item.image_url);
      const remainder = files.filter(f => f.url !== item.image_url);
      files.splice(0, files.length, cover || { type: "image", url: item.image_url, name: item.name }, ...remainder);
    }
    return files.filter(f => Boolean(f.url));
  }, [item]);
  const active = media.find(x => x.url === selectedMedia) || (selectedVariant?.image_url ? {type:'image' as const,url:selectedVariant.image_url,name:'Selected color'} : undefined) || media[0];
  const recommendations = useMemo(() => {
    if (!category || !item) return [];
    const categoryParent = category.parent_id || category.id;
    const related: RelatedProduct[] = [];
    for (const cat of categories) for (const other of cat.items || []) {
      if (other.id === item.id || other.is_active === false) continue;
      const sameCategory = cat.id === category.id;
      const sameGroup = !!item.group_name && item.group_name.toLowerCase() === (other.group_name || "").toLowerCase();
      const sameParent = (cat.parent_id || cat.id) === categoryParent;
      if (sameCategory || sameGroup || sameParent) related.push({ item: other, category: cat, priority: sameGroup ? 0 : sameCategory ? 1 : 2 });
    }
    return related.sort((a, b) => a.priority - b.priority || a.item.name.localeCompare(b.item.name)).slice(0, 18);
  }, [categories, item, category]);
  const price = Number(variantItem?.price) || 0;
  const mrp = variantItem ? comparePrice(variantItem) : 0;
  const off = variantItem ? discountPercent(variantItem) : 0;
  const stock = Math.max(0, Number(variantItem?.stock_quantity) || 0);
  const maxQuantity = Math.min(99, stock);
  const highlights = (item?.highlights || "").split(/\r?\n/).map(s => s.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);
  const specifications = (item?.specifications || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean).map(s => { const index = s.indexOf(":"); return index >= 0 ? [s.slice(0, index).trim(), s.slice(index + 1).trim()] : ["Detail", s]; });
  const validOffers = item ? offers.filter(x => x.applicable_to === "all" || x.applicable_to === "catalogue" || x.product_ids.includes(item.id)) : [];
  const add = async (goToCheckout = false) => {
    if (!variantItem || !stock || quantity > stock) return;
    setBusy(true); setError(""); setAdded(false);
    try { await addProductToCart(variantItem, quantity); setAdded(true); if (goToCheckout) navigate("/store/checkout"); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to add product to cart"); }
    finally { setBusy(false); }
  };
  return <main className="ec-item-page">
    <nav className="ec-item-breadcrumb" aria-label="Breadcrumb"><Link to="/categories">Store</Link><span>›</span>{category && <><Link to={`/categories/${encodeURIComponent(category.slug)}`}>{category.name}</Link><span>›</span></>}{item?.group_name && <><span>{item.group_name}</span><span>›</span></>}{item?.name || "Product"}</nav>
    {loading ? <p className="ec-item-state">Loading product details…</p> : !item || !category ? <section className="ec-item-state" role="alert">{error || "This product link is no longer valid or the product is inactive. Browse the current catalogue for available items."} <Link to="/categories">Browse products</Link></section> : <>
      <div className="ec-item-layout">
        <section className="ec-item-gallery" aria-label="Product images and videos">
          <div className="ec-item-thumbs" aria-label="Select product media">{media.map((m, idx) => <button key={`${m.url}-${idx}`} type="button" className={active?.url === m.url ? "selected" : ""} onClick={() => setSelectedMedia(m.url)} aria-label={`Show ${m.type} ${idx + 1}`} aria-pressed={active?.url === m.url}>
            {m.type === "image" ? <img src={m.url} alt="" loading="lazy" /> : m.type === "video" ? <span>▶<small>Video</small></span> : <span>▤<small>File</small></span>}</button>)}</div>
          <div className="ec-item-main-media">
            {active?.type === "image" ? <><img key={active.url} src={active.url} alt={item.name} onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement?.classList.add("ec-media-failed"); }} /><a className="ec-item-full-view" href={active.url} rel="noopener noreferrer" target="_blank">Click to see full view</a></> : active?.type === "video" ? <video key={active.url} src={active.url} controls playsInline preload="metadata" /> : active ? <a href={active.url} className="ec-item-document" rel="noopener noreferrer" target="_blank">Open {active.name || "product document"}</a> : <div className="ec-item-no-image">Photo coming soon</div>}
          </div>
          {media.length > 1 && <div className="ec-item-media-count">{media.filter(m => m.type === "image").length} photos · {media.filter(m => m.type === "video").length} videos</div>}
        </section>
        <section className="ec-item-info">
          <h1>{item.name}</h1>
          {item.brand && <p className="ec-brand">Brand: <strong>{item.brand}</strong></p>}
          {item.group_name && <Link className="ec-category" to={`/categories/${encodeURIComponent(category.slug)}?group=${encodeURIComponent(item.group_name)}`}>{item.group_name}</Link>}
          <div className="ec-item-price-panel"><div className="ec-price-main">{off > 0 && <span className="ec-discount">-{off}%</span>}<span>₹{productMoney(price)}</span></div>{mrp > price && <p className="ec-mrp">M.R.P.: <s>₹{productMoney(mrp)}</s></p>}<p className="ec-tax-note">Final shipping and taxes are calculated at checkout.</p></div>
          {variantAttributes.length > 0 && <section className="rv-shop-options" aria-label="Choose product variation"><h2>Choose color, size &amp; options</h2>
            {variantAttributes.map(attr=> <div className="rv-shop-option" key={attr}><strong>{attr[0].toUpperCase()+attr.slice(1)}</strong><div className="rv-swatch-list">
              {Array.from(new Set((item?.variants||[]).map(v=>String((v as unknown as Record<string,unknown>)[attr]||'')).filter(Boolean))).map(value=>
                <button key={value} type="button" className={String((selectedVariant as unknown as Record<string,unknown>)?.[attr]||'')===value?'selected':''} onClick={()=>chooseVariant(attr,value)} aria-pressed={String((selectedVariant as unknown as Record<string,unknown>)?.[attr]||'')===value}>
                  {attr==='color' && <span className="rv-color-dot" style={{backgroundColor:/^[#a-zA-Z0-9(), .%-]+$/.test(value)?value:'#ddd'}}/>}{value}</button>)}
            </div></div>)}
            <p className="rv-variant-summary">Selected variant: <strong>{variantAttributes.map(a=>String((selectedVariant as unknown as Record<string,unknown>)?.[a]||'')).filter(Boolean).join(' / ')}</strong> · ₹{productMoney(price)} · {stock} in stock</p>
          </section>}
          {validOffers.length > 0 && <div className="ec-offers"><h2>🏷 Available coupons</h2><div className="ec-offer-list">{validOffers.map(o => <div key={o.code} className="ec-offer-card"><strong>{o.code}</strong><span>{o.discount_type === "fixed" ? `₹${productMoney(o.discount_value)}` : `${o.discount_value}%`} off with code</span><small>Apply at checkout{o.minimum_order_amount > 0 ? ` · Min. ₹${productMoney(o.minimum_order_amount)}` : ""}</small></div>)}</div></div>}
          <div className="ec-trust-row"><span>🔒 Secure checkout</span><span>📦 Estimated {estimatedDelivery(item.delivery_days)}</span>{Number(item.return_days) > 0 && <span>↩ {item.return_days}-day returns</span>}</div>
          {specifications.length > 0 && <table className="ec-spec-table"><tbody>{specifications.map(([key, value], idx) => <tr key={idx}><th scope="row">{key}</th><td>{value}</td></tr>)}</tbody></table>}
          <div className="ec-about"><h2>About this item</h2>{highlights.length ? <ul>{highlights.map((line, index) => <li key={index}>{line}</li>)}</ul> : item.description ? <p>{item.description}</p> : <p>Product details will be added soon.</p>}</div>
          {item.warranty && <div className="ec-warranty"><h2>Warranty and support</h2><p>{item.warranty}</p></div>}
          {media.some(m => m.type === "document") && <div className="ec-item-documents"><h2>Product documents</h2>{media.filter(m => m.type === "document").map((m, i) => <a key={`${m.url}-${i}`} target="_blank" rel="noopener noreferrer" href={m.url}>📄 {m.name || "Document"}</a>)}</div>}
        </section>
        <aside className="ec-buy-panel" aria-label="Purchase product"><div className="ec-buy-price">₹{productMoney(price)}</div><p className="ec-buy-date">Estimated delivery <strong>{estimatedDelivery(item.delivery_days)}</strong></p><p className="ec-delivery-note">Based on ordering today. Actual delivery may change at checkout.</p>{Number(variantItem?.delivery_extra_fee || 0) > 0 && <p className="ec-delivery-note"><strong>Extra handling fee: ₹{productMoney(Number(variantItem?.delivery_extra_fee))} per unit.</strong> This may be waived if the order qualifies under current delivery settings.</p>}<p className={stock > 0 ? "ec-buy-stock in-stock" : "ec-buy-stock"}>{stock > 0 ? `In stock (${stock} available)` : "Out of stock"}</p>
          <label className="ec-buy-quantity">Quantity <select value={Math.min(quantity, Math.max(1, maxQuantity))} disabled={!stock} onChange={e => setQuantity(Number(e.target.value))}>{Array.from({ length: maxQuantity }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}</option>)}</select></label>
          <button type="button" className="ec-add-btn" disabled={!stock || busy} onClick={() => void add()}>{busy ? "Adding…" : "Add to Cart"}</button>
          <button type="button" className="ec-buy-btn" disabled={!stock || busy} onClick={() => void add(true)}>Buy Now</button>
          {added && <p role="status" className="ec-item-success">Added to cart. <Link to="/store/cart">View cart</Link></p>}{error && <p role="alert" className="ec-item-error">{error}</p>}
          <dl className="ec-buy-meta"><dt>Ships from</dt><dd>Rudraamshika</dd><dt>Sold by</dt><dd>Rudraamshika</dd><dt>Payment</dt><dd>Secure checkout</dd>{variantItem?.sku && <><dt>SKU</dt><dd>{variantItem.sku}</dd></>}</dl>
          <p className="ec-buy-login">You can add items without signing in. Login or register only at checkout.</p>
        </aside>
      </div>
      {recommendations.length > 0 && <section className="ec-recommendations" aria-label="Similar products"><div className="ec-related-heading"><h2>More items to explore</h2><div><button type="button" aria-label="Scroll recommendations left" onClick={() => relatedRef.current?.scrollBy({ left: -660, behavior: "smooth" })}>‹</button><button type="button" aria-label="Scroll recommendations right" onClick={() => relatedRef.current?.scrollBy({ left: 660, behavior: "smooth" })}>›</button></div></div><div className="ec-related-scroller" ref={relatedRef}>{recommendations.map(({ item: other, category: cat }) => <Link key={other.id} className="ec-related-item" to={detailPath(cat, other)}><div className="ec-related-image"><ProductImage item={other}/></div><span className="ec-related-name">{other.name}</span><div className="ec-related-price">{discountPercent(other) > 0 && <span>-{discountPercent(other)}% </span>}₹{productMoney(other.price)}</div>{comparePrice(other) > Number(other.price) && <small>M.R.P.: <s>₹{productMoney(comparePrice(other))}</s></small>}<small>Estimated {estimatedDelivery(other.delivery_days)}</small></Link>)}</div></section>}
    </>}
  </main>;
}
