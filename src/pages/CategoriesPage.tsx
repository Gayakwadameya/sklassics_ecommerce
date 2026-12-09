
// import { useEffect, useMemo, useState } from "react";
// import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
// import type { CatalogCategory, CatalogItem } from "../services/coreCommerceApi";
// import {
//   readGuestCart,
//   fetchCatalog,
//   currentSession,
//   setGuestQuantity,
// } from "../lib/guestCart";
// import {
//   addCartItem,
//   getCart,
//   updateCartItem,
//   removeCartItem,
// } from "../lib/api";
// import { JWT_AUTH_CHANGED_EVENT } from "../lib/jwtAuth";
// import { estimatedDelivery } from "../lib/estimatedDelivery";
// import { productDetailHref } from "../lib/productLinks";
// import "../styles/marketplace.css";

// const CATEGORY_EMOJIS: Record<string, string> = {
//   clothing: "👕",
//   electronics: "🎧",
//   "home & kitchen": "🏠",
//   "beauty & personal care": "✨",
//   "sports & fitness": "🏃",
//   "books & stationery": "📚",
//   "toys & games": "🧸",
// };

// const categoryIcon = (name: string) =>
//   CATEGORY_EMOJIS[name.toLowerCase()] || "🛍️";

// const linkTo = (category: CatalogCategory) =>
//   `/categories/${encodeURIComponent(category.slug)}`;

// type PublicProductOffer = {
//   code: string;
//   product_ids: string[];
//   discount_type: string;
//   discount_value: number;
//   minimum_order_amount: number;
//   applicable_to?: string;
// };

// type ProductWithOptionalAttributes = CatalogItem & Record<string, unknown>;
// type FilterKey = "brand" | "colour" | "size" | "type" | "fabric" | "pattern";

// type ProductRow = {
//   item: CatalogItem;
//   category: CatalogCategory;
//   root: CatalogCategory;
// };

// const readString = (value: unknown): string => {
//   if (typeof value === "string" || typeof value === "number") {
//     return String(value).trim();
//   }
//   return "";
// };

// function getProductAttribute(item: CatalogItem, keys: string[]): string {
//   const product = item as ProductWithOptionalAttributes;
//   for (const key of keys) {
//     const value = readString(product[key]);
//     if (value) return value;
//   }
//   return "";
// }

// function getVariantValues(
//   item: CatalogItem,
//   key: "color" | "size"
// ): string[] {
//   const variants = (item.variants || []) as Array<Record<string, unknown>>;
//   return [...new Set(
//     variants
//       .map((variant) => readString(variant[key]))
//       .filter(Boolean)
//   )];
// }

// function getFilterValues(rows: ProductRow[], key: FilterKey): string[] {
//   const values = rows.flatMap(({ item }) => {
//     if (key === "colour") return getVariantValues(item, "color");
//     if (key === "size") return getVariantValues(item, "size");

//     const fields: Record<
//       Exclude<FilterKey, "colour" | "size">,
//       string[]
//     > = {
//       brand: ["brand_name", "brand", "brandName"],
//       type: ["product_type", "type", "item_type"],
//       fabric: ["fabric_family", "fabric", "material"],
//       pattern: ["pattern", "print_type"],
//     };

//     const value = getProductAttribute(item, fields[key]);
//     return value ? [value] : [];
//   });

//   return [...new Set(values)].sort((a, b) => a.localeCompare(b));
// }

// function ProductTile({
//   item,
//   rootName,
//   offer,
//   quantity,
//   onQuantityChange,
// }: {
//   item: CatalogItem;
//   rootName: string;
//   offer?: PublicProductOffer;
//   quantity: number;
//   onQuantityChange: (item: CatalogItem, quantity: number) => Promise<void>;
// }) {
//   const stock = Math.max(
//     0,
//     Math.floor(Number(item.stock_quantity) || 0)
//   );

//   const price = Number(item.price) || 0;

//   const mrp = Math.max(
//     Number(item.compare_price) || 0,
//     Number(item.regular_price) || 0,
//     price
//   );

//   const discount =
//     mrp > price ? Math.round(((mrp - price) * 100) / mrp) : 0;

//   const money = (value: number) =>
//     Math.round(value).toLocaleString("en-IN");

//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   const change = async (next: number) => {
//     if (busy) return;

//     setBusy(true);
//     setError("");

//     try {
//       await onQuantityChange(item, next);
//     } catch (e) {
//       setError(
//         e instanceof Error ? e.message : "Unable to update cart"
//       );
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <article
//       className="market-product market-amazon-card"
//       data-product-id={item.id}
//     >
//       <Link
//         to={productDetailHref(item.id)}
//         className="market-product-photo"
//       >
//         {item.image_url ? (
//           <img
//             src={item.image_url}
//             alt={item.name}
//             loading="lazy"
//             onError={(e) => {
//               e.currentTarget.style.display = "none";
//               e.currentTarget.parentElement?.classList.add(
//                 "market-fallback"
//               );
//             }}
//           />
//         ) : null}

//         <span className="market-emoji" aria-hidden="true">
//           {categoryIcon(rootName)}
//         </span>

//         {item.is_featured ? (
//           <span className="market-choice-badge">Featured</span>
//         ) : null}

//         {item.sku?.startsWith("DEMO-") ? (
//           <small className="market-demo-tag">Demo</small>
//         ) : null}

//         <span className="market-wishlist-placeholder" aria-hidden="true">
//           ♡
//         </span>
//       </Link>

//       <div className="market-product-content">
//         <Link
//           className="market-product-title"
//           to={productDetailHref(item.id)}
//         >
//           {item.name}
//         </Link>

//         <div
//           className="market-rating-placeholder"
//           aria-label="No customer ratings yet"
//         >
//           <span aria-hidden="true">☆☆☆☆☆</span>
//           <small>No ratings yet</small>
//         </div>

//         {discount > 0 ? (
//           <div className="market-deal-line">
//             <span className="market-deal-badge">
//               {discount}% off
//             </span>
//             <span className="market-deal-caption">
//               {item.sale_active ? "Limited-time sale" : "Special price"}
//             </span>
//           </div>
//         ) : null}

//         <div className="market-price-line">
//           <span className="market-rupee">₹</span>
//           <strong>{money(price)}</strong>
//         </div>

//         {mrp > price ? (
//           <div className="market-mrp">
//             M.R.P.: <s>₹{money(mrp)}</s>{" "}
//             <span>({discount}% off)</span>
//           </div>
//         ) : null}

//         {offer ? (
//           <div className="market-product-coupon">
//             Coupon <strong>{offer.code}</strong> ·{" "}
//             {offer.discount_type === "fixed"
//               ? `₹${offer.discount_value}`
//               : `${offer.discount_value}%`}{" "}
//             extra off
//           </div>
//         ) : null}

//         {item.variants?.length ? (
//           <div
//             className="rv-card-colors"
//             aria-label="Available product colors"
//           >
//             {Array.from(
//               new Map(
//                 item.variants
//                   .filter((variant) => variant.color)
//                   .map((variant) => [
//                     variant.color!.toLowerCase(),
//                     variant,
//                   ])
//               ).values()
//             ).map((variant) => (
//               <Link
//                 key={variant.id}
//                 to={productDetailHref(item.id, variant.id)}
//                 title={`${variant.color} · from ₹${variant.price}`}
//                 aria-label={`View ${variant.color} color`}
//               >
//                 <span
//                   className="rv-color-dot"
//                   style={{
//                     backgroundColor: variant.color || "#ddd",
//                   }}
//                 />
//                 {variant.color}
//               </Link>
//             ))}
//           </div>
//         ) : null}

//         <p className="market-product-delivery">
//           Estimated delivery{" "}
//           <strong>{estimatedDelivery(item.delivery_days)}</strong>
//         </p>

//         <p className="market-product-stock">
//           {stock ? `${stock} in stock` : "Out of stock"}
//         </p>

//         {item.variants?.length ? (
//           <Link
//             className="market-tile-add"
//             to={productDetailHref(item.id)}
//           >
//             Choose color / size
//           </Link>
//         ) : quantity > 0 ? (
//           <div
//             className="market-tile-qty"
//             aria-label={`Cart quantity for ${item.name}`}
//           >
//             <button
//               type="button"
//               aria-label={`Decrease ${item.name}`}
//               disabled={busy}
//               onClick={() => void change(quantity - 1)}
//             >
//               −
//             </button>

//             <strong>{quantity}</strong>

//             <button
//               type="button"
//               aria-label={`Increase ${item.name}`}
//               disabled={busy || quantity >= stock}
//               onClick={() => void change(quantity + 1)}
//             >
//               +
//             </button>
//           </div>
//         ) : (
//           <button
//             type="button"
//             className="market-tile-add"
//             disabled={busy || !stock}
//             onClick={() => void change(1)}
//           >
//             {busy
//               ? "Adding…"
//               : stock
//                 ? "Add to Cart"
//                 : "Out of Stock"}
//           </button>
//         )}

//         {error ? (
//           <small role="alert" className="market-tile-error">
//             {error}
//           </small>
//         ) : null}

//         <Link
//           to={productDetailHref(item.id)}
//           className="market-card-detail-link"
//         >
//           View product details
//         </Link>
//       </div>
//     </article>
//   );
// }

// const CATEGORIES_PAGE_CSS = `
//   .market-store.market-store-wide {
//     --market-page-gutter: clamp(18px, 2.4vw, 48px);
//     width: 100%;
//     max-width: none;
//     min-width: 0;
//     box-sizing: border-box;
//   }

//   .market-store.market-store-wide .market-top-inner,
//   .market-store.market-store-wide .market-search-row,
//   .market-store.market-store-wide .market-layout {
//     width: 100% !important;
//     max-width: none !important;
//     margin-left: 0 !important;
//     margin-right: 0 !important;
//     padding-left: var(--market-page-gutter) !important;
//     padding-right: var(--market-page-gutter) !important;
//     box-sizing: border-box;
//   }

//   .market-store.market-store-wide .market-layout {
//     display: grid !important;
//     grid-template-columns: 280px minmax(0, 1fr);
//     align-items: start;
//     gap: 26px;
//   }

//   .market-store.market-store-wide .market-sidebar {
//     min-width: 0;
//     background: #fff;
//     border: 1px solid #e8e8e8;
//     border-radius: 8px;
//     padding: 20px;
//     box-sizing: border-box;
//     position: sticky;
//     top: 12px;
//     max-height: calc(100vh - 24px);
//     overflow-y: auto;
//   }

//   .market-store.market-store-wide .market-main {
//     min-width: 0;
//     max-width: none !important;
//     flex: 1 1 auto;
//   }

//   .market-store.market-store-wide .market-grid {
//     width: 100% !important;
//     max-width: none !important;
//     margin: 0 !important;
//     display: grid;
//     grid-template-columns: repeat(4, minmax(0, 1fr));
//     gap: 18px;
//   }

//   .market-store.market-store-wide .market-grid > * {
//     min-width: 0;
//   }

//   .market-store.market-store-wide .market-filter-panel {
//     margin-top: 24px;
//     border-top: 1px solid #e8e8e8;
//   }

//   .market-store.market-store-wide .market-filter-heading {
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     gap: 10px;
//     padding: 18px 0 10px;
//   }

//   .market-store.market-store-wide .market-filter-heading h2 {
//     margin: 0;
//     font-size: 17px;
//     font-weight: 700;
//   }

//   .market-store.market-store-wide .market-filter-heading button {
//     border: 0;
//     background: transparent;
//     color: #b32632;
//     cursor: pointer;
//     font-size: 12px;
//     font-weight: 700;
//   }

//   .market-store.market-store-wide .market-filter-section {
//     border-top: 1px solid #ededed;
//     padding: 14px 0;
//   }

//   .market-store.market-store-wide .market-filter-section summary {
//     cursor: pointer;
//     font-size: 14px;
//     font-weight: 700;
//     list-style: none;
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//   }

//   .market-store.market-store-wide .market-filter-section summary::-webkit-details-marker {
//     display: none;
//   }

//   .market-store.market-store-wide .market-filter-section summary::after {
//     content: '+';
//     color: #999;
//     font-size: 18px;
//     font-weight: 400;
//   }

//   .market-store.market-store-wide .market-filter-section[open] summary::after {
//     content: '−';
//   }

//   .market-store.market-store-wide .market-filter-option {
//     display: flex;
//     align-items: center;
//     gap: 9px;
//     margin-top: 12px;
//     color: #444;
//     font-size: 13px;
//     cursor: pointer;
//   }

//   .market-store.market-store-wide .market-filter-option input {
//     accent-color: #b32632;
//     width: 15px;
//     height: 15px;
//     margin: 0;
//   }

//   .market-store.market-store-wide .market-filter-option small {
//     margin-left: auto;
//     color: #999;
//   }

//   .market-store.market-store-wide .market-results-toolbar {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     gap: 12px;
//     margin: 18px 0;
//     padding: 12px 14px;
//     background: #f7f7f7;
//     border: 1px solid #ededed;
//     font-size: 13px;
//   }

//   .market-store.market-store-wide .market-results-toolbar label {
//     display: flex;
//     align-items: center;
//     gap: 8px;
//   }

//   .market-store.market-store-wide .market-results-toolbar select {
//     min-height: 36px;
//     border: 1px solid #d8d8d8;
//     border-radius: 4px;
//     background: #fff;
//     padding: 0 10px;
//     color: #222;
//   }

//   .market-store.market-store-wide .market-wishlist-placeholder {
//     position: absolute;
//     top: 10px;
//     right: 10px;
//     z-index: 2;
//     width: 34px;
//     height: 34px;
//     display: grid;
//     place-items: center;
//     border: 1px solid #ddd;
//     border-radius: 9px;
//     background: #fff;
//     color: #444;
//     font-size: 25px;
//     line-height: 1;
//   }

//   .market-store.market-store-wide .market-product-photo {
//     position: relative;
//   }

//   .market-store.market-store-wide .market-product-photo img {
//     width: 100%;
//   }

//   .market-store.market-store-wide .market-product-content {
//     min-width: 0;
//   }

//   @media (max-width: 1200px) {
//     .market-store.market-store-wide .market-grid {
//       grid-template-columns: repeat(3, minmax(0, 1fr));
//     }
//   }

//   @media (max-width: 900px) {
//     .market-store.market-store-wide .market-layout {
//       grid-template-columns: 230px minmax(0, 1fr);
//       gap: 16px;
//     }

//     .market-store.market-store-wide .market-grid {
//       grid-template-columns: repeat(2, minmax(0, 1fr));
//       gap: 12px;
//     }
//   }

//   @media (max-width: 650px) {
//     .market-store.market-store-wide .market-layout {
//       display: flex !important;
//       flex-direction: column;
//     }

//     .market-store.market-store-wide .market-sidebar,
//     .market-store.market-store-wide .market-main {
//       width: 100%;
//     }

//     .market-store.market-store-wide .market-sidebar {
//       position: static;
//       max-height: none;
//       padding: 14px;
//     }

//     .market-store.market-store-wide .market-results-toolbar {
//       align-items: flex-start;
//       flex-direction: column;
//     }
//   }

//   @media (max-width: 768px) {
//     .market-store.market-store-wide {
//       --market-page-gutter: 20px;
//     }
//   }

//   @media (max-width: 480px) {
//     .market-store.market-store-wide {
//       --market-page-gutter: 14px;
//     }

//     .market-store.market-store-wide .market-grid {
//       grid-template-columns: repeat(2, minmax(0, 1fr));
//       gap: 10px;
//     }
//   }
//     /* Hide the maroon category navigation bar */
// .market-store.market-store-wide .market-top-strip {
//   display: none !important;
// }
// `;

// export function CategoriesPage() {
//   const { slug } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   const params = new URLSearchParams(location.search);
//   const q = params.get("q")?.trim().toLowerCase() || "";
//   const group = params.get("group")?.trim().toLowerCase() || "";

//   const [offers, setOffers] = useState<PublicProductOffer[]>([]);
//   const [categories, setCategories] = useState<CatalogCategory[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [query, setQuery] = useState(q);
//   const [viewCount, setViewCount] = useState(24);
//   const [cartCount, setCartCount] = useState(0);

//   const [guestQuantities, setGuestQuantities] =
//     useState<Record<string, number>>({});

//   const [accountQuantities, setAccountQuantities] =
//     useState<Record<string, number>>({});

//   const [auth, setAuth] = useState<{
//     authenticated: boolean;
//     csrf_token: string;
//     user?: { role: string };
//   }>({
//     authenticated: false,
//     csrf_token: "",
//   });

//   const [selectedGroups, setSelectedGroups] =
//     useState<string[]>(group ? [group] : []);

//   const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
//   const [selectedColours, setSelectedColours] = useState<string[]>([]);
//   const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
//   const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
//   const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
//   const [selectedPatterns, setSelectedPatterns] = useState<string[]>([]);

//   const [priceFilter, setPriceFilter] = useState("all");
//   const [discountFilter, setDiscountFilter] = useState("all");
//   const [inStockOnly, setInStockOnly] = useState(false);
//   const [featuredOnly, setFeaturedOnly] = useState(false);
//   const [sortBy, setSortBy] = useState("recommended");

//   // Fetch catalogue
//   useEffect(() => {
//     let live = true;

//     fetchCatalog()
//       .then((catalogue) => {
//         if (live) setCategories(catalogue);
//       })
//       .catch((e) => {
//         if (live) {
//           setError(
//             e instanceof Error
//               ? e.message
//               : "Could not load catalogue"
//           );
//         }
//       })
//       .finally(() => {
//         if (live) setLoading(false);
//       });

//     return () => {
//       live = false;
//     };
//   }, []);

//   // Fetch product offers
//   useEffect(() => {
//     const base = (import.meta.env.VITE_API_BASE_URL || "").replace(
//       /\/$/,
//       ""
//     );

//     fetch(`${base}/react/api/store/product-offers`, {
//       cache: "no-store",
//     })
//       .then((response) => response.ok ? response.json() : {})
//       .then((data) => {
//         if (Array.isArray(data.offers)) {
//           setOffers(data.offers);
//         }
//       })
//       .catch(() => {});
//   }, []);

//   // Reset filters when URL changes
//   useEffect(() => {
//     setQuery(q);
//     setViewCount(24);
//     setSelectedGroups(group ? [group] : []);
//     setSelectedBrands([]);
//     setSelectedColours([]);
//     setSelectedSizes([]);
//     setSelectedTypes([]);
//     setSelectedFabrics([]);
//     setSelectedPatterns([]);
//     setPriceFilter("all");
//     setDiscountFilter("all");
//     setInStockOnly(false);
//     setFeaturedOnly(false);
//     setSortBy("recommended");
//   }, [slug, q, group]);

//   // Existing session and cart synchronization
//   useEffect(() => {
//     let active = true;

//     const refresh = async () => {
//       const guest = readGuestCart();

//       const local = Object.fromEntries(
//         guest.map((line) => [line.itemId, line.quantity])
//       );

//       if (!active) return;

//       setGuestQuantities(local as Record<string, number>);

//       setCartCount(
//         guest.reduce((sum, line) => sum + line.quantity, 0)
//       );

//       try {
//         const session = await currentSession();

//         if (!active) return;

//         setAuth(session);

//         if (
//           session.authenticated &&
//           session.user?.role === "user"
//         ) {
//           const data = await getCart();

//           if (!active) return;

//           const lines = Object.fromEntries(
//             (data.items || []).map((line) => [
//               line.item_id,
//               line.quantity,
//             ])
//           );

//           setAccountQuantities(lines);

//           setCartCount(
//             (data.items || []).reduce(
//               (sum, line) => sum + line.quantity,
//               0
//             ) +
//             guest.reduce(
//               (sum, line) => sum + line.quantity,
//               0
//             )
//           );
//         } else {
//           setAccountQuantities({});
//         }
//       } catch {
//         if (active) setAccountQuantities({});
//       }
//     };

//     void refresh();

//     const listener = () => void refresh();

//     window.addEventListener("cart-updated", listener);
//     window.addEventListener(JWT_AUTH_CHANGED_EVENT, listener);
//     window.addEventListener("storage", listener);

//     return () => {
//       active = false;

//       window.removeEventListener("cart-updated", listener);
//       window.removeEventListener(JWT_AUTH_CHANGED_EVENT, listener);
//       window.removeEventListener("storage", listener);
//     };
//   }, []);

//   // Existing cart operations
//   const changeCart = async (
//     item: CatalogItem,
//     requested: number
//   ) => {
//     const stock = Math.max(
//       0,
//       Math.floor(Number(item.stock_quantity) || 0)
//     );

//     const next = Math.max(
//       0,
//       Math.min(stock, requested)
//     );

//     if (
//       auth.authenticated &&
//       auth.user?.role !== "user"
//     ) {
//       throw new Error(
//         "Please shop using a customer account."
//       );
//     }

//     if (auth.authenticated) {
//       const stored = guestQuantities[item.id] || 0;
//       const server = accountQuantities[item.id] || 0;

//       if (stored && next >= server) {
//         setGuestQuantity(
//           item.id,
//           next - server,
//           stock
//         );
//       } else {
//         if (!next && server) {
//           await removeCartItem(item.id, auth.csrf_token);
//         } else if (next && !server) {
//           await addCartItem(
//             item.id,
//             next,
//             auth.csrf_token
//           );
//         } else if (next) {
//           await updateCartItem(
//             item.id,
//             {
//               action: "set",
//               quantity: next,
//             },
//             auth.csrf_token
//           );
//         }

//         if (stored) {
//           setGuestQuantity(item.id, 0, stock);
//         }

//         window.dispatchEvent(new Event("cart-updated"));
//       }
//     } else {
//       setGuestQuantity(item.id, next, stock);
//     }
//   };

//   // Category hierarchy
//   const chosen = categories.find(
//     (category) => category.slug === slug
//   );

//   const roots = categories.filter(
//     (category) =>
//       !category.parent_id ||
//       !categories.some((other) => other.id === category.parent_id)
//   );

//   const getKids = (id: string) =>
//     categories.filter((category) => category.parent_id === id);

//   const getAncestor = (
//     category: CatalogCategory
//   ): CatalogCategory => {
//     let node = category;
//     const seen = new Set<string>();

//     while (node.parent_id && !seen.has(node.id)) {
//       seen.add(node.id);

//       const parent = categories.find(
//         (candidate) => candidate.id === node.parent_id
//       );

//       if (!parent) break;

//       node = parent;
//     }

//     return node;
//   };

//   const activeRoot = chosen
//     ? getAncestor(chosen)
//     : null;

//   // Detect the Clothing section from either its name or its URL slug.
//   // This also works when a child category (Men's Clothing, etc.) is open.
//   const isClothingSection = Boolean(
//     activeRoot &&
//       (activeRoot.name.trim().toLowerCase().includes("cloth") ||
//         activeRoot.slug.trim().toLowerCase().includes("cloth"))
//   );

//   // On the Clothing page, show only the Clothing root in both category menus.
//   const visibleRoots = isClothingSection && activeRoot ? [activeRoot] : roots;

//   // Clothing should expose only these three subcategories in the sidebar.
//   // Match both category names and slugs to tolerate apostrophes/hyphens.
//   const getVisibleKids = (rootId: string) => {
//     const children = getKids(rootId);
//     if (!isClothingSection) return children;

//     const normalizeCategoryText = (value: string) =>
//       value.toLowerCase().replace(/[^a-z0-9]/g, "");

//     const allowedNames = new Set([
//       "mensclothing",
//       "menclothing",
//       "womensclothing",
//       "womenclothing",
//       "womensethnicwear",
//       "womenethnicwear",
//       // Existing catalogue labels shown in the current sidebar.
//       "mensshirts",
//       "mensjeans",
//     ]);

//     return children.filter((child) =>
//       allowedNames.has(normalizeCategoryText(`${child.name} ${child.slug}`)) ||
//       allowedNames.has(normalizeCategoryText(child.name)) ||
//       allowedNames.has(normalizeCategoryText(child.slug))
//     );
//   };

//   const isInTree = (
//     category: CatalogCategory,
//     parent: CatalogCategory
//   ): boolean => {
//     let node = category;
//     const seen = new Set<string>();

//     while (node.parent_id && !seen.has(node.id)) {
//       if (node.parent_id === parent.id) return true;

//       seen.add(node.id);

//       const next = categories.find(
//         (candidate) => candidate.id === node.parent_id
//       );

//       if (!next) break;

//       node = next;
//     }

//     return false;
//   };

//   const allRows = useMemo<ProductRow[]>(
//     () =>
//       categories.flatMap((category) =>
//         (category.items || [])
//           .filter((item) => item.is_active !== false)
//           .map((item) => ({
//             item,
//             category,
//             root: getAncestor(category),
//           }))
//       ),
//     [categories]
//   );

//   const categoryRows = allRows.filter(({ category }) =>
//     !chosen ||
//     category.id === chosen.id ||
//     isInTree(category, chosen)
//   );

//   // Available filter values
//   const availableGroups = [
//     ...new Set(
//       categoryRows
//         .map(({ item }) => item.group_name?.trim())
//         .filter((value): value is string => Boolean(value))
//     ),
//   ];

//   const availableBrands = getFilterValues(categoryRows, "brand");
//   const availableColours = getFilterValues(categoryRows, "colour");
//   const availableSizes = getFilterValues(categoryRows, "size");
//   const availableTypes = getFilterValues(categoryRows, "type");
//   const availableFabrics = getFilterValues(categoryRows, "fabric");
//   const availablePatterns = getFilterValues(categoryRows, "pattern");

//   // Product filtering and sorting
//   const filtered = categoryRows
//     .filter(({ item, category }) => {
//       const searchMatch =
//         !q ||
//         `${item.name} ${category.name} ${
//           item.description || ""
//         }`
//           .toLowerCase()
//           .includes(q);

//       const groupMatch =
//         !selectedGroups.length ||
//         selectedGroups.some(
//           (value) =>
//             (item.group_name || "").toLowerCase() ===
//             value.toLowerCase()
//         );

//       const brand = getProductAttribute(item, [
//         "brand_name",
//         "brand",
//         "brandName",
//       ]);

//       const type = getProductAttribute(item, [
//         "product_type",
//         "type",
//         "item_type",
//       ]);

//       const fabric = getProductAttribute(item, [
//         "fabric_family",
//         "fabric",
//         "material",
//       ]);

//       const pattern = getProductAttribute(item, [
//         "pattern",
//         "print_type",
//       ]);

//       const colours = getVariantValues(item, "color");
//       const sizes = getVariantValues(item, "size");

//       const price = Number(item.price) || 0;

//       const mrp = Math.max(
//         Number(item.compare_price) || 0,
//         Number(item.regular_price) || 0,
//         price
//       );

//       const discount =
//         mrp > price
//           ? Math.round(((mrp - price) * 100) / mrp)
//           : 0;

//       const priceMatch =
//         priceFilter === "all" ||
//         (priceFilter === "under500" && price < 500) ||
//         (priceFilter === "500to1000" &&
//           price >= 500 && price < 1000) ||
//         (priceFilter === "1000to2500" &&
//           price >= 1000 && price < 2500) ||
//         (priceFilter === "2500plus" && price >= 2500);

//       const discountMatch =
//         discountFilter === "all" ||
//         (discountFilter === "10" && discount >= 10) ||
//         (discountFilter === "20" && discount >= 20) ||
//         (discountFilter === "30" && discount >= 30) ||
//         (discountFilter === "50" && discount >= 50);

//       return (
//         searchMatch &&
//         groupMatch &&
//         priceMatch &&
//         discountMatch &&
//         (!selectedBrands.length || selectedBrands.includes(brand)) &&
//         (!selectedColours.length ||
//           selectedColours.some((value) =>
//             colours.some(
//               (colour) =>
//                 colour.toLowerCase() === value.toLowerCase()
//             )
//           )) &&
//         (!selectedSizes.length ||
//           selectedSizes.some((value) =>
//             sizes.some(
//               (size) => size.toLowerCase() === value.toLowerCase()
//             )
//           )) &&
//         (!selectedTypes.length || selectedTypes.includes(type)) &&
//         (!selectedFabrics.length || selectedFabrics.includes(fabric)) &&
//         (!selectedPatterns.length || selectedPatterns.includes(pattern)) &&
//         (!inStockOnly || Number(item.stock_quantity) > 0) &&
//         (!featuredOnly || item.is_featured === true)
//       );
//     })
//     .sort((a, b) => {
//       const priceA = Number(a.item.price) || 0;
//       const priceB = Number(b.item.price) || 0;

//       if (sortBy === "price-low") return priceA - priceB;
//       if (sortBy === "price-high") return priceB - priceA;
//       if (sortBy === "name") {
//         return a.item.name.localeCompare(b.item.name);
//       }

//       return (
//         Number(b.item.is_featured === true) -
//         Number(a.item.is_featured === true)
//       );
//     });

//   // Clear filters
//   const clearFilters = () => {
//     setSelectedGroups([]);
//     setSelectedBrands([]);
//     setSelectedColours([]);
//     setSelectedSizes([]);
//     setSelectedTypes([]);
//     setSelectedFabrics([]);
//     setSelectedPatterns([]);
//     setPriceFilter("all");
//     setDiscountFilter("all");
//     setInStockOnly(false);
//     setFeaturedOnly(false);
//     setSortBy("recommended");
//   };

//   const toggleValue = (
//     values: string[],
//     setter: (next: string[]) => void,
//     value: string,
//     checked: boolean
//   ) => {
//     setter(
//       checked
//         ? [...values, value]
//         : values.filter((entry) => entry !== value)
//     );
//   };

//   // Reusable checkbox filters
//   const renderCheckboxFilter = (
//     title: string,
//     values: string[],
//     selected: string[],
//     setter: (next: string[]) => void
//   ) =>
//     values.length ? (
//       <details className="market-filter-section">
//         <summary>{title}</summary>

//         {values.map((value) => (
//           <label
//             className="market-filter-option"
//             key={`${title}-${value}`}
//           >
//             <input
//               type="checkbox"
//               checked={selected.includes(value)}
//               onChange={(event) =>
//                 toggleValue(
//                   selected,
//                   setter,
//                   value,
//                   event.target.checked
//                 )
//               }
//             />
//             <span>{value}</span>
//           </label>
//         ))}
//       </details>
//     ) : null;

//   const rootTitle =
//     chosen?.name || "Discover products from every category";

//   return (
//     <div className="market-store market-store-wide">
//       <style>{CATEGORIES_PAGE_CSS}</style>

//       {/* Top navigation */}
//       {/* <div className="market-top-strip">
//         <div className="market-top-inner">
//           <Link to="/categories" className="market-all">
//             ☰ All categories
//           </Link>

//           <nav aria-label="Shop by category">
//             {visibleRoots.map((category) => (
//               <Link
//                 className={
//                   activeRoot?.id === category.id ? "active" : ""
//                 }
//                 key={category.id}
//                 to={linkTo(category)}
//               >
//                 {category.name}
//               </Link>
//             ))}
//           </nav>

//           <Link to="/store/cart" className="market-top-cart">
//             🛒 Cart {cartCount > 0 ? `(${cartCount})` : ""}
//           </Link>
//         </div>
//       </div> */}


//       {/* Search */}
//       <div className="market-search-row">
//         <form
//           role="search"
//           onSubmit={(event) => {
//             event.preventDefault();

//             navigate(
//               `/categories${
//                 query.trim()
//                   ? `?q=${encodeURIComponent(query.trim())}`
//                   : ""
//               }`
//             );
//           }}
//         >
//           <label
//             htmlFor="market-search"
//             className="market-sr-only"
//           >
//             Search products
//           </label>

//           <input
//             id="market-search"
//             value={query}
//             onChange={(event) => setQuery(event.target.value)}
//             placeholder="Search shirts, headphones, home essentials and more"
//           />

//           <button type="submit">⌕ Search</button>
//         </form>

//         <p>
//           Explore collections · Shop at your pace · Sign in at checkout
//         </p>
//       </div>

//       <div className="market-layout">
//         {/* Left sidebar */}
//         <aside
//           className="market-sidebar"
//           aria-label="Categories and product filters"
//         >
//           <h2>Shop by Category</h2>

//           <Link
//             to="/categories"
//             className={!chosen ? "market-side-selected" : ""}
//           >
//             All products <span>›</span>
//           </Link>

//           {visibleRoots.map((root) => (
//             <div key={root.id} className="market-side-branch">
//               <Link
//                 to={linkTo(root)}
//                 className={`market-side-root ${
//                   activeRoot?.id === root.id
//                     ? "market-side-selected"
//                     : ""
//                 }`}
//               >
//                 {root.name}
//                 <span>›</span>
//               </Link>

//               {(activeRoot?.id === root.id || !chosen) &&
//                 getVisibleKids(root.id).map((child) => (
//                   <div
//                     className="market-side-child"
//                     key={child.id}
//                   >
//                     <Link
//                       className={
//                         chosen?.id === child.id
//                           ? "market-side-selected"
//                           : ""
//                       }
//                       to={linkTo(child)}
//                     >
//                       {child.name}
//                     </Link>

//                     {chosen?.id === child.id &&
//                       getKids(child.id).map((grandchild) => (
//                         <Link
//                           className="market-side-grand"
//                           key={grandchild.id}
//                           to={linkTo(grandchild)}
//                         >
//                           {grandchild.name}
//                         </Link>
//                       ))}
//                   </div>
//                 ))}
//             </div>
//           ))}

//           {/* Filters */}
//           <div className="market-filter-panel">
//             <div className="market-filter-heading">
//               <h2>Filters</h2>

//               <button
//                 type="button"
//                 onClick={clearFilters}
//               >
//                 Clear All
//               </button>
//             </div>

//             {renderCheckboxFilter(
//               "Department / Product Group",
//               availableGroups,
//               selectedGroups,
//               setSelectedGroups
//             )}

//             {renderCheckboxFilter(
//               "Brand",
//               availableBrands,
//               selectedBrands,
//               setSelectedBrands
//             )}

//             {renderCheckboxFilter(
//               "Colour",
//               availableColours,
//               selectedColours,
//               setSelectedColours
//             )}

//             {renderCheckboxFilter(
//               "Size",
//               availableSizes,
//               selectedSizes,
//               setSelectedSizes
//             )}

//             {renderCheckboxFilter(
//               "Type",
//               availableTypes,
//               selectedTypes,
//               setSelectedTypes
//             )}

//             {renderCheckboxFilter(
//               "Fabric Family",
//               availableFabrics,
//               selectedFabrics,
//               setSelectedFabrics
//             )}

//             {renderCheckboxFilter(
//               "Pattern",
//               availablePatterns,
//               selectedPatterns,
//               setSelectedPatterns
//             )}

//             {/* Price filter */}
//             <details className="market-filter-section" open>
//               <summary>Price</summary>

//               {[
//                 { value: "all", label: "All prices" },
//                 { value: "under500", label: "Under ₹500" },
//                 { value: "500to1000", label: "₹500 – ₹999" },
//                 { value: "1000to2500", label: "₹1,000 – ₹2,499" },
//                 { value: "2500plus", label: "₹2,500 and above" },
//               ].map((option) => (
//                 <label
//                   className="market-filter-option"
//                   key={option.value}
//                 >
//                   <input
//                     type="radio"
//                     name="market-price"
//                     checked={priceFilter === option.value}
//                     onChange={() => setPriceFilter(option.value)}
//                   />

//                   <span>{option.label}</span>
//                 </label>
//               ))}
//             </details>

//             {/* Discount filter */}
//             <details className="market-filter-section">
//               <summary>Discount</summary>

//               {[
//                 { value: "all", label: "All discounts" },
//                 { value: "10", label: "10% and above" },
//                 { value: "20", label: "20% and above" },
//                 { value: "30", label: "30% and above" },
//                 { value: "50", label: "50% and above" },
//               ].map((option) => (
//                 <label
//                   className="market-filter-option"
//                   key={option.value}
//                 >
//                   <input
//                     type="radio"
//                     name="market-discount"
//                     checked={discountFilter === option.value}
//                     onChange={() =>
//                       setDiscountFilter(option.value)
//                     }
//                   />

//                   <span>{option.label}</span>
//                 </label>
//               ))}
//             </details>

//             {/* Availability */}
//             <details className="market-filter-section">
//               <summary>Availability</summary>

//               <label className="market-filter-option">
//                 <input
//                   type="checkbox"
//                   checked={inStockOnly}
//                   onChange={(event) =>
//                     setInStockOnly(event.target.checked)
//                   }
//                 />

//                 <span>In stock only</span>
//               </label>
//             </details>

//             {/* Collections */}
//             <details className="market-filter-section">
//               <summary>Collections</summary>

//               <label className="market-filter-option">
//                 <input
//                   type="checkbox"
//                   checked={featuredOnly}
//                   onChange={(event) =>
//                     setFeaturedOnly(event.target.checked)
//                   }
//                 />

//                 <span>Featured products</span>
//               </label>
//             </details>
//           </div>

//           <div className="market-side-help">
//             Secure checkout
//             <br />
//             <small>
//               Guest cart is saved on this browser until you sign in.
//             </small>
//           </div>
//         </aside>

//         {/* Main product content */}
//         <main className="market-main">
//           <div className="market-breadcrumb">
//             <Link to="/categories">Store</Link>

//             {activeRoot ? (
//               <>
//                 {" / "}
//                 <Link to={linkTo(activeRoot)}>
//                   {activeRoot.name}
//                 </Link>
//               </>
//             ) : null}

//             {chosen && chosen.id !== activeRoot?.id
//               ? ` / ${chosen.name}`
//               : ""}
//           </div>

//           {/* Homepage banner */}
//           {!slug && !q ? (
//             <section className="market-promo">
//               <div className="market-promo-content">
//                 <span>THE RUDRAAMSHIKA COLLECTION</span>

//                 <h1>
//                   Everything you love.
//                   <br />
//                   One place to shop.
//                 </h1>

//                 <p>
//                   Discover clothing, electronics, home essentials
//                   and more. Add to cart now, sign in only when you buy.
//                 </p>

//                 <a href="#market-products">
//                   Explore products <span>→</span>
//                 </a>
//               </div>

//               <div
//                 className="market-promo-visual"
//                 aria-hidden="true"
//               >
//                 <div>👕</div>
//                 <div>🎧</div>
//                 <div>🏠</div>
//                 <div>📚</div>
//               </div>
//             </section>
//           ) : null}

//           {/* Quick categories */}
//           {!slug && !q ? (
//             <div className="market-quick-categories">
//               {roots.slice(0, 7).map((category) => (
//                 <Link to={linkTo(category)} key={category.id}>
//                   <span>{categoryIcon(category.name)}</span>
//                   <b>{category.name}</b>
//                 </Link>
//               ))}
//             </div>
//           ) : null}

//           {/* Product heading */}
//           <div
//             id="market-products"
//             className="market-section-title"
//           >
//             <div>
//               <span className="market-kicker">
//                 EXPLORE OUR CATALOGUE
//               </span>

//               <h1>
//                 {q ? `Search: ${q}` : rootTitle}
//               </h1>

//               <p>
//                 {filtered.length} products{" "}
//                 {chosen
//                   ? `in ${chosen.name}`
//                   : "across our store"}
//               </p>
//             </div>

//             {chosen ? (
//               <Link to="/categories">Clear category</Link>
//             ) : null}
//           </div>

//           {/* Sorting toolbar */}
//           <div className="market-results-toolbar">
//             <span>{filtered.length} products</span>

//             <label>
//               Sort by:{" "}
//               <select
//                 value={sortBy}
//                 onChange={(event) =>
//                   setSortBy(event.target.value)
//                 }
//               >
//                 <option value="recommended">
//                   Popularity / Recommended
//                 </option>

//                 <option value="price-low">
//                   Price: Low to High
//                 </option>

//                 <option value="price-high">
//                   Price: High to Low
//                 </option>

//                 <option value="name">Name</option>
//               </select>
//             </label>
//           </div>

//           {/* Product results */}
//           {loading ? (
//             <p className="market-loading">
//               Loading products…
//             </p>
//           ) : error ? (
//             <p role="alert" className="market-error">
//               {error}
//             </p>
//           ) : !filtered.length ? (
//             <div className="market-empty">
//               No products found.{" "}
//               <button type="button" onClick={clearFilters}>
//                 Clear filters
//               </button>{" "}
//               <Link to="/categories">
//                 Show all products
//               </Link>
//             </div>
//           ) : (
//             <>
//               <div className="market-grid">
//                 {filtered
//                   .slice(0, viewCount)
//                   .map(({ item, root }) => (
//                     <ProductTile
//                       key={item.id}
//                       item={item}
//                       rootName={root.name}
//                       offer={offers.find(
//                         (offer) =>
//                           offer.applicable_to === "all" ||
//                           offer.applicable_to === "catalogue" ||
//                           offer.product_ids.includes(item.id)
//                       )}
//                       quantity={
//                         (guestQuantities[item.id] || 0) +
//                         (accountQuantities[item.id] || 0)
//                       }
//                       onQuantityChange={changeCart}
//                     />
//                   ))}
//               </div>

//               {filtered.length > viewCount ? (
//                 <button
//                   type="button"
//                   className="market-load-more"
//                   onClick={() =>
//                     setViewCount((count) => count + 24)
//                   }
//                 >
//                   Show more products
//                 </button>
//               ) : null}
//             </>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import type { CatalogCategory, CatalogItem } from "../services/coreCommerceApi";
import {
  readGuestCart,
  fetchCatalog,
  currentSession,
  setGuestQuantity,
} from "../lib/guestCart";
import {
  addCartItem,
  getCart,
  updateCartItem,
  removeCartItem,
} from "../lib/api";
import { JWT_AUTH_CHANGED_EVENT } from "../lib/jwtAuth";
import { estimatedDelivery } from "../lib/estimatedDelivery";
import { productDetailHref } from "../lib/productLinks";
import "../styles/marketplace.css";

const CATEGORY_EMOJIS: Record<string, string> = {
  clothing: "👕",
  electronics: "🎧",
  "home & kitchen": "🏠",
  "beauty & personal care": "✨",
  "sports & fitness": "🏃",
  "books & stationery": "📚",
  "toys & games": "🧸",
};

const categoryIcon = (name: string) =>
  CATEGORY_EMOJIS[name.toLowerCase()] || "🛍️";

const linkTo = (category: CatalogCategory) =>
  `/categories/${encodeURIComponent(category.slug)}`;

type PublicProductOffer = {
  code: string;
  product_ids: string[];
  discount_type: string;
  discount_value: number;
  minimum_order_amount: number;
  applicable_to?: string;
};

type ProductWithOptionalAttributes = CatalogItem & Record<string, unknown>;
type FilterKey = "brand" | "colour" | "size" | "type" | "fabric" | "pattern";

type ProductRow = {
  item: CatalogItem;
  category: CatalogCategory;
  root: CatalogCategory;
};

const readString = (value: unknown): string => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value).trim();
  }
  return "";
};

function getProductAttribute(item: CatalogItem, keys: string[]): string {
  const product = item as ProductWithOptionalAttributes;
  for (const key of keys) {
    const value = readString(product[key]);
    if (value) return value;
  }
  return "";
}

function getVariantValues(
  item: CatalogItem,
  key: "color" | "size"
): string[] {
  const variants = (item.variants || []) as Array<Record<string, unknown>>;
  return [...new Set(
    variants
      .map((variant) => readString(variant[key]))
      .filter(Boolean)
  )];
}

function getFilterValues(rows: ProductRow[], key: FilterKey): string[] {
  const values = rows.flatMap(({ item }) => {
    if (key === "colour") return getVariantValues(item, "color");
    if (key === "size") return getVariantValues(item, "size");

    const fields: Record<
      Exclude<FilterKey, "colour" | "size">,
      string[]
    > = {
      brand: ["brand_name", "brand", "brandName"],
      type: ["product_type", "type", "item_type"],
      fabric: ["fabric_family", "fabric", "material"],
      pattern: ["pattern", "print_type"],
    };

    const value = getProductAttribute(item, fields[key]);
    return value ? [value] : [];
  });

  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function ProductTile({
  item,
  rootName,
  offer,
  quantity,
  onQuantityChange,
}: {
  item: CatalogItem;
  rootName: string;
  offer?: PublicProductOffer;
  quantity: number;
  onQuantityChange: (item: CatalogItem, quantity: number) => Promise<void>;
}) {
  const stock = Math.max(
    0,
    Math.floor(Number(item.stock_quantity) || 0)
  );

  const price = Number(item.price) || 0;

  const mrp = Math.max(
    Number(item.compare_price) || 0,
    Number(item.regular_price) || 0,
    price
  );

  const discount =
    mrp > price ? Math.round(((mrp - price) * 100) / mrp) : 0;

  const money = (value: number) =>
    Math.round(value).toLocaleString("en-IN");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [isWishlisted, setIsWishlisted] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("rudraamshika-wishlist") || "[]"
      );
      return Array.isArray(saved) && saved.includes(item.id);
    } catch {
      return false;
    }
  });

  const toggleWishlist = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    try {
      const stored = JSON.parse(
        localStorage.getItem("rudraamshika-wishlist") || "[]"
      );
      const saved: string[] = Array.isArray(stored) ? stored : [];

      const updated = isWishlisted
        ? saved.filter((id) => id !== item.id)
        : [...saved.filter((id) => id !== item.id), item.id];

      localStorage.setItem(
        "rudraamshika-wishlist",
        JSON.stringify(updated)
      );

      setIsWishlisted(!isWishlisted);
      window.dispatchEvent(new Event("wishlist-updated"));
    } catch {
      setError("Unable to update wishlist.");
    }
  };

  const change = async (next: number) => {
    if (busy) return;

    setBusy(true);
    setError("");

    try {
      await onQuantityChange(item, next);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Unable to update cart"
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      className="market-product market-amazon-card"
      data-product-id={item.id}
    >
      <div className="market-product-photo">
        <Link
          to={productDetailHref(item.id)}
          className="market-product-photo-link"
        >
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement?.classList.add("market-fallback");
              }}
            />
          ) : null}

          <span className="market-emoji" aria-hidden="true">
            {categoryIcon(rootName)}
          </span>

          {item.is_featured ? (
            <span className="market-choice-badge">Featured</span>
          ) : null}

          {item.sku?.startsWith("DEMO-") ? (
            <small className="market-demo-tag">Demo</small>
          ) : null}
        </Link>

        <button
          type="button"
          className={`market-wishlist-placeholder ${
            isWishlisted ? "is-wishlisted" : ""
          }`}
          onClick={toggleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${item.name} from wishlist`
              : `Add ${item.name} to wishlist`
          }
          aria-pressed={isWishlisted}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      <div className="market-product-content">
        <Link
          className="market-product-title"
          to={productDetailHref(item.id)}
        >
          {item.name}
        </Link>

        <div
          className="market-rating-placeholder"
          aria-label="No customer ratings yet"
        >
          <span aria-hidden="true">☆☆☆☆☆</span>
          <small>No ratings yet</small>
        </div>

        {discount > 0 ? (
          <div className="market-deal-line">
            <span className="market-deal-badge">
              {discount}% off
            </span>
            <span className="market-deal-caption">
              {item.sale_active ? "Limited-time sale" : "Special price"}
            </span>
          </div>
        ) : null}

        <div className="market-price-line">
          <span className="market-rupee">₹</span>
          <strong>{money(price)}</strong>
        </div>

        {mrp > price ? (
          <div className="market-mrp">
            M.R.P.: <s>₹{money(mrp)}</s>{" "}
            <span>({discount}% off)</span>
          </div>
        ) : null}

        {offer ? (
          <div className="market-product-coupon">
            Coupon <strong>{offer.code}</strong> ·{" "}
            {offer.discount_type === "fixed"
              ? `₹${offer.discount_value}`
              : `${offer.discount_value}%`}{" "}
            extra off
          </div>
        ) : null}

        {item.variants?.length ? (
          <div
            className="rv-card-colors"
            aria-label="Available product colors"
          >
            {Array.from(
              new Map(
                item.variants
                  .filter((v) => v.color)
                  .map((v) => [v.color!.toLowerCase(), v])
              ).values()
            ).map((v) => (
              <Link
                key={v.color}
                to={productDetailHref(item.id, v.id)}
                title={`${v.color} · from ₹${v.price}`}
                aria-label={`View ${v.color} color`}
              >
                <span
                  className="rv-color-dot"
                  style={{ backgroundColor: v.color || "#ddd" }}
                />
                {v.color}
              </Link>
            ))}
          </div>
        ) : null}

        <p className="market-product-delivery">
          Estimated delivery{" "}
          <strong>{estimatedDelivery(item.delivery_days)}</strong>
        </p>

        <p className="market-product-stock">
          {stock ? `${stock} in stock` : "Out of stock"}
        </p>

        {item.variants?.length ? (
          <Link
            className="market-tile-add"
            to={productDetailHref(item.id)}
          >
            Choose color / size
          </Link>
        ) : quantity > 0 ? (
          <div
            className="market-tile-qty"
            aria-label={`Cart quantity for ${item.name}`}
          >
            <button
              type="button"
              aria-label={`Decrease ${item.name}`}
              disabled={busy}
              onClick={() => void change(quantity - 1)}
            >
              −
            </button>

            <strong>{quantity}</strong>

            <button
              type="button"
              aria-label={`Increase ${item.name}`}
              disabled={busy || quantity >= stock}
              onClick={() => void change(quantity + 1)}
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="market-tile-add"
            disabled={busy || !stock}
            onClick={() => void change(1)}
          >
            {busy
              ? "Adding…"
              : stock
                ? "Add to Cart"
                : "Out of Stock"}
          </button>
        )}

        {error && (
          <small role="alert" className="market-tile-error">
            {error}
          </small>
        )}

        <Link
          to={productDetailHref(item.id)}
          className="market-card-detail-link"
        >
          View product details
        </Link>
      </div>
    </article>
  );
}
const CATEGORIES_PAGE_CSS = `
  .market-store.market-store-wide {
    --market-page-gutter: clamp(18px, 2.4vw, 48px);
    width: 100%;
    max-width: none;
    min-width: 0;
    box-sizing: border-box;
    background: #fbfaf8;
    color: #171717;
  }

  /* Consistent page spacing */
  .market-store.market-store-wide .market-top-inner,
  .market-store.market-store-wide .market-search-row,
  .market-store.market-store-wide .market-layout {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-left: var(--market-page-gutter) !important;
    padding-right: var(--market-page-gutter) !important;
    box-sizing: border-box;
  }

  /* Hide the extra category navigation bar */
  .market-store.market-store-wide .market-top-strip {
    display: none !important;
  }

  /* Main two-column layout */
  .market-store.market-store-wide .market-layout {
    display: grid !important;
    grid-template-columns: 260px minmax(0, 1fr);
    align-items: start;
    gap: 26px;
  }

  .market-store.market-store-wide .market-sidebar {
    min-width: 0;
    background: #fff;
    border: 1px solid #e8e5e0;
    border-radius: 10px;
    padding: 20px;
    box-sizing: border-box;
  }

  .market-store.market-store-wide .market-main {
    min-width: 0;
    max-width: none !important;
    padding-top: 8px;
  }

  /* Breadcrumb */
  .market-store.market-store-wide .market-breadcrumb {
    color: #777;
    font-size: 13px;
    margin: 0 0 18px;
  }

  .market-store.market-store-wide .market-breadcrumb a {
    color: #777;
    text-decoration: none;
  }

  .market-store.market-store-wide .market-breadcrumb a:hover {
    color: #171717;
  }

  /* Category heading */
  .market-store.market-store-wide .market-section-title {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    margin: 0 0 22px;
    padding: 0;
    border: 0;
  }

  .market-store.market-store-wide .market-kicker {
    display: none !important;
  }

  .market-store.market-store-wide .market-section-title h1 {
    margin: 0;
    color: #171717;
    font-size: clamp(26px, 2.2vw, 34px);
    line-height: 1.2;
    font-weight: 650;
    letter-spacing: -0.6px;
  }

  .market-store.market-store-wide .market-section-title p {
    margin: 7px 0 0;
    color: #777;
    font-size: 14px;
  }

  .market-store.market-store-wide .market-section-title > a {
    color: #8b641d;
    font-size: 13px;
    text-decoration: none;
  }

  /* Sidebar heading */
  .market-store.market-store-wide .market-sidebar h2 {
    margin: 0 0 16px;
    font-size: 17px;
    font-weight: 650;
  }

  .market-store.market-store-wide .market-sidebar a {
    text-decoration: none;
  }

  /* Filter panel */
  .market-store.market-store-wide .market-filter-panel {
    margin-top: 24px;
    border-top: 1px solid #e8e5e0;
  }

  .market-store.market-store-wide .market-filter-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 18px 0 10px;
  }

  .market-store.market-store-wide .market-filter-heading h2 {
    margin: 0;
    font-size: 16px;
    font-weight: 650;
  }

  .market-store.market-store-wide .market-filter-heading button {
    border: 0;
    background: transparent;
    color: #8b641d;
    cursor: pointer;
    font-size: 12px;
    font-weight: 650;
  }

  .market-store.market-store-wide .market-filter-section {
    border-top: 1px solid #ededed;
    padding: 14px 0;
  }

  .market-store.market-store-wide .market-filter-section summary {
    cursor: pointer;
    font-size: 14px;
    font-weight: 650;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .market-store.market-store-wide
    .market-filter-section summary::-webkit-details-marker {
    display: none;
  }

  .market-store.market-store-wide
    .market-filter-section summary::after {
    content: "+";
    color: #999;
    font-size: 18px;
    font-weight: 400;
  }

  .market-store.market-store-wide
    .market-filter-section[open] summary::after {
    content: "−";
  }

  .market-store.market-store-wide .market-filter-option {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 12px;
    color: #444;
    font-size: 13px;
    cursor: pointer;
  }

  .market-store.market-store-wide .market-filter-option input {
    accent-color: #98701f;
    width: 15px;
    height: 15px;
    margin: 0;
  }

  .market-store.market-store-wide .market-filter-option small {
    margin-left: auto;
    color: #999;
  }

  /* Sorting toolbar */
  .market-store.market-store-wide .market-results-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    min-height: 54px;
    margin: 0 0 18px;
    padding: 10px 16px;
    background: #f3f2f0;
    border: 1px solid #eeece8;
    border-radius: 9px;
    font-size: 13px;
  }

  .market-store.market-store-wide .market-results-toolbar label {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .market-store.market-store-wide .market-results-toolbar select {
    min-height: 38px;
    border: 1px solid #e1ded8;
    border-radius: 7px;
    background: #fff;
    padding: 0 10px;
    color: #222;
  }

  /* Product grid */
  .market-store.market-store-wide .market-grid {
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  .market-store.market-store-wide .market-grid > * {
    min-width: 0;
  }

  .market-store.market-store-wide .market-product {
    overflow: hidden;
    background: #fff;
    border: 1px solid #e9e7e3;
    border-radius: 10px;
    box-shadow: 0 2px 9px rgba(20, 20, 20, 0.035);
    transition: box-shadow 0.18s ease, transform 0.18s ease;
  }

  .market-store.market-store-wide .market-product:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 20px rgba(20, 20, 20, 0.07);
  }

  .market-store.market-store-wide .market-product-photo {
    position: relative;
    display: block;
    overflow: hidden;
    background: #f2f1ef;
  }

  .market-store.market-store-wide .market-product-photo img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 4.5;
    object-fit: contain;
  }

  .market-store.market-store-wide .market-product-content {
    min-width: 0;
    padding: 13px 14px 15px;
  }

  .market-store.market-store-wide .market-product-title {
    display: block;
    min-height: 38px;
    color: #202020;
    font-size: 14px;
    line-height: 1.4;
    font-weight: 550;
    text-decoration: none;
  }

  .market-store.market-store-wide .market-price-line {
    margin-top: 7px;
    color: #171717;
    font-size: 18px;
  }

  .market-store.market-store-wide .market-choice-badge {
    background: #f2dfb7;
    color: #3b2d12;
    border-radius: 5px;
    font-size: 11px;
  }

  .market-store.market-store-wide .market-wishlist-placeholder {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 2;
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border: 1px solid #ddd;
    border-radius: 50%;
    background: #fff;
    color: #444;
    font-size: 25px;
    line-height: 1;
  }

  .market-store.market-store-wide .market-tile-add {
    border-radius: 7px;
  }

  /* Responsive layout */
  @media (max-width: 1200px) {
    .market-store.market-store-wide .market-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (max-width: 900px) {
    .market-store.market-store-wide .market-layout {
      grid-template-columns: 220px minmax(0, 1fr);
      gap: 16px;
    }

    .market-store.market-store-wide .market-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
  }

  @media (max-width: 650px) {
    .market-store.market-store-wide .market-layout {
      display: flex !important;
      flex-direction: column;
    }

    .market-store.market-store-wide .market-sidebar,
    .market-store.market-store-wide .market-main {
      width: 100%;
    }

    .market-store.market-store-wide .market-sidebar {
      padding: 14px;
    }

    .market-store.market-store-wide .market-results-toolbar {
      align-items: flex-start;
      flex-direction: column;
    }

    .market-store.market-store-wide .market-section-title {
      align-items: flex-start;
    }

    .market-store.market-store-wide .market-section-title h1 {
      font-size: 26px;
    }
  }

  @media (max-width: 480px) {
    .market-store.market-store-wide {
      --market-page-gutter: 14px;
    }

    .market-store.market-store-wide .market-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
        }

  /* =====================================
     RUDRAAMSHIKA — PREMIUM COLOUR THEME
  ===================================== */

  .market-store.market-store-wide {
    --rv-primary: #244B40;
    --rv-primary-hover: #193B32;
    --rv-sage: #E9F0EB;
    --rv-page: #F8F7F3;
    --rv-text: #252927;
    --rv-muted: #737A75;
    --rv-border: #E3E5E0;
  }

  /* Main page */
  .market-store.market-store-wide {
    background: var(--rv-page);
    color: var(--rv-text);
  }

  /* Navigation */
  .market-store.market-store-wide .market-top-strip {
    background: #252927;
  }

  .market-store.market-store-wide .market-top-strip a {
    color: #FFFFFF;
  }

  .market-store.market-store-wide .market-top-strip a.active {
    color: #C7D9CD;
  }

  /* Search */
  .market-store.market-store-wide .market-search-row input {
    background: #FFFFFF;
    border-color: var(--rv-border);
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-search-row button {
    background: var(--rv-primary);
    border-color: var(--rv-primary);
    color: #FFFFFF;
  }

  .market-store.market-store-wide .market-search-row button:hover {
    background: var(--rv-primary-hover);
  }

  /* Sidebar */
  .market-store.market-store-wide .market-sidebar {
    background: #FFFFFF;
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-sidebar h2 {
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-sidebar a {
    color: #343B36;
  }

  .market-store.market-store-wide .market-sidebar a:hover,
  .market-store.market-store-wide .market-sidebar a.market-side-selected {
    background: var(--rv-sage);
    color: var(--rv-primary);
  }

  /* Filter headings and dividers */
  .market-store.market-store-wide .market-filter-section {
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-filter-heading {
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-filter-heading button {
    color: var(--rv-primary);
  }

  .market-store.market-store-wide .market-filter-option input {
    accent-color: var(--rv-primary);
  }

  /* Product heading */
  .market-store.market-store-wide .market-section-title h1 {
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-section-title p,
  .market-store.market-store-wide .market-breadcrumb {
    color: var(--rv-muted);
  }

  .market-store.market-store-wide .market-section-title > a {
    color: var(--rv-primary);
  }

  /* Sorting toolbar */
  .market-store.market-store-wide .market-results-toolbar {
    background: #FFFFFF;
    border-color: var(--rv-border);
    color: var(--rv-text);
  }

  .market-store.market-store-wide .market-results-toolbar select {
    border-color: var(--rv-border);
    color: var(--rv-text);
    background: #FFFFFF;
  }

  /* Product cards */
  .market-store.market-store-wide .market-product {
    background: #FFFFFF;
    border-color: var(--rv-border);
  }

  .market-store.market-store-wide .market-product-title {
    color: var(--rv-text);
  }

  /* Featured badges */
  .market-store.market-store-wide .market-choice-badge {
    background: var(--rv-primary);
    color: #FFFFFF;
  }

  /* Discount labels */
  .market-store.market-store-wide .market-deal-badge {
    background: #E9F0EB;
    color: var(--rv-primary);
  }

  /* Product prices */
  .market-store.market-store-wide .market-price-line strong,
  .market-store.market-store-wide .market-rupee {
    color: var(--rv-text);
  }

  /* Add to cart */
  .market-store.market-store-wide .market-tile-add {
    background: var(--rv-primary);
    border-color: var(--rv-primary);
    color: #FFFFFF;
  }

  .market-store.market-store-wide .market-tile-add:hover {
    background: var(--rv-primary-hover);
  }

  /* Load more */
  .market-store.market-store-wide .market-load-more {
    background: var(--rv-primary);
    border-color: var(--rv-primary);
    color: #FFFFFF;
  }

  /* DUSTY MAUVE THEME */
  .market-store {
    --rv-primary: #66545E;
    --rv-light: #F0EAED;
  }

  /* Search button */
  .market-store .market-search-row button {
    background: #66545E !important;
    border-color: #66545E !important;
    color: #fff !important;
  }

  /* Selected category */
  .market-store .market-side-selected {
    background: #F0EAED !important;
    color: #66545E !important;
  }

  /* Featured and discount badges */
  .market-store .market-choice-badge,
  .market-store .market-deal-badge {
    background: #66545E !important;
    color: #fff !important;
  }

  /* Other accent text */
  .market-store .market-filter-heading button,
  .market-store .market-section-title > a {
    color: #66545E !important;
  }

  /* Add to cart */
  .market-store .market-tile-add,
  .market-store .market-load-more {
    background: #66545E !important;
    border-color: #66545E !important;
    color: #fff !important;
  }

  /* =====================================
     CATEGORY HEADING ALIGNMENT
  ===================================== */

  /* Breadcrumb */
  .market-store.market-store-wide > .market-breadcrumb {
    display: block !important;
    width: auto !important;
    margin: 0 43px 18px !important;
    padding-top: 18px !important;
    padding-left: 0 !important;
    font-size: 13px !important;
    line-height: 1.5 !important;
    color: #777 !important;
  }

  /* Category title */
  .market-store.market-store-wide > .market-section-title {
    display: flex !important;
    justify-content: space-between !important;
    align-items: flex-end !important;
    margin: 0 43px 24px !important;
    padding: 0 !important;
    width: auto !important;
  }

  /* Heading text */
  .market-store.market-store-wide > .market-section-title h1 {
    margin: 0 !important;
    font-size: 34px !important;
    line-height: 1.2 !important;
    font-weight: 650 !important;
    color: #252927 !important;
  }

  /* Product count */
  .market-store.market-store-wide > .market-section-title p {
    margin: 7px 0 0 !important;
    font-size: 14px !important;
    color: #777 !important;
  }

  /* Main shopping layout */
  .market-store.market-store-wide > .market-layout {
    margin-top: 0 !important;
    padding-left: 43px !important;
    padding-right: 43px !important;
    box-sizing: border-box !important;
  }

  /* Responsive spacing */
  @media (max-width: 650px) {
    .market-store.market-store-wide > .market-breadcrumb {
      margin-left: 16px !important;
      margin-right: 16px !important;
    }

    .market-store.market-store-wide > .market-section-title {
      margin-left: 16px !important;
      margin-right: 16px !important;
    }

    .market-store.market-store-wide > .market-layout {
      padding-left: 16px !important;
      padding-right: 16px !important;
    }
  }

  /* GOLD ACCENT THEME */

  /* Featured badges */
  .market-store .market-choice-badge {
    background: #D5A62E !important;
    color: #292316 !important;
    border: none !important;
  }

  /* Colour filter accents */
  .market-store .market-filter-option input {
    accent-color: #D5A62E !important;
  }

  /* Selected category */
  .market-store .market-side-selected {
    background: #FFF4D6 !important;
    color: #725313 !important;
  }
      /* Filter headings and clear button */
  .market-store .market-filter-heading button {
    color: #A87916 !important;
  }

  /* Gold hover accent */
  .market-store .market-sidebar a:hover {
    color: #A87916 !important;
  }

  /* Keep gold accents subtle */
  .market-store .market-deal-badge {
    background: #FFF0C2 !important;
    color: #725313 !important;
  }

  .market-store .market-tile-add {
    background: #B49A72 !important;
    border: 1px solid #B49A72 !important;
    color: #FFFFFF !important;
    border-radius: 7px !important;
    font-weight: 600 !important;
  }

  .market-store .market-tile-add:hover {
    background: #9D815B !important;
    border-color: #9D815B !important;
  }

  /* =====================================
     UNIFORM PRODUCT IMAGE & CARD SIZES
  ===================================== */

  /* Consistent image container */
  .market-store .market-product-photo {
    width: 100% !important;
    height: 280px !important;
    min-height: 280px !important;
    max-height: 280px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    overflow: hidden !important;
    background: #F7F7F6 !important;
    position: relative !important;
  }

  /* All images fit inside the same area */
  .market-store .market-product-photo img {
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    max-height: 100% !important;
    object-fit: contain !important;
    object-position: center !important;
    display: block !important;
  }

  /* Equal-height product cards */
  .market-store .market-grid {
    align-items: stretch !important;
  }

  .market-store .market-product {
    height: 100% !important;
    display: flex !important;
    flex-direction: column !important;
  }

  /* Consistent product information area */
  .market-store .market-product-content {
    flex: 1 !important;
    display: flex !important;
    flex-direction: column !important;
  }

  /* Keep product buttons aligned */
  .market-store .market-product-content .market-tile-add {
    width: 100% !important;
    margin-top: auto !important;
  }

  /* Mobile image sizing */
  @media (max-width: 650px) {
    .market-store .market-product-photo {
      height: 210px !important;
      min-height: 210px !important;
      max-height: 210px !important;
    }
  }

  /* Align all product action buttons */
  .market-store .market-product {
    display: flex !important;
    flex-direction: column !important;
    height: 100% !important;
  }

  .market-store .market-product-content {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 !important;
    height: 100% !important;
  }

  .market-store .market-tile-add {
    margin-top: auto !important;
    width: 100% !important;
    min-height: 52px !important;
    height: 52px !important;
    flex-shrink: 0 !important;
  }

  /* Keep product details links aligned too */
  .market-store .market-product-content > a:last-child {
    margin-top: 14px !important;
  }

  /* Center text inside all product action buttons */
  .market-store .market-tile-add {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    text-align: center !important;
    width: 100% !important;
    min-height: 52px !important;
    height: 52px !important;
    padding: 0 12px !important;
    box-sizing: border-box !important;
    line-height: 1.3 !important;
  }

  /* Center button labels */
  .market-store .market-tile-add span {
    text-align: center !important;
    width: 100% !important;
  }

  .market-store.market-store-wide {
    --rv-page: #fbf8f3 !important;
    background: #fbf8f3 !important;
  }

  .market-store.market-store-wide .market-layout,
  .market-store.market-store-wide .market-main {
    background: #fbf8f3 !important;
  }

  /* Shop by Category heading */
  .market-section-title h1,
  .market-section-title h2 {
    color: #641E2B !important;
  }

  .market-section-title h1 span,
  .market-section-title h2 span {
    color: #A77B38 !important;
  }

  /* Clickable wishlist heart */
  .market-store .market-product-photo {
    position: relative;
  }

  .market-store .market-product-photo-link {
    display: block;
    position: relative;
    width: 100%;
    height: 100%;
    color: inherit;
    text-decoration: none;
  }

  .market-store .market-wishlist-placeholder {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 5;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 1px solid #ddd;
    border-radius: 50%;
    background: #fff;
    color: #444;
    font-size: 23px;
    line-height: 1;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .market-store .market-wishlist-placeholder:hover {
    transform: scale(1.1);
    border-color: #66545E;
  }

  .market-store .market-wishlist-placeholder.is-wishlisted {
    color: #C0394B;
    border-color: #C0394B;
    background: #fff5f6;
  }

`;

export function CategoriesPage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const q = params.get("q")?.trim().toLowerCase() || "";
  const group = params.get("group")?.trim().toLowerCase() || "";

  const [offers, setOffers] = useState<PublicProductOffer[]>([]);
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState(q);
  const [viewCount, setViewCount] = useState(24);
  const [cartCount, setCartCount] = useState(0);

  const [guestQuantities, setGuestQuantities] =
    useState<Record<string, number>>({});

  const [accountQuantities, setAccountQuantities] =
    useState<Record<string, number>>({});

  const [auth, setAuth] = useState<{
    authenticated: boolean;
    csrf_token: string;
    user?: { role: string };
  }>({
    authenticated: false,
    csrf_token: "",
  });

  const [selectedGroups, setSelectedGroups] = useState<string[]>(
    group ? [group] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColours, setSelectedColours] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedPatterns, setSelectedPatterns] = useState<string[]>([]);

  const [priceFilter, setPriceFilter] = useState("all");
  const [discountFilter, setDiscountFilter] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");

  /* Load categories */
  useEffect(() => {
    let live = true;

    fetchCatalog()
      .then((data) => {
        if (live) setCategories(data);
      })
      .catch((e) => {
        if (live) {
          setError(
            e instanceof Error ? e.message : "Could not load catalogue"
          );
        }
      })
      .finally(() => {
        if (live) setLoading(false);
      });

    return () => {
      live = false;
    };
  }, []);

  /* Load offers */
  useEffect(() => {
    const base = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

    fetch(`${base}/react/api/store/product-offers`, {
      cache: "no-store",
    })
      .then((response) => (response.ok ? response.json() : {}))
      .then((data) => {
        if (Array.isArray(data.offers)) setOffers(data.offers);
      })
      .catch(() => {});
  }, []);

  /* Reset filters on category or search change */
  useEffect(() => {
    setQuery(q);
    setViewCount(24);
    setSelectedGroups(group ? [group] : []);
    setSelectedBrands([]);
    setSelectedColours([]);
    setSelectedSizes([]);
    setSelectedTypes([]);
    setSelectedFabrics([]);
    setSelectedPatterns([]);
    setPriceFilter("all");
    setDiscountFilter("all");
    setInStockOnly(false);
    setFeaturedOnly(false);
    setSortBy("recommended");
  }, [slug, q, group]);

  // /* Cart synchronization */
  // useEffect(() => {
  //   let active = true;

  //   const refresh = async () => {
  //     const guest = readGuestCart();

  //     if (!active) return;

  //     setGuestQuantities(
  //       Object.fromEntries(guest.map((item) => [String(item.product_id), item.quantity]))
  //     );
  //   };
  //         setCartCount(
  //       guest.reduce((sum, line) => sum + line.quantity, 0)
  //     );

  //     try {
  //       const session = await currentSession();

  //       if (!active) return;

  //       setAuth(session);

  //       if (
  //         session.authenticated &&
  //         session.user?.role === "user"
  //       ) {
  //         const data = await getCart();

  //         if (!active) return;

  //         const lines = Object.fromEntries(
  //           (data.items || []).map((line) => [
  //             line.item_id,
  //             line.quantity,
  //           ])
  //         );

  //         setAccountQuantities(lines);

  //         setCartCount(
  //           (data.items || []).reduce(
  //             (sum, line) => sum + line.quantity,
  //             0
  //           ) +
  //             guest.reduce(
  //               (sum, line) => sum + line.quantity,
  //               0
  //             )
  //         );
  //       } else {
  //         setAccountQuantities({});
  //       }
  //     } catch {
  //       if (active) setAccountQuantities({});
  //     }
  //   };

  //   void refresh();

  //   const listener = () => void refresh();

  //   window.addEventListener("cart-updated", listener);
  //   window.addEventListener(JWT_AUTH_CHANGED_EVENT, listener);
  //   window.addEventListener("storage", listener);

  //   return () => {
  //     active = false;
  //     window.removeEventListener("cart-updated", listener);
  //     window.removeEventListener(JWT_AUTH_CHANGED_EVENT, listener);
  //     window.removeEventListener("storage", listener);
  //   };
  // }, []);


    /* Cart synchronization */
  useEffect(() => {
    let active = true;

    const refresh = async () => {
      const guest = readGuestCart();

      if (!active) return;

      setGuestQuantities(
        Object.fromEntries(
          guest.map((item) => [
            String(item.product_id),
            item.quantity,
          ])
        )
      );

      setCartCount(
        guest.reduce((sum, line) => sum + line.quantity, 0)
      );

      try {
        const session = await currentSession();

        if (!active) return;

        setAuth(session);

        if (
          session.authenticated &&
          session.user?.role === "user"
        ) {
          const data = await getCart();

          if (!active) return;

          const lines = Object.fromEntries(
            (data.items || []).map((line) => [
              line.item_id,
              line.quantity,
            ])
          );

          setAccountQuantities(lines);

          setCartCount(
            (data.items || []).reduce(
              (sum, line) => sum + line.quantity,
              0
            ) +
              guest.reduce(
                (sum, line) => sum + line.quantity,
                0
              )
          );
        } else {
          setAccountQuantities({});
        }
      } catch {
        if (active) setAccountQuantities({});
      }
    };

    void refresh();

    const listener = () => void refresh();

    window.addEventListener("cart-updated", listener);
    window.addEventListener(JWT_AUTH_CHANGED_EVENT, listener);
    window.addEventListener("storage", listener);

    return () => {
      active = false;
      window.removeEventListener("cart-updated", listener);
      window.removeEventListener(JWT_AUTH_CHANGED_EVENT, listener);
      window.removeEventListener("storage", listener);
    };
  }, []);
  /* Cart operations */
  const changeCart = async (
    item: CatalogItem,
    requested: number
  ) => {
    const stock = Math.max(
      0,
      Math.floor(Number(item.stock_quantity) || 0)
    );

    const next = Math.max(0, Math.min(stock, requested));

    if (auth.authenticated && auth.user?.role !== "user") {
      throw new Error("Please shop using a customer account.");
    }

    if (auth.authenticated) {
      const stored = guestQuantities[item.id] || 0;
      const server = accountQuantities[item.id] || 0;

      if (stored && next >= server) {
        setGuestQuantity(item.id, next - server, stock);
      } else {
        if (!next && server) {
          await removeCartItem(item.id, auth.csrf_token);
        } else if (next && !server) {
          await addCartItem(item.id, next, auth.csrf_token);
        } else if (next) {
          await updateCartItem(
            item.id,
            { action: "set", quantity: next },
            auth.csrf_token
          );
        }

        if (stored) setGuestQuantity(item.id, 0, stock);

        window.dispatchEvent(new Event("cart-updated"));
      }
    } else {
      setGuestQuantity(item.id, next, stock);
    }

    const guest = readGuestCart();

    setGuestQuantities(
      Object.fromEntries(
        guest.map((line) => [line.itemId, line.quantity])
      )
    );

    setCartCount(
      guest.reduce((sum, line) => sum + line.quantity, 0) +
      Object.values(accountQuantities).reduce(
        (sum, value) => sum + value,
        0
      )
    );
  };

  /* Category hierarchy */
  const chosen = categories.find((category) => category.slug === slug);

  const roots = categories.filter(
    (category) =>
      !category.parent_id ||
      !categories.some((other) => other.id === category.parent_id)
  );

  const getKids = (id: string) =>
    categories.filter((category) => category.parent_id === id);

  const getAncestor = (
    category: CatalogCategory
  ): CatalogCategory => {
    let node = category;
    const seen = new Set<string>();

    while (node.parent_id && !seen.has(node.id)) {
      seen.add(node.id);

      const parent = categories.find(
        (candidate) => candidate.id === node.parent_id
      );

      if (!parent) break;
      node = parent;
    }

    return node;
  };

  const activeRoot = chosen ? getAncestor(chosen) : null;
  const visibleRoots = chosen && activeRoot ? [activeRoot] : roots;

  const isInTree = (
    category: CatalogCategory,
    parent: CatalogCategory
  ): boolean => {
    let node = category;
    const seen = new Set<string>();

    while (node.parent_id && !seen.has(node.id)) {
      if (node.parent_id === parent.id) return true;

      seen.add(node.id);

      const next = categories.find(
        (candidate) => candidate.id === node.parent_id
      );

      if (!next) break;
      node = next;
    }

    return false;
  };

  const allRows = useMemo<ProductRow[]>(
    () =>
      categories.flatMap((category) =>
        (category.items || [])
          .filter((item) => item.is_active !== false)
          .map((item) => ({
            item,
            category,
            root: getAncestor(category),
          }))
      ),
    [categories]
  );

  const categoryRows = allRows.filter(({ category }) =>
    !chosen ||
    category.id === chosen.id ||
    isInTree(category, chosen)
  );

  /* Available filter options */
  const availableGroups = [
    ...new Set(
      categoryRows
        .map(({ item }) => item.group_name?.trim())
        .filter((value): value is string => Boolean(value))
    ),
  ];

  const availableBrands = getFilterValues(categoryRows, "brand");
  const availableColours = getFilterValues(categoryRows, "colour");
  const availableSizes = getFilterValues(categoryRows, "size");
  const availableTypes = getFilterValues(categoryRows, "type");
  const availableFabrics = getFilterValues(categoryRows, "fabric");
  const availablePatterns = getFilterValues(categoryRows, "pattern");

  /* Product filtering */
  const filtered = categoryRows
    .filter(({ item, category }) => {
      const searchMatch =
        !q ||
        `${item.name} ${category.name} ${item.description || ""}`
          .toLowerCase()
          .includes(q);

      const groupMatch =
        !selectedGroups.length ||
        selectedGroups.some(
          (value) =>
            (item.group_name || "").toLowerCase() === value.toLowerCase()
        );

      const brand = getProductAttribute(item, [
        "brand_name", "brand", "brandName",
      ]);
      const type = getProductAttribute(item, [
        "product_type", "type", "item_type",
      ]);
      const fabric = getProductAttribute(item, [
        "fabric_family", "fabric", "material",
      ]);
      const pattern = getProductAttribute(item, [
        "pattern", "print_type",
      ]);

      const colours = getVariantValues(item, "color");
      const sizes = getVariantValues(item, "size");

      const price = Number(item.price) || 0;
      const mrp = Math.max(
        Number(item.compare_price) || 0,
        Number(item.regular_price) || 0,
        price
      );

      const discount =
        mrp > price ? Math.round(((mrp - price) * 100) / mrp) : 0;

      const priceMatch =
        priceFilter === "all" ||
        (priceFilter === "under500" && price < 500) ||
        (priceFilter === "500to1000" && price >= 500 && price < 1000) ||
        (priceFilter === "1000to2500" && price >= 1000 && price < 2500) ||
        (priceFilter === "2500plus" && price >= 2500);

      const discountMatch =
        discountFilter === "all" ||
        (discountFilter === "10" && discount >= 10) ||
        (discountFilter === "20" && discount >= 20) ||
        (discountFilter === "30" && discount >= 30) ||
        (discountFilter === "50" && discount >= 50);

      return (
        searchMatch &&
        groupMatch &&
        priceMatch &&
        discountMatch &&
        (!selectedBrands.length || selectedBrands.includes(brand)) &&
        (!selectedColours.length ||
          selectedColours.some((value) =>
            colours.some((colour) =>
              colour.toLowerCase() === value.toLowerCase()
            )
          )) &&
        (!selectedSizes.length ||
          selectedSizes.some((value) =>
            sizes.some((size) =>
              size.toLowerCase() === value.toLowerCase()
            )
          )) &&
        (!selectedTypes.length || selectedTypes.includes(type)) &&
        (!selectedFabrics.length || selectedFabrics.includes(fabric)) &&
        (!selectedPatterns.length || selectedPatterns.includes(pattern)) &&
        (!inStockOnly || Number(item.stock_quantity) > 0) &&
        (!featuredOnly || item.is_featured === true)
      );
    })
    .sort((a, b) => {
      const priceA = Number(a.item.price) || 0;
      const priceB = Number(b.item.price) || 0;

      if (sortBy === "price-low") return priceA - priceB;
      if (sortBy === "price-high") return priceB - priceA;
      if (sortBy === "name") {
        return a.item.name.localeCompare(b.item.name);
      }

      return (
        Number(b.item.is_featured === true) -
        Number(a.item.is_featured === true)
      );
    });

  /* Filter controls */
  const clearFilters = () => {
    setSelectedGroups([]);
    setSelectedBrands([]);
    setSelectedColours([]);
    setSelectedSizes([]);
    setSelectedTypes([]);
    setSelectedFabrics([]);
    setSelectedPatterns([]);
    setPriceFilter("all");
    setDiscountFilter("all");
    setInStockOnly(false);
    setFeaturedOnly(false);
    setSortBy("recommended");
  };

  const toggleValue = (
    values: string[],
    setter: (next: string[]) => void,
    value: string,
    checked: boolean
  ) => {
    setter(
      checked
        ? [...values, value]
        : values.filter((entry) => entry !== value)
    );
  };

  const renderCheckboxFilter = (
    title: string,
    values: string[],
    selected: string[],
    setter: (next: string[]) => void
  ) =>
    values.length ? (
      <details className="market-filter-section">
        <summary>{title}</summary>

        {values.map((value) => (
          <label
            className="market-filter-option"
            key={`${title}-${value}`}
          >
            <input
              type="checkbox"
              checked={selected.includes(value)}
              onChange={(event) =>
                toggleValue(
                  selected,
                  setter,
                  value,
                  event.target.checked
                )
              }
            />
            <span>{value}</span>
          </label>
        ))}
      </details>
    ) : null;
      const rootTitle =
    chosen?.name || "Discover products from every category";

  return (
    <div className="market-store market-store-wide">
      <style>{CATEGORIES_PAGE_CSS}</style>

      <div className="market-top-strip">
        <div className="market-top-inner">
          <Link to="/categories" className="market-all">
            ☰ All categories
          </Link>

          <nav aria-label="Shop by category">
            {roots.map((category) => (
              <Link
                className={
                  activeRoot?.id === category.id ? "active" : ""
                }
                key={category.id}
                to={linkTo(category)}
              >
                {category.name}
              </Link>
            ))}
          </nav>

          <Link to="/store/cart" className="market-top-cart">
            🛒 Cart {cartCount > 0 ? `(${cartCount})` : ""}
          </Link>
        </div>
      </div>

      <div className="market-breadcrumb">
        <Link to="/categories">Store</Link>
        {activeRoot && (
          <>
            {" / "}
            <Link to={linkTo(activeRoot)}>{activeRoot.name}</Link>
          </>
        )}
        {chosen && chosen.id !== activeRoot?.id
          ? ` / ${chosen.name}`
          : ""}
      </div>

      <div id="market-products" className="market-section-title">
        <div>
          <h1>{q ? `Search: ${q}` : rootTitle}</h1>
          <p>
            {filtered.length} products{" "}
            {chosen ? `in ${chosen.name}` : "across our store"}
          </p>
        </div>
        {chosen && <Link to="/categories">Clear category</Link>}
      </div>

      <div className="market-layout">
        <aside
          className="market-sidebar"
          aria-label="Categories and product filters"
        >
          <h2>Shop by Category</h2>

          <Link
            to="/categories"
            className={!chosen ? "market-side-selected" : ""}
          >
            All products <span>›</span>
          </Link>

          {visibleRoots.map((root) => (
            <div key={root.id} className="market-side-branch">
              <Link
                to={linkTo(root)}
                className={`market-side-root ${
                  activeRoot?.id === root.id ? "market-side-selected" : ""
                }`}
              >
                {root.name}
                <span>›</span>
              </Link>

              {(activeRoot?.id === root.id || !chosen) &&
                getKids(root.id).map((child) => (
                  <div className="market-side-child" key={child.id}>
                    <Link
                      className={
                        chosen?.id === child.id
                          ? "market-side-selected"
                          : ""
                      }
                      to={linkTo(child)}
                    >
                      {child.name}
                    </Link>

                    {chosen?.id === child.id &&
                      getKids(child.id).map((grandchild) => (
                        <Link
                          className="market-side-grand"
                          key={grandchild.id}
                          to={linkTo(grandchild)}
                        >
                          {grandchild.name}
                        </Link>
                      ))}
                  </div>
                ))}
            </div>
          ))}

          <div className="market-filter-panel">
            <div className="market-filter-heading">
              <h2>Filters</h2>
              <button type="button" onClick={clearFilters}>
                Clear All
              </button>
            </div>

            {renderCheckboxFilter(
              "Department / Product Group",
              availableGroups,
              selectedGroups,
              setSelectedGroups
            )}

            {renderCheckboxFilter(
              "Brand",
              availableBrands,
              selectedBrands,
              setSelectedBrands
            )}

            {renderCheckboxFilter(
              "Colour",
              availableColours,
              selectedColours,
              setSelectedColours
            )}

            {renderCheckboxFilter(
              "Size",
              availableSizes,
              selectedSizes,
              setSelectedSizes
            )}

            {renderCheckboxFilter(
              "Type",
              availableTypes,
              selectedTypes,
              setSelectedTypes
            )}

            {renderCheckboxFilter(
              "Fabric Family",
              availableFabrics,
              selectedFabrics,
              setSelectedFabrics
            )}

            {renderCheckboxFilter(
              "Pattern",
              availablePatterns,
              selectedPatterns,
              setSelectedPatterns
            )}

            <details className="market-filter-section" open>
              <summary>Price</summary>

              {[
                { value: "all", label: "All prices" },
                { value: "under500", label: "Under ₹500" },
                { value: "500to1000", label: "₹500 – ₹999" },
                { value: "1000to2500", label: "₹1,000 – ₹2,499" },
                { value: "2500plus", label: "₹2,500 and above" },
              ].map((option) => (
                <label className="market-filter-option" key={option.value}>
                  <input
                    type="radio"
                    name="market-price"
                    checked={priceFilter === option.value}
                    onChange={() => setPriceFilter(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </details>

            <details className="market-filter-section">
              <summary>Discount</summary>

              {[
                { value: "all", label: "All discounts" },
                { value: "10", label: "10% and above" },
                { value: "20", label: "20% and above" },
                { value: "30", label: "30% and above" },
                { value: "50", label: "50% and above" },
              ].map((option) => (
                <label className="market-filter-option" key={option.value}>
                  <input
                    type="radio"
                    name="market-discount"
                    checked={discountFilter === option.value}
                    onChange={() => setDiscountFilter(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </details>

            <details className="market-filter-section">
              <summary>Availability</summary>
              <label className="market-filter-option">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(event) => setInStockOnly(event.target.checked)}
                />
                <span>In stock only</span>
              </label>
            </details>

            <details className="market-filter-section">
              <summary>Collections</summary>
              <label className="market-filter-option">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(event) => setFeaturedOnly(event.target.checked)}
                />
                <span>Featured products</span>
              </label>
            </details>
          </div>

          <div className="market-side-help">
            Secure checkout
            <br />
            <small>
              Guest cart is saved on this browser until you sign in.
            </small>
          </div>
        </aside>

        <main className="market-main">
          <div className="market-results-toolbar">
            <span>{filtered.length} products</span>

            <label>
              Sort by:{" "}
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>

          {loading ? (
            <p className="market-loading">Loading products…</p>
          ) : error ? (
            <p role="alert" className="market-error">{error}</p>
          ) : !filtered.length ? (
            <div className="market-empty">
              No products found.{" "}
              <button type="button" onClick={clearFilters}>
                Clear filters
              </button>{" "}
              <Link to="/categories">Show all products</Link>
            </div>
          ) : (
            <>
              <div className="market-grid">
                {filtered.slice(0, viewCount).map(({ item, root }) => (
                  <ProductTile
                    key={item.id}
                    item={item}
                    rootName={root.name}
                    offer={offers.find(
                      (offer) =>
                        offer.applicable_to === "all" ||
                        offer.applicable_to === "catalogue" ||
                        offer.product_ids.includes(item.id)
                    )}
                    quantity={
                      (guestQuantities[item.id] || 0) +
                      (accountQuantities[item.id] || 0)
                    }
                    onQuantityChange={changeCart}
                  />
                ))}
              </div>

              {filtered.length > viewCount && (
                <button
                  type="button"
                  className="market-load-more"
                  onClick={() => setViewCount((count) => count + 24)}
                >
                  Show more products
                </button>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}