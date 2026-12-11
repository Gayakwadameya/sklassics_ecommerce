
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  MapPin,
  CreditCard,
  Bell,
  Gift,
  Wallet,
  BadgeCheck,
  ChevronRight,
  Sparkles,
  Tag,
  UserRoundCog,
  FileText,
  CircleHelp,
  Star,
} from "lucide-react";
import "../styles/cliq-perks-page.css";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

type Profile = {
  full_name: string;
  email: string;
  phone?: string;
};

export default function CliqPerksPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile>({
    full_name: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"current" | "next">("current");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const response = await fetch(`${BASE}/react/api/profile`, {
          credentials: "include",
          cache: "no-store",
        });

        if (response.status === 401) {
          navigate("/react/login?next=/my-account/cliq-perks/homepage", {
            replace: true,
          });
          return;
        }

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load account");
        }

        if (active) setProfile(data.profile);
      } catch (error) {
        console.error("Unable to load account:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadProfile();

    return () => {
      active = false;
    };
  }, [navigate]);

  const name = profile.full_name || "Customer";
  const initial = name.charAt(0).toUpperCase();

  const menuItems = [
    { label: "Wishlist", icon: Heart, path: "/wishlist" },
    { label: "Order History", icon: ShoppingBag, path: "/orders" },
    {
      label: "CLiQ Perks",
      icon: Sparkles,
      path: "/my-account/cliq-perks/homepage",
    },
    { label: "Addresses", icon: MapPin, path: "/addresses" },
{ label: "Payment Modes", icon: CreditCard, path: "/my-account/payment-details" },
    { label: "Coupons & Alerts", icon: Bell, path: "/my-account/alerts" },
    { label: "Gift Card", icon: Gift, path: "/gift-cards" },
    { label: "CLiQ Cash", icon: Wallet, path: "/my-account/cliq-cash" },
    { label: "Power Cash", icon: Tag, path: "/my-account/cliq-cash" },
    { label: "Manage Notifications", icon: Bell, path: "/profile" },
    { label: "Profile", icon: UserRoundCog, path: "/profile" },
  ];

  const currentBenefits = [
    {
      title: "Exclusive Tier Coupon",
      description: "Enjoy FLAT 5% OFF* on orders above ₹1,500 with code BRONZEPERK",
    },
    {
      title: "NeuCoins On Every Order",
      description: "Earn 0.1% NeuCoins* on your orders and bonus rewards** on select events",
    },
    {
      title: "Shop Smarter",
      description: "Unlock added savings with Power Cash on eligible brands",
    },
    {
      title: "Build Your Beauty Streak",
      description: "Access special beauty-only deals and perks",
    },
  ];

  const nextBenefits = [
    {
      title: "Higher Tier Rewards",
      description: "Explore additional rewards available at the next membership tier.",
    },
    {
      title: "Exclusive Offers",
      description: "Discover additional member offers and shopping benefits.",
    },
    {
      title: "More NeuCoins",
      description: "Enjoy enhanced reward opportunities on eligible purchases.",
    },
  ];

  const benefits = activeTab === "current" ? currentBenefits : nextBenefits;

  return (
    <main className="perks-page">
      <div className="perks-layout">

        {/* LEFT MENU */}
        <aside className="perks-sidebar">
          <div className="perks-menu-heading">Menu</div>

          <nav className="perks-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active =
                item.path === "/my-account/cliq-perks/homepage";

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={active ? "active" : ""}
                >
                  <Icon size={23} strokeWidth={1.4} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* CENTRE CONTENT */}
        <section className="perks-main">

          {/* MEMBERSHIP HERO */}
          <div className="perks-hero">
            <div className="perks-hero-top">
              <div className="perks-brand">CLiQ<span>Perks</span></div>
              <span>STEP INTO A WORLD OF DELIGHT</span>
            </div>

            <div className="perks-hero-content">
              <div className="perks-hero-copy">
                <p>Hello {loading ? "..." : name.split(" ")[0]}</p>
                <h1>You're a BRONZE Member</h1>

                <Link
                  to="/my-account/cliq-cash"
                  className="perks-neucoins-box"
                >
                  <span>NeuCoins Balance</span>
                  <strong>✧ 0.00</strong>
                  <ChevronRight size={20} />
                </Link>

                <Link to="/categories" className="perks-shop-button">
                  SHOP & REDEEM
                </Link>
              </div>

              <div className="perks-card-art">
                <div className="perks-card-logo">CLiQ<span>Perks</span></div>
                <div className="perks-card-stars">✦　·　✧　·　✦</div>
                <strong>BRONZE</strong>
              </div>
            </div>

            <div className="perks-tier-progress">
              <div className="perks-tier-line">
                <span className="selected" />
                <span />
                <span />
                <span />
              </div>
              <div className="perks-tier-labels">
                <span className="selected">BRONZE</span>
                <span>SILVER ◉</span>
                <span>GOLD</span>
                <span>PLATINUM</span>
              </div>
            </div>
          </div>

          {/* BENEFIT TABS */}
          <div className="perks-benefits">
            <div className="perks-tabs">
              <button
                className={activeTab === "current" ? "active" : ""}
                onClick={() => setActiveTab("current")}
              >
                YOUR BENEFITS
              </button>
              <button
                className={activeTab === "next" ? "active" : ""}
                onClick={() => setActiveTab("next")}
              >
                NEXT TIER BENEFITS
              </button>
            </div>

            <div className="perks-benefit-list">
              {benefits.map((benefit) => (
                <div className="perks-benefit-row" key={benefit.title}>
                  <Sparkles size={27} strokeWidth={1.2} />
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                  <ChevronRight size={18} />
                </div>
              ))}
            </div>

            {/* DISCOVER TIERS BANNER */}
            <Link to="/my-account/cliq-perks/homepage" className="perks-discover-banner">
              <div>
                <span>DISCOVER ALL TIERS</span>
                <p>BRONZE　 SILVER　 GOLD　 PLATINUM</p>
              </div>
              <div className="perks-tier-cards">
                <span>BRONZE</span>
                <span>SILVER</span>
                <span>GOLD</span>
                <span>PLATINUM</span>
              </div>
            </Link>

            {/* EXCLUSIVE OFFERS */}
            <h2 className="perks-section-heading">EXCLUSIVELY FOR YOU</h2>

            <div className="perks-promo-banner">
              <strong>FLAT 5% OFF* WITH CODE BRONZEPERK</strong>
              <span>ON ORDERS ABOVE ₹1,500</span>
            </div>

            <div className="perks-beauty-banner">
              <div className="perks-beauty-title">
                <strong>BEAUTY</strong>
                <span>STREAK</span>
              </div>
              <div>
                <h3>YOUR NEW REWARDS RITUAL</h3>
                <p>Unlock special beauty offers on eligible orders.</p>
              </div>
              <div className="perks-beauty-steps">
                <span>1<br />FLAT ₹150 OFF</span>
                <span>2<br />FLAT ₹250 OFF</span>
                <span>3<br />FLAT ₹400 OFF</span>
              </div>
            </div>

            <div className="perks-birthday-banner">
              <div className="perks-birthday-art">🎂</div>
              <div>
                <h3>WE'VE SAVED A SURPRISE FOR YOU</h3>
                <p>Add your birthday so we know when to send your special treat!</p>
                <Link to="/profile">ADD YOUR DATE OF BIRTH</Link>
              </div>
            </div>

            {/* FAQ */}
            <h2 className="perks-section-heading perks-faq-heading">
              WANT TO KNOW MORE?
            </h2>

            <div className="perks-faq-list">
              <Link to="/terms/cliq-cash-faq">
                <Sparkles size={22} />
                <span>About CLiQ Perks Loyalty Programme?</span>
                <ChevronRight size={19} />
              </Link>
              <Link to="/terms/cliq-cash-tnc">
                <FileText size={22} />
                <span>Terms & Conditions</span>
                <ChevronRight size={19} />
              </Link>
              <Link to="/my-account/cliq-care">
                <CircleHelp size={22} />
                <span>Frequently Asked Questions</span>
                <ChevronRight size={19} />
              </Link>
            </div>
          </div>
        </section>

        {/* RIGHT PROFILE */}
        <aside className="perks-right">
          <div className="perks-profile-card">
            <div className="perks-avatar">{loading ? "…" : initial}</div>
            <h3>{loading ? "Loading..." : name}</h3>
            <p><strong>0.00</strong> <span>NeuCoins</span></p>
            {profile.email && <small>{profile.email}</small>}
          </div>

          <div className="perks-status-card">
            <div className="perks-status-heading">
              <div className="perks-bronze-symbol"><Star size={24} /></div>
              <strong>You're a BRONZE Member</strong>
              <ChevronRight size={19} />
            </div>

            <div className="perks-status-coins">
              <div className="perks-neucoin-symbol">N</div>
              <div>
                <span>NeuCoins Balance</span>
                <strong>0.00</strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
