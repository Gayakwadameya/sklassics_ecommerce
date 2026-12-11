
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  BadgeCheck,
  MapPin,
  CreditCard,
  Bell,
  Gift,
  Wallet,
  UserCog,
  ChevronRight,
} from "lucide-react";
import "../styles/update-profile-page.css";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

type Profile = {
  full_name: string;
  email: string;
  phone?: string;
};

export default function UpdateProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    full_name: "",
    email: "",
    phone: "",
  });

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");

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
        if (!active || !data) return;

        setProfile(data);

        const parts = (data.full_name || "").trim().split(/\s+/);
        setFirstName(parts[0] || "");
        setLastName(parts.slice(1).join(" "));
        setPhone(data.phone || "");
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

  const handleSave = () => {
    // This page currently edits local form state only.
    // A profile update API is needed to persist changes.
    setProfile((current) => ({
      ...current,
      full_name: `${firstName} ${lastName}`.trim(),
      phone,
    }));

    alert("Profile details updated on this page. Backend saving is not connected yet.");
  };

  const fullName = profile.full_name || "Customer";
  const initial = fullName.charAt(0).toLowerCase();

  return (
    <main className="update-profile-page">
      <div className="update-profile-layout">

        {/* LEFT MENU */}
        <aside className="update-profile-sidebar">
          <div className="update-profile-menu-heading">Menu</div>

          <nav className="update-profile-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = item.path === "/my-account/update-profile";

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

        {/* CENTRE PROFILE FORM */}
        <section className="update-profile-main">
          <div className="update-profile-heading">
            <h1>General Information</h1>
          </div>

          <p className="update-profile-intro">
            Personalize your profile by exploring the Public Profile section
            on our TATA Neu app/website
          </p>

          <div className="update-profile-section">
            <div className="update-profile-section-title">
              <h2>Basic Details</h2>
              <button type="button">Edit</button>
            </div>

            <div className="update-profile-fields">
              <label>
                <span>First Name</span>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </label>

              <label>
                <span>Last Name</span>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </label>

              <label>
                <span>Date of Birth</span>
                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="update-profile-section">
            <div className="update-profile-section-title">
              <h2>Contact Details</h2>
              <button type="button">Edit</button>
            </div>

            <div className="update-profile-fields">
              <label>
                <span>Mobile Number</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>

              <label>
                <span>E-mail</span>
                <input value={profile.email} readOnly />
              </label>
            </div>
          </div>

          <div className="update-profile-section">
            <div className="update-profile-section-title">
              <h2>Personal Details</h2>
              <button type="button">Add</button>
            </div>

            <div className="update-profile-fields">
              <label>
                <span>Gender</span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </label>
            </div>
          </div>

          <button
            type="button"
            className="update-profile-save"
            onClick={handleSave}
          >
            Save Profile Changes
          </button>

          <div className="update-profile-delete">
            <span>Delete TATA CLiQ Account</span>
            <ChevronRight size={21} />
          </div>
        </section>

        {/* RIGHT PROFILE AND REWARDS */}
        <aside className="update-profile-right">
          <div className="update-profile-user-card">
            <div className="update-profile-avatar">{initial}</div>
            <h3>{fullName}</h3>
            <p>0.00 <span>NeuCoins</span></p>
            <small>{profile.email}</small>
          </div>

          <div className="update-profile-rewards">
            <Link
  to="/my-account/cliq-perks/homepage"
  className="update-profile-membership"
>
  <div className="update-profile-bronze">
    <BadgeCheck size={24} />
  </div>

  <strong>You're a BRONZE Member</strong>

  <ChevronRight size={20} />
</Link>

            <div className="update-profile-balance">
              <div className="update-profile-neucoin">N</div>
              <div>
                <p>NeuCoins Balance</p>
                <strong>0.00</strong>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </main>
  );
}
