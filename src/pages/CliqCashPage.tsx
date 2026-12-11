
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  ShoppingBag,
  Heart,
  UserCog,
  MapPin,
  Gift,
  CreditCard,
  Bell,
  ChevronRight,
  Wallet,
  ShieldCheck,
  Zap,
  RefreshCw,
  BadgeCheck,
  CircleHelp,
  ArrowLeftRight,
} from "lucide-react";
import "../styles/cliq-cash-page.css";
const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

type Profile = {
  full_name: string;
  email: string;
  role: string;
  phone?: string;
};

export default function CliqCashPage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile>({
    full_name: "",
    email: "",
    role: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const response = await fetch(`${BASE}/react/api/profile`, {
          credentials: "include",
          cache: "no-store",
        });

        if (response.status === 401) {
          navigate("/react/login?next=/my-account/cliq-cash", {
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

  const menuItems = [
    { label: "Wishlist", icon: Heart, path: "/wishlist" },
    { label: "Order History", icon: ShoppingBag, path: "/orders" },
    { label: "CLiQ Perks", icon: BadgeCheck, path: "/my-account/cliq-perks/homepage" },
    { label: "Addresses", icon: MapPin, path: "/addresses" },
    { label: "Payment Modes", icon: CreditCard, path: "/my-account/payment-details" },
{ label: "Coupons & Alerts", icon: Bell, path: "/my-account/alerts" },
    { label: "Gift Card", icon: Gift, path: "/gift-cards" },
    {
      label: "CLiQ Cash",
      icon: Wallet,
      path: "/my-account/cliq-cash",
    },
    { label: "Manage Notifications", icon: Bell, path: "/my-account/notifications" },
{ label: "Profile", icon: UserRound, path: "/my-account/update-profile" },
  ];

  const firstName = profile.full_name || "Customer";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <main className="cliq-account-page">
      <div className="cliq-reference-layout">

        {/* LEFT ACCOUNT MENU */}
        <aside className="cliq-reference-sidebar">
          <div className="cliq-reference-menu-heading">Menu</div>

         
<nav className="cliq-reference-menu">
  {menuItems.map((item) => {
    const Icon = item.icon;
    const active = item.path === "/my-account/cliq-cash";

    return (
      <Link
        key={item.label}
        to={item.path}
        className={active ? "active" : ""}
      >
        <Icon size={24} strokeWidth={1.4} />
        <span>{item.label}</span>
      </Link>
    );
  })}
</nav>

        </aside>

        {/* CENTRE CONTENT */}
        <section className="cliq-reference-main">

          {/* WALLET BANNER */}
          <div className="cliq-reference-wallet">
            <div className="cliq-wallet-decoration cliq-decoration-one" />
            <div className="cliq-wallet-decoration cliq-decoration-two" />
            <div className="cliq-wallet-decoration cliq-decoration-three" />

            <div className="cliq-reference-wallet-left">
              <h2>CLiQ Cash Wallet</h2>
              <p>Total Available Balance</p>
              <strong>₹0.00</strong>
            </div>

            <div className="cliq-reference-wallet-divider" />

            <div className="cliq-reference-wallet-right">
              <p>
                A quick and convenient way for faster checkout and refund.
              </p>
              <Link to="/terms/cliq-cash-faq">Know More.</Link>
            </div>
          </div>

          {/* GIFT CARDS */}
          <div className="cliq-reference-card">
            <h2>Gift Cards</h2>

            <div className="cliq-gift-row">
              <div className="cliq-gift-illustration">
                <Gift size={39} strokeWidth={1.2} />
              </div>

              <div className="cliq-gift-description">
                <h3>Add Gift Card Balance</h3>
                <p>Received Gift Card from someone</p>
              </div>

              <Link to="/gift-cards" className="cliq-outline-button">
                Add It Here
              </Link>
            </div>

            <div className="cliq-gift-row">
              <div className="cliq-gift-illustration">
                <ArrowLeftRight size={39} strokeWidth={1.2} />
              </div>

              <div className="cliq-gift-description">
                <h3>Send Gift Card</h3>
                <p>Send Gift Card to someone.</p>
              </div>

              <Link to="/gift-cards" className="cliq-outline-button">
                Buy gift card
              </Link>
            </div>
          </div>

          {/* CLIQ CASH ADVANTAGE */}
          <div className="cliq-reference-card cliq-advantage-card">
            <h2>The CLiQ Cash Advantage</h2>

            <div className="cliq-advantage-grid">
              <div className="cliq-advantage-item">
                <Zap size={29} strokeWidth={1.3} />
                <span>FASTER CHECKOUT</span>
              </div>

              <div className="cliq-advantage-item">
                <RefreshCw size={29} strokeWidth={1.3} />
                <span>FASTER REFUNDS</span>
              </div>

              <div className="cliq-advantage-item">
                <Wallet size={29} strokeWidth={1.3} />
                <span>CONSOLIDATED WALLET</span>
              </div>

              <div className="cliq-advantage-item">
                <ShieldCheck size={29} strokeWidth={1.3} />
                <span>SAFE & SECURE</span>
              </div>
            </div>
          </div>

          {/* PLEASE NOTE */}
          <div className="cliq-reference-note">
            <CircleHelp size={20} />
            <div>
              <h3>Please Note</h3>
              <p>
                Your wallet balance and eligible credits will be shown here.
                Actual wallet transactions require the CLiQ Cash wallet
                service to be connected.
              </p>
            </div>
          </div>
        </section>

        {/* RIGHT PROFILE AND REWARDS */}
        <aside className="cliq-reference-right">

          <div className="cliq-profile-card">
            <div className="cliq-profile-avatar">
              {loading ? "…" : initial}
            </div>

            <h3>{loading ? "Loading..." : firstName}</h3>
            <p className="cliq-profile-coins">0.00 <span>NeuCoins</span></p>

            <p className="cliq-profile-email">{profile.email}</p>

            {profile.phone && (
              <p className="cliq-profile-phone">{profile.phone}</p>
            )}
          </div>

          <div className="cliq-rewards-card">
            <div className="cliq-membership-row">
              <div className="cliq-bronze-icon">
                <BadgeCheck size={25} />
              </div>

              <div>
                <h3>Membership</h3>
                <p>Member benefits</p>
              </div>

              <ChevronRight size={19} />
            </div>

            <div className="cliq-neucoins-row">
              <div className="cliq-neucoin-icon">N</div>
              <div>
                <p>NeuCoins Balance</p>
                <strong>0.00</strong>
              </div>
            </div>
          </div>

          <Link
            to="/my-account/cliq-care"
            className="cliq-reference-support"
          >
            <CircleHelp size={19} />
            Need help? Contact CLiQ Care
            <ChevronRight size={17} />
          </Link>
        </aside>
      </div>
    </main>
  );
}
