
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart, ShoppingBag, MapPin, CreditCard, Bell, Gift,
  Wallet, BadgeCheck, UserRound, ChevronRight, Package,
  CircleHelp, Tag, Sparkles
} from "lucide-react";
import "../styles/my-account-page.css";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

type Profile = {
  full_name: string;
  email: string;
  phone?: string;
};

export default function MyAccountPage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile>({
    full_name: "",
    email: "",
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
          navigate("/react/login?next=/my-account", {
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
    { label: "CLiQ Perks", icon: Sparkles, path: "/my-account/cliq-perks/homepage" },
    { label: "Addresses", icon: MapPin, path: "/addresses" },
    { label: "Payment Modes", icon: CreditCard, path: "/my-account/payment-details" },
    { label: "Coupons & Alerts", icon: Bell, path: "/my-account/alerts" },
    { label: "Gift Card", icon: Gift, path: "/gift-cards" },
    { label: "CLiQ Cash", icon: Wallet, path: "/my-account/cliq-cash" },
    { label: "Manage Notifications", icon: Bell, path: "/my-account/notifications" },
    { label: "Profile", icon: UserRound, path: "/my-account/update-profile" },
  ];

  return (
    <main className="my-account-page">
      <div className="my-account-layout">

        <aside className="my-account-sidebar">
          <h3>Menu</h3>
          <nav>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.label} to={item.path}>
                  <Icon size={21} strokeWidth={1.5} />
                  <span>{item.label}</span>
                  <ChevronRight size={16} />
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="my-account-main">
          <div className="my-account-welcome">
            <span>MY ACCOUNT</span>
            <h1>Hello, {loading ? "..." : name.split(" ")[0]}!</h1>
            <p>Welcome back. Here's an overview of your account.</p>
          </div>

          <div className="my-account-quick-links">
            <Link to="/orders">
              <ShoppingBag size={27} />
              <strong>My Orders</strong>
              <span>Track and manage orders</span>
              <ChevronRight size={18} />
            </Link>

            <Link to="/wishlist">
              <Heart size={27} />
              <strong>My Wishlist</strong>
              <span>Your saved favourites</span>
              <ChevronRight size={18} />
            </Link>

            <Link to="/addresses">
              <MapPin size={27} />
              <strong>My Addresses</strong>
              <span>Manage delivery addresses</span>
              <ChevronRight size={18} />
            </Link>

            <Link to="/my-account/payment-details">
              <CreditCard size={27} />
              <strong>Payment Modes</strong>
              <span>Manage payment options</span>
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className="my-account-section">
            <div className="my-account-section-heading">
              <h2>Recent Orders</h2>
              <Link to="/orders">View All <ChevronRight size={16} /></Link>
            </div>

            <div className="my-account-empty-orders">
              <Package size={42} strokeWidth={1.3} />
              <h3>Your orders will appear here</h3>
              <p>Once you place an order, you can track its status here.</p>
              <Link to="/categories">START SHOPPING</Link>
            </div>
          </div>

          <div className="my-account-section my-account-help">
            <CircleHelp size={25} />
            <div>
              <h3>Need help with your orders?</h3>
              <p>Visit our customer support section for assistance.</p>
            </div>
            <Link to="/my-account/cliq-care">Get Help <ChevronRight size={17} /></Link>
          </div>
        </section>

        <aside className="my-account-right">
          <div className="my-account-profile-card">
            <div className="my-account-avatar">
              {loading ? "…" : initial}
            </div>
            <h3>{loading ? "Loading..." : name}</h3>
            <p>{profile.email}</p>
            {profile.phone && <p>{profile.phone}</p>}
            <Link to="/my-account/update-profile">
              EDIT PROFILE <ChevronRight size={15} />
            </Link>
          </div>

          <div className="my-account-membership">
            <div className="my-account-member-heading">
              <BadgeCheck size={25} />
              <div>
                <span>YOUR MEMBERSHIP</span>
                <h3>BRONZE MEMBER</h3>
              </div>
              <ChevronRight size={19} />
            </div>

            <div className="my-account-coins">
              <Wallet size={24} />
              <div>
                <span>NeuCoins Balance</span>
                <strong>0.00</strong>
              </div>
            </div>

            <Link to="/my-account/cliq-perks/homepage">
              EXPLORE BENEFITS
            </Link>
          </div>
        </aside>

      </div>
    </main>
  );
}
