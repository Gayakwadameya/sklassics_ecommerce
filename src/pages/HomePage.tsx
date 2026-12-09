import { useEffect, useMemo, useState } from "react";
import { HomeHero } from "../components/HomeHero";
import { FiBookOpen, FiCheckCircle, FiGift, FiHeadphones, FiHeart, FiHome, FiMonitor, FiShoppingBag, FiStar, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { fetchCatalog } from "../lib/guestCart";
import { productDetailHref } from "../lib/productLinks";
import type { CatalogCategory, CatalogItem } from "../services/coreCommerceApi";
import "../styles/royal-home.css";

const collectionIcon = (name: string) => {
  const value = name.toLowerCase();
  if (/cloth|shirt|fashion|dress/.test(value)) return <FiShoppingBag aria-hidden="true" />;
  if (/elect|phone|camera|computer/.test(value)) return <FiMonitor aria-hidden="true" />;
  if (/home|kitchen|decor|furniture/.test(value)) return <FiHome aria-hidden="true" />;
  if (/beauty|care|cosmetic/.test(value)) return <FiHeart aria-hidden="true" />;
  if (/sport|fit|gym/.test(value)) return <FiStar aria-hidden="true" />;
  if (/book|stationery/.test(value)) return <FiBookOpen aria-hidden="true" />;
  if (/toy|game/.test(value)) return <FiGift aria-hidden="true" />;
  if (/pooja|puja|ritual|diya/.test(value)) return <FiStar aria-hidden="true" />;
  if (/music|audio/.test(value)) return <FiHeadphones aria-hidden="true" />;
  return <FiShoppingBag aria-hidden="true" />;
};

const categoryHref = (slug: string) => `/categories/${encodeURIComponent(slug)}`;
const productHref = (_category: CatalogCategory, item: CatalogItem) => productDetailHref(item.id);

type StoreProduct = { category: CatalogCategory; item: CatalogItem };

/**
 * Home page section spacing lives here instead of another stylesheet.
 * These scoped overrides win over the old 1320px max-width in royal-home.css.
 * Hero background/video styling stays entirely inside HomeHero.tsx.
 */
const HOME_PAGE_LAYOUT_CSS = `
  .royal-home.royal-home-wide {
    --home-page-gutter: clamp(18px, 2.4vw, 48px);
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  /* Align the title, category cards, and featured products with the header. */
  .royal-home.royal-home-wide .royal-section {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-left: var(--home-page-gutter) !important;
    padding-right: var(--home-page-gutter) !important;
    box-sizing: border-box;
  }

  /* Older home CSS can cap these child containers separately. */
  .royal-home.royal-home-wide .royal-section-header,
  .royal-home.royal-home-wide .royal-collection-grid,
  .royal-home.royal-home-wide .royal-featured-grid {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    box-sizing: border-box;
  }

  .royal-home.royal-home-wide .royal-collection-grid > *,
  .royal-home.royal-home-wide .royal-featured-grid > * {
    min-width: 0;
  }

  /* Keep the lower call-to-action aligned with the same left/right gutters. */
  .royal-home.royal-home-wide .royal-bottom-cta {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-left: var(--home-page-gutter) !important;
    padding-right: var(--home-page-gutter) !important;
    box-sizing: border-box;
  }

  @media (max-width: 768px) {
    .royal-home.royal-home-wide { --home-page-gutter: 20px; }
    .royal-home.royal-home-wide .royal-section-header {
      gap: 12px;
      flex-wrap: wrap;
    }
  }

  @media (max-width: 480px) {
    .royal-home.royal-home-wide { --home-page-gutter: 16px; }
  }

/* =====================================
   TATA CLIQ STYLE CATEGORY CARDS
===================================== */

.royal-home.royal-home-wide .royal-collection-grid {
  display: grid !important;
  grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
  gap: 24px 18px !important;
  align-items: start;
}

.royal-home.royal-home-wide .royal-collection {
  display: flex !important;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;

  padding: 0 !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;

  text-align: center;
  text-decoration: none;
}

.royal-home.royal-home-wide .royal-collection-visual {
  width: 76px !important;
  height: 76px !important;
  min-width: 76px;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0 !important;
  border-radius: 0 !important;
  background: #f5f5f5;
  box-shadow: none !important;
}

.royal-home.royal-home-wide .royal-collection-visual img {
  display: block;
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  border-radius: 0 !important;
}

.royal-home.royal-home-wide .royal-collection-visual span {
  font-size: 27px;
}

.royal-home.royal-home-wide .royal-collection h3 {
  margin: 0;
  color: #242424;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  text-transform: uppercase;
  text-align: center;
}

.royal-home.royal-home-wide .royal-collection small {
  display: none !important;
}

.royal-home.royal-home-wide .royal-collection:hover h3 {
  color: #8c2945;
}

/* Tablet */
@media (max-width: 900px) {
  .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  }
}

/* Mobile */
@media (max-width: 560px) {
  .royal-home.royal-home-wide .royal-collection-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 20px 12px !important;
  }

  .royal-home.royal-home-wide .royal-collection-visual {
    width: 70px !important;
    height: 70px !important;
    min-width: 70px;
  }

  .royal-home.royal-home-wide .royal-collection h3 {
    font-size: 10px;
  }
}
  .royal-home .royal-connect-banner {
  width: 100% !important;
  max-width: none !important;
  padding: 0 clamp(16px, 2.4vw, 48px) !important;
  margin: 30px auto !important;
  box-sizing: border-box;
  background: transparent !important;
  box-shadow: none !important;
}

.royal-home .royal-connect-banner img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
}

@media (max-width: 600px) {
  .royal-home .royal-connect-banner {
    padding: 0 12px !important;
  }
}

`;

export function HomePage() {
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetchCatalog().then(data => {
      if (active) setCategories(data.filter(category => category.is_active !== false));
    }).catch(() => { if (active) setMessage("Collections are temporarily unavailable. Visit the shop to retry."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const roots = useMemo(() => categories.filter(category => !category.parent_id || !categories.some(other => other.id === category.parent_id)), [categories]);
  const featured = useMemo<StoreProduct[]>(() => categories.flatMap(category =>
    (category.items || []).filter(item => item.is_active !== false)
      .map(item => ({ category, item }))), [categories]);
  return <div className="royal-home royal-home-wide">
    <style>{HOME_PAGE_LAYOUT_CSS}</style>
    <HomeHero roots={roots} featured={featured} />

    {/* <section className="royal-promise-strip" aria-label="How shopping works">
      <div className="royal-promises">
        <div className="royal-promise"><span className="royal-promise-icon" aria-hidden="true"><FiStar /></span><p><strong>Curated Collections</strong><small>Explore products across categories</small></p></div>
        <div className="royal-promise"><span className="royal-promise-icon" aria-hidden="true"><FiTruck /></span><p><strong>Delivery Updates</strong><small>View your estimated delivery date</small></p></div>
        <div className="royal-promise"><span className="royal-promise-icon" aria-hidden="true"><FiShoppingBag /></span><p><strong>Shop Before Sign In</strong><small>Save items in your guest cart</small></p></div>
        <div className="royal-promise"><span className="royal-promise-icon" aria-hidden="true"><FiCheckCircle /></span><p><strong>Order Tracking</strong><small>See status updates in My Orders</small></p></div>
      </div>
    </section> */}

    <section className="royal-section royal-collections" id="categories">
      <div className="royal-section-header"><div><span className="royal-section-tag">EXPLORE THE STORE</span><h2>Shop by <em>Category</em></h2><p>Find the collection that fits what you’re looking for.</p></div><Link to="/categories" className="royal-text-link">All categories →</Link></div>
      
<div className="royal-collection-grid">
  {roots.slice(0, 12).map(category => (
    <Link
      className="royal-collection"
      key={category.id}
      to={categoryHref(category.slug)}
    >
      <div className="royal-collection-visual">
        {category.image_url ? (
          <img
            src={category.image_url}
            alt={category.name}
            loading="lazy"
            onError={event => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span aria-hidden="true">
            {collectionIcon(category.name)}
          </span>
        )}
      </div>

      <h3>{category.name}</h3>
    </Link>
  ))}
</div>

    </section>

    <section className="royal-section royal-featured" id="featured-products">
      <div className="royal-section-header"><div><span className="royal-section-tag">HANDPICKED FOR YOU</span><h2>Featured <em>Products</em></h2><p>Browse items currently available in our store.</p></div><Link to="/store" className="royal-text-link">Shop all products →</Link></div>
      <div className="royal-featured-grid">{featured.filter(({ item }) => item.is_featured).concat(featured.filter(({ item }) => !item.is_featured)).slice(0, 8).map(({ item, category }) => {
        const price = Number(item.price || 0);
        const regular = Math.max(price, Number(item.compare_price || 0), Number(item.regular_price || 0));
        const discount = regular > price && price > 0 ? Math.round((regular - price) * 100 / regular) : 0;
        return <Link to={productHref(category, item)} className="royal-featured-card" key={item.id}>
          <div className="royal-featured-photo">{item.image_url ? <img loading="lazy" src={item.image_url} alt={item.name} onError={event => { event.currentTarget.style.display = "none"; }} /> : <span aria-hidden="true">{collectionIcon(category.name)}</span>}{discount > 0 && <b>{discount}% OFF</b>}</div>
          <div className="royal-featured-info"><small>{category.name}</small><h3>{item.name}</h3><p><strong>₹{price.toLocaleString("en-IN")}</strong>{regular > price && <s>₹{regular.toLocaleString("en-IN")}</s>}</p><span>View Details →</span></div>
        </Link>;
      })}</div>
      {!loading && featured.length === 0 && <p className="royal-loading">Featured products will appear after you add products in the admin catalogue.</p>}
    </section>

    <section className="royal-bottom-cta royal-connect-banner">
  <img
    src="https://ctfassetsprod.tatacliq.com/?url=https://images.ctfassets.net/69qx72t49ip2/7rFjNnvsN8RmvMXPC81wmA/f5e4bad8d82c1b7a009acc5b7e4d34e9/WEB_Connect-Banner.jpg"
    alt="Shop smart and stay safe"
    loading="lazy"
  />
</section>
  </div>;
}
