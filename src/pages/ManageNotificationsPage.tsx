
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
  MessageSquare,
  UserCog,
  CircleHelp,
} from "lucide-react";
import "../styles/manage-notifications-page.css";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

type Profile = {
  full_name: string;
  email: string;
  phone?: string;
};

export default function ManageNotificationsPage() {
  const [smsEnabled, setSmsEnabled] = useState(true);

  const [profile, setProfile] = useState<Profile>({
    full_name: "Customer",
    email: "",
    phone: "",
  });

  useEffect(() => {
    let active = true;

    fetch(`${BASE}/react/api/profile`, {
      credentials: "include",
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const data = await response.json();
        return data.success ? data.profile : null;
      })
      .then((data) => {
        if (active && data) setProfile(data);
      })
      .catch((error) => {
        console.error("Unable to load profile:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  const menuItems = [
    { label: "Wishlist", icon: Heart, path: "/wishlist" },
    { label: "Order History", icon: ShoppingBag, path: "/orders" },
    { label: "CLiQ Perks", icon: BadgeCheck, path: "/my-account/cliq-perks/homepage" },
    { label: "Addresses", icon: MapPin, path: "/addresses" },
    { label: "Payment Modes", icon: CreditCard, path: "/my-account/payment-details" },
    { label: "Coupons & Alerts", icon: Bell, path: "/my-account/alerts" },
    { label: "Gift Card", icon: Gift, path: "/gift-cards" },
    { label: "CLiQ Cash", icon: Wallet, path: "/my-account/cliq-cash" },
    { label: "Manage Notifications", icon: Bell, path: "/my-account/notifications" },
    { label: "Profile", icon: UserCog, path: "/my-account/update-profile" },
  ];

  const firstName = profile.full_name || "Customer";

  return (
    <main className="notifications-page">
      <div className="notifications-layout">

        {/* LEFT MENU */}
        <aside className="notifications-sidebar">
          <div className="notifications-menu-heading">Menu</div>

          <nav className="notifications-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = item.path === "/my-account/notifications";

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={active ? "active" : ""}
                >
                  <Icon size={25} strokeWidth={1.4} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* CENTRE CONTENT */}
        <section className="notifications-main">
          <div className="notifications-description">
            To ensure you do not miss order related updates, we will send you
            SMS alerts until your package is delivered. You will also receive
            alerts in case of delays/ issues with your order
          </div>

          <div className="notifications-setting">
            <div className="notifications-setting-label">
              <MessageSquare size={23} strokeWidth={1.8} />
              <strong>SMS</strong>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={smsEnabled}
              aria-label="Toggle SMS notifications"
              className={`notifications-toggle ${smsEnabled ? "enabled" : ""}`}
              onClick={() => setSmsEnabled((current) => !current)}
            >
              <span />
            </button>
          </div>
        </section>

        {/* RIGHT PROFILE */}
        <aside className="notifications-right">
          <div className="notifications-profile-card">
            <div className="notifications-avatar">
              {firstName.charAt(0).toLowerCase()}
            </div>

            <h3>{firstName}</h3>
            <p className="notifications-coins">
              0.00 <span>NeuCoins</span>
            </p>

            <p className="notifications-email">{profile.email}</p>
          </div>

          <div className="notifications-rewards-card">
            <div className="notifications-membership">
              <div className="notifications-bronze">
                <BadgeCheck size={24} />
              </div>

              <strong>You're a BRONZE Member</strong>
              <ChevronRight size={20} />
            </div>

            <div className="notifications-balance">
              <div className="notifications-neucoin">N</div>
              <div>
                <p>NeuCoins Balance</p>
                <strong>0.00</strong>
              </div>
            </div>
          </div>

          <Link
            to="/my-account/cliq-care"
            className="notifications-help"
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
