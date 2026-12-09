import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCatalog } from "../lib/guestCart";
import type { CatalogCategory } from "../services/coreCommerceApi";
import "../styles/about-us-royal.css";

/** Edit this copy to add verified company facts; no other company's history or claims are used. */
const PILLARS = [
  { icon: "✦", title: "Thoughtful Selection", text: "Explore products arranged into clear categories, with item details, images and specifications where available." },
  { icon: "◈", title: "Clear Pricing", text: "Review product prices and applicable offers, with delivery charges calculated according to the store's current settings." },
  { icon: "♡", title: "Customer-First Orders", text: "Shop before signing in, follow order updates and contact the store's support team whenever you need assistance." },
];

export default function AboutUsPage() {
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  useEffect(() => {
    let mounted = true;
    fetchCatalog().then(rows => { if (mounted) setCategories(rows.filter(c => c.is_active !== false)); }).catch(() => {});
    return () => { mounted = false; };
  }, []);
  const liveProductCount = useMemo(() => categories.reduce((sum, c) => sum + (c.items || []).filter(item => item.is_active !== false).length, 0), [categories]);
  const mainCategoryCount = useMemo(() => categories.filter(c => !c.parent_id || !categories.some(p => p.id === c.parent_id)).length, [categories]);
  return (
    <div className="royal-about" id="about-top">
      <header className="royal-about-banner">
        <div className="royal-about-container">
          <p className="royal-about-kicker">THE RUDRAAMSHIKA COLLECTION</p>
          <h1>About Rudraamshika</h1>
          <p>Discover more about the way we make online shopping simple.</p>
          <nav className="royal-about-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span>About Us</span></nav>
        </div>
      </header>

      <section className="royal-about-story royal-about-container" aria-labelledby="royal-about-story-heading">
        <div className="royal-about-copy">
          <p className="royal-about-eyebrow">✦ OUR STORE & OUR MISSION</p>
          <h2 id="royal-about-story-heading">Where <em>Choice</em> Meets Thoughtful Shopping</h2>
          <p>Rudraamshika brings together products from a range of categories in one convenient online store. Whether you are browsing clothing, electronics, home essentials or something else, we aim to make finding and comparing products straightforward.</p>
          <p>Browse detailed product pages with images, available videos, documents and specifications. See the displayed price, discounts, stock availability and estimated delivery date before placing an order.</p>
          <p>Orders are handled directly by the store administration. You can view updates through My Orders, and availability or delivery charges are determined by the store's current settings and supported service areas.</p>
          <Link className="royal-about-cta" to="/store"><span aria-hidden="true">▣</span> Explore Our Products <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="royal-about-showcase">
          <div className="royal-about-art" role="img" aria-label="Decorative illustration of the Rudraamshika product collections">
            <div className="royal-about-art-ring" aria-hidden="true" />
            <div className="royal-about-art-logo" aria-hidden="true">R</div>
            <span className="royal-about-art-caption">THE RUDRAAMSHIKA COLLECTION</span>
            <div className="royal-about-art-icons" aria-hidden="true"><span>◈</span><span>✦</span><span>◇</span></div>
          </div>
          <div className="royal-about-stat-grid" aria-label="Our shopping features">
            <div className="royal-about-stat"><strong>{mainCategoryCount || "—"}</strong><span>Main categories currently listed</span></div>
            <div className="royal-about-stat"><strong>{liveProductCount || "—"}</strong><span>Active product listings</span></div>
            <div className="royal-about-stat"><strong>24/7</strong><span>Online product browsing</span></div>
            <div className="royal-about-stat"><strong>✓</strong><span>Order status tracking</span></div>
          </div>
          <p className="royal-about-stat-note">Catalogue counts come from currently active listings; a dash means no items are loaded.</p>
        </div>
      </section>

      <section className="royal-about-values" aria-labelledby="royal-about-values-heading">
        <div className="royal-about-container">
          <p className="royal-about-values-eyebrow">WHAT MATTERS TO US</p>
          <h2 id="royal-about-values-heading">Our Core Pillars</h2>
          <div className="royal-about-values-grid">
            {PILLARS.map(pillar => <article key={pillar.title} className="royal-about-value-card">
              <span className="royal-about-value-icon" aria-hidden="true">{pillar.icon}</span><h3>{pillar.title}</h3><p>{pillar.text}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section className="royal-about-bottom royal-about-container">
        <div><p className="royal-about-eyebrow">READY TO EXPLORE?</p><h2>Find your next favourite product.</h2><p>Browse the latest products and categories in the shop.</p></div>
        <Link to="/categories" className="royal-about-cta">Browse Categories <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
