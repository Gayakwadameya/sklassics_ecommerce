
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  ShoppingBag,
  Heart,
  MapPin,
  Gift,
  CreditCard,
  Bell,
  ChevronRight,
  Wallet,
  BadgeCheck,
  CircleHelp,
  Ticket,
} from "lucide-react";

import "../styles/cliq-cash-page.css";
import "../styles/alerts-coupons-page.css";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

type Profile = {
  full_name: string;
  email: string;
  role: string;
  phone?: string;
};

export default function AlertsCouponsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"alerts" | "coupons">("alerts");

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
  if (active) {
    setProfile({
      full_name: "Customer",
      email: "",
      role: "",
      phone: "",
    });
  }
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
    { label: "CLiQ Cash", icon: Wallet, path: "/my-account/cliq-cash" },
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
              const active = item.path === "/my-account/alerts";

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
        <section className="cliq-reference-main alerts-main">

          {/* TABS */}
          <div className="alerts-tabs">
            <button
              className={activeTab === "alerts" ? "active" : ""}
              onClick={() => setActiveTab("alerts")}
            >
              Alerts
            </button>

            <button
              className={activeTab === "coupons" ? "active" : ""}
              onClick={() => setActiveTab("coupons")}
            >
              Coupons
            </button>
          </div>

          {/* EMPTY STATE */}
          <div className="alerts-empty-state">
            <div className="alerts-empty-icon">
              {activeTab === "alerts" ? (
                <Bell size={65} strokeWidth={1} />
              ) : (
                <Ticket size={65} strokeWidth={1} />
              )}
              <span>0</span>
            </div>

            <p>
              {activeTab === "alerts"
                ? "You do not have any alerts at the moment"
                : "You do not have any coupons at the moment"}
            </p>
          </div>

        </section>

        {/* RIGHT PROFILE AND REWARDS */}
        <aside className="cliq-reference-right">

          <div className="cliq-profile-card">
            <div className="cliq-profile-avatar">
              {loading ? "…" : initial}
            </div>

            <h3>{loading ? "Loading..." : firstName}</h3>

            <p className="cliq-profile-coins">
              0.00 <span>NeuCoins</span>
            </p>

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
                <h3>You're a BRONZE Member</h3>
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
