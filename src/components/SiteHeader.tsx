
// import { guestCartCount } from "../lib/guestCart";
// import { useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { JWT_AUTH_CHANGED_EVENT, notifyJwtAuthChanged } from "../lib/jwtAuth";
// import { loadAdminOrders } from "../services/adminOrdersApi";
// import "../styles/site-header-ecommerce.css";
// import { ShopCategoryMenu } from "./ShopCategoryMenu";
// import { FiShoppingCart } from "react-icons/fi";

// const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

// type CurrentUser = {
//   id: string;
//   full_name?: string;
//   email: string;
//   role: string;
// };

// type Session = {
//   authenticated?: boolean;
//   user?: CurrentUser | null;
//   csrf_token?: string;
// };

// /**
//  * The original ecommerce stylesheet can impose a centered max-width on
//  * .ec-site-inner (the reason the outer margins remained unchanged).
//  * Keep the override here so replacing this single component is sufficient.
//  */
// const HEADER_EDGE_SPACING_CSS = `
//   .ec-site-header {
//     width: 100% !important;
//     max-width: none !important;
//     box-sizing: border-box !important;
//   }
//   .ec-site-header > .ec-site-inner {
//     width: 100% !important;
//     max-width: none !important;
//     min-width: 0 !important;
//     margin-left: 0 !important;
//     margin-right: 0 !important;
//     padding-left: clamp(16px, 2.3vw, 44px) !important;
//     padding-right: clamp(16px, 2.3vw, 44px) !important;
//     box-sizing: border-box !important;
//   }
//   /* Keep the actual casing from JSX: Rudraamshika (capital R). */
//   .ec-site-header .ec-site-brand {
//     text-transform: none !important;
//   }
//   .ec-site-header .ec-site-brand::first-letter {
//     text-transform: uppercase !important;
//   }
//   /* React Icons cart: maintain horizontal alignment on all screen sizes. */
//   .ec-site-header .ec-site-cart-link {
//     display: inline-flex;
//     align-items: center;
//     gap: 6px;
//     white-space: nowrap;
//   }
//   .ec-site-header .ec-site-cart-icon {
//     display: block;
//     width: 18px;
//     height: 18px;
//     flex-shrink: 0;
//   }
//   @media (min-width: 992px) {
//     .ec-site-header > .ec-site-inner {
//       display: flex !important;
//       align-items: center !important;
//       justify-content: space-between !important;
//       gap: 28px;
//     }
//     .ec-site-header .ec-site-nav {
//       margin-left: auto;
//       margin-right: 0 !important;
//     }
//   }
//   @media (max-width: 767px) {
//     .ec-site-header > .ec-site-inner {
//       padding-left: 16px !important;
//       padding-right: 16px !important;
//     }
//   }
// `;

// export function SiteHeader() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [user, setUser] = useState<CurrentUser | null>(null);
//   const [csrf, setCsrf] = useState("");
//   const [count, setCount] = useState(guestCartCount());
//   const [newOrders, setNewOrders] = useState(0);
//   const [supportCounts, setSupportCounts] = useState({ complaints: 0, enquiries: 0 });
//   const [mobile, setMobile] = useState(false);
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     let live = true;
//     async function refresh() {
//       try {
//         const r = await fetch(`${BASE}/react/api/auth/session`, {
//           credentials: "include",
//           cache: "no-store",
//         });
//         const s = (await r.json()) as Session;
//         if (!live) return;
//         setUser(s.authenticated ? s.user || null : null);
//         setCsrf(s.csrf_token || "");

//         if (s.user?.role === "user") {
//           const q = await fetch(`${BASE}/react/api/commerce/cart/count`, {
//             credentials: "include",
//             cache: "no-store",
//           });
//           const x = await q.json();
//           if (live) setCount(Number(x.count || 0) + guestCartCount());
//         } else if (live) {
//           setCount(guestCartCount());
//         }

//         if (s.user?.role === "admin") {
//           const o = await loadAdminOrders();
//           if (live) setNewOrders(o.summary.new_count);
//           try {
//             const r = await fetch(`${BASE}/react/api/admin/support/summary`, {
//               credentials: "include",
//               cache: "no-store",
//             });
//             const x = await r.json();
//             if (live && x.success)
//               setSupportCounts({
//                 complaints: Number(x.open_complaints || 0),
//                 enquiries: Number(x.new_enquiries || 0),
//               });
//           } catch {
//             /* Keep navigation usable during a support-service outage. */
//           }
//         }
//       } catch {
//         if (live) setCount(guestCartCount());
//       }
//     }

//     void refresh();
//     const timer = window.setInterval(() => void refresh(), 30000);
//     window.addEventListener(JWT_AUTH_CHANGED_EVENT, refresh);
//     window.addEventListener("cart-updated", refresh);
//     return () => {
//       live = false;
//       window.clearInterval(timer);
//       window.removeEventListener(JWT_AUTH_CHANGED_EVENT, refresh);
//       window.removeEventListener("cart-updated", refresh);
//     };
//   }, [location.pathname]);

//   const logout = async () => {
//     setBusy(true);
//     try {
//       const r = await fetch(`${BASE}/react/api/auth/logout`, {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
//         body: JSON.stringify({ csrf_token: csrf }),
//       });
//       if (!r.ok) throw new Error("Logout failed");
//       setUser(null);
//       notifyJwtAuthChanged();
//       navigate("/");
//     } catch {
//       window.location.href = "/react/login";
//     } finally {
//       setBusy(false);
//       setMobile(false);
//     }
//   };
//   const close = () => setMobile(false);
//   const isAdmin = user?.role === "admin";

//   return (
//     <>
//       <style>{HEADER_EDGE_SPACING_CSS}</style>
//       <header className="ec-site-header">
//         <div className="ec-site-inner">
//         <Link
//           to={isAdmin ? "/admin" : "/"}
//           onClick={close}
//           className="ec-site-brand"
//         >
//           Rudraamshika
//           <span>{isAdmin ? "ADMIN PORTAL" : "ROYAL COLLECTIONS"}</span>
//         </Link>
//         <button
//           className="ec-site-toggle"
//           type="button"
//           aria-expanded={mobile}
//           aria-label="Toggle menu"
//           onClick={() => setMobile(!mobile)}
//         >
//           {mobile ? "✕" : "☰"}
//         </button>
//         <nav aria-label="Main menu" className={`ec-site-nav ${mobile ? "is-open" : ""}`}>
//           {isAdmin ? (
//             <>
//               <Link to="/admin" onClick={close}>Dashboard</Link>
//               <Link to="/admin/orders" onClick={close}>
//                 Orders {newOrders > 0 && <b className="ec-site-badge alert">{newOrders}</b>}
//               </Link>
//               <Link to="/admin/catalog" onClick={close}>Products</Link>
//               <Link to="/admin/customers" onClick={close}>Customers</Link>
//               <Link to="/admin/complaints" onClick={close}>
//                 Complaints {supportCounts.complaints > 0 && <b className="ec-site-badge alert">{supportCounts.complaints}</b>}
//               </Link>
//               <Link to="/admin/enquiries" onClick={close}>
//                 Enquiries {supportCounts.enquiries > 0 && <b className="ec-site-badge alert">{supportCounts.enquiries}</b>}
//               </Link>
//               <Link to="/admin/offers" onClick={close}>Offers & Coupons</Link>
//               <Link to="/admin/delivery-pricing" onClick={close}>Delivery Charges</Link>
//               <Link to="/admin/service-areas" onClick={close}>Service Areas</Link>
//               <Link to="/admin/payment-transactions" onClick={close}>Payments</Link>
//             </>
//           ) : (
//             <>
//               <Link to="/" onClick={close}>Home</Link>
//               <ShopCategoryMenu close={close} />
//               {user?.role === "user" && <Link to="/orders" onClick={close}>My Orders</Link>}
//               <Link to="/store/cart" onClick={close} className="ec-site-cart-link">
//                 <FiShoppingCart className="ec-site-cart-icon" aria-hidden="true" />
//                 <span>Cart</span>
//                 {count > 0 && <b className="ec-site-badge">{count}</b>}
//               </Link>
//               <Link to="/about-us" onClick={close}>About Us</Link>
//               <Link to="/contact-us" onClick={close}>Contact</Link>
//             </>
//           )}
//           {user ? (
//             <>
//               <Link
//                 to={isAdmin ? "/admin/profile" : "/profile"}
//                 onClick={close}
//                 className="ec-site-user"
//                 aria-label="My Profile"
//               >
//                 My Profile
//               </Link>
//               <button type="button" disabled={busy} onClick={() => void logout()}>
//                 {busy ? "Signing out…" : "Logout"}
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/react/login" onClick={close}>Login</Link>
//               <Link className="ec-site-signup" to="/store/register" onClick={close}>Create Account</Link>
//             </>
//           )}
//         </nav>
//         </div>
//       </header>
//     </>
//   );
// }

import { guestCartCount } from "../lib/guestCart";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { JWT_AUTH_CHANGED_EVENT, notifyJwtAuthChanged } from "../lib/jwtAuth";
import { loadAdminOrders } from "../services/adminOrdersApi";
import "../styles/site-header-ecommerce.css";
import "../styles/site-header-tatacliq.css";
import { ShopCategoryMenu } from "./ShopCategoryMenu";
import tataCliqLogo from "../assets/tata-cliq-fashion-logo.webp";
import {
  FiBell,
  FiChevronDown,
  FiHeart,
  FiMic,
  FiSearch,
  FiShoppingBag,
} from "react-icons/fi";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

type CurrentUser = {
  id: string;
  full_name?: string;
  email: string;
  role: string;
};

type Session = {
  authenticated?: boolean;
  user?: CurrentUser | null;
  csrf_token?: string;
};

export function SiteHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [csrf, setCsrf] = useState("");
  const [count, setCount] = useState(guestCartCount());
  const [newOrders, setNewOrders] = useState(0);
  const [supportCounts, setSupportCounts] = useState({ complaints: 0, enquiries: 0 });
  const [mobile, setMobile] = useState(false);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");

const [wishlistCount, setWishlistCount] = useState(() => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("rudraamshika-wishlist") || "[]"
    );
    return Array.isArray(saved) ? saved.length : 0;
  } catch {
    return 0;
  }
});
useEffect(() => {
  const refreshWishlist = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("rudraamshika-wishlist") || "[]"
      );

      setWishlistCount(
        Array.isArray(saved) ? saved.length : 0
      );
    } catch {
      setWishlistCount(0);
    }
  };

  refreshWishlist();

  window.addEventListener("wishlist-updated", refreshWishlist);
  window.addEventListener("storage", refreshWishlist);

  return () => {
    window.removeEventListener("wishlist-updated", refreshWishlist);
    window.removeEventListener("storage", refreshWishlist);
  };
}, []);
  useEffect(() => {
    let live = true;
    async function refresh() {
      try {
        const r = await fetch(`${BASE}/react/api/auth/session`, {
          credentials: "include",
          cache: "no-store",
        });
        const s = (await r.json()) as Session;
        if (!live) return;
        setUser(s.authenticated ? s.user || null : null);
        setCsrf(s.csrf_token || "");

        if (s.user?.role === "user") {
          const q = await fetch(`${BASE}/react/api/commerce/cart/count`, {
            credentials: "include",
            cache: "no-store",
          });
          const x = await q.json();
          if (live) setCount(Number(x.count || 0) + guestCartCount());
        } else if (live) {
          setCount(guestCartCount());
        }

        if (s.user?.role === "admin") {
          const o = await loadAdminOrders();
          if (live) setNewOrders(o.summary.new_count);
          try {
            const r = await fetch(`${BASE}/react/api/admin/support/summary`, {
              credentials: "include",
              cache: "no-store",
            });
            const x = await r.json();
            if (live && x.success)
              setSupportCounts({
                complaints: Number(x.open_complaints || 0),
                enquiries: Number(x.new_enquiries || 0),
              });
          } catch {
            /* Keep navigation usable during a support-service outage. */
          }
        }
      } catch {
        if (live) setCount(guestCartCount());
      }
    }

    void refresh();
    const timer = window.setInterval(() => void refresh(), 30000);
    window.addEventListener(JWT_AUTH_CHANGED_EVENT, refresh);
    window.addEventListener("cart-updated", refresh);
    return () => {
      live = false;
      window.clearInterval(timer);
      window.removeEventListener(JWT_AUTH_CHANGED_EVENT, refresh);
      window.removeEventListener("cart-updated", refresh);
    };
  }, [location.pathname]);

  const logout = async () => {
    setBusy(true);
    try {
      const r = await fetch(`${BASE}/react/api/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
        body: JSON.stringify({ csrf_token: csrf }),
      });
      if (!r.ok) throw new Error("Logout failed");
      setUser(null);
      notifyJwtAuthChanged();
      navigate("/");
    } catch {
      window.location.href = "/react/login";
    } finally {
      setBusy(false);
      setMobile(false);
    }
  };

  const close = () => setMobile(false);
  const isAdmin = user?.role === "admin";

  // Uses the existing category listing route; no API or backend changes.
  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = search.trim();
    navigate(`/categories${value ? `?q=${encodeURIComponent(value)}` : ""}`);
    close();
  };

  
return (
  <header className="ra-header">

    {/* TOP BLACK BAR */}
   {/* TOP UTILITY BAR */}
<div className="ra-utility-bar">

  <div className="ra-utility-left">
    Tata CLiQ Luxury
  </div>

  <nav className="ra-utility-links">

    <span>CLiQ Cash</span>

    <span>Gift Card</span>

    <Link to="/contact-us">
      CLiQ Care
    </Link>

    {user?.role === "user" && (
      <Link to="/orders">
        Track Orders
      </Link>
    )}

    {user ? (
      <>
        <Link to={isAdmin ? "/admin/profile" : "/profile"}>
          My Account
        </Link>

        <button
          type="button"
          disabled={busy}
          onClick={() => void logout()}
        >
          {busy ? "Signing out..." : "Logout"}
        </button>
      </>
    ) : (
      <Link to="/react/login">
        Sign In / Sign Up
      </Link>
    )}

  </nav>
</div>

    {/* MAIN NAVIGATION */}
    <div className="ra-main-bar">

      
{/* TATA CLIQ FASHION LOGO */}
<Link
  to={isAdmin ? "/admin" : "/"}
  onClick={close}
  className="ra-brand"
  aria-label="Tata CLiQ Fashion home"
>
  <img
    src={tataCliqLogo}
    alt="Tata CLiQ Fashion"
    className="ra-brand-logo"
  />
</Link>


      {/* MOBILE MENU */}
      <button
        className="ra-mobile-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={mobile}
        onClick={() => setMobile(!mobile)}
      >
        <span />
        <span />
        <span />
      </button>

      {isAdmin ? (

        /* ADMIN NAVIGATION */
        <nav className="ra-admin-nav">

          <Link to="/admin">Dashboard</Link>

          <Link to="/admin/orders">
            Orders
            {newOrders > 0 && (
              <b className="ra-badge">{newOrders}</b>
            )}
          </Link>

          <Link to="/admin/catalog">Products</Link>
          <Link to="/admin/customers">Customers</Link>

          <Link to="/admin/complaints">
            Complaints
            {supportCounts.complaints > 0 && (
              <b className="ra-badge">
                {supportCounts.complaints}
              </b>
            )}
          </Link>

          <Link to="/admin/enquiries">
            Enquiries
            {supportCounts.enquiries > 0 && (
              <b className="ra-badge">
                {supportCounts.enquiries}
              </b>
            )}
          </Link>

          <Link to="/admin/offers">Offers & Coupons</Link>
          <Link to="/admin/delivery-pricing">Delivery Charges</Link>
          <Link to="/admin/service-areas">Service Areas</Link>
          <Link to="/admin/payment-transactions">Payments</Link>

        </nav>

      ) : (

        /* CUSTOMER NAVIGATION */
        <nav className={`ra-shop-nav ${mobile ? "is-open" : ""}`}>

          {/* CATEGORIES */}
          <div className="ra-category-control">
            <ShopCategoryMenu close={close} />
            <FiChevronDown />
          </div>

          {/* BRANDS */}
          {/* <Link
            to="/categories"
            className="ra-brands-link"
            onClick={close}
          >
            Brands
            <FiChevronDown />
          </Link> */}

          {/* SEARCH */}
          <form
            className="ra-search"
            onSubmit={submitSearch}
          >
            <FiSearch className="ra-search-icon" />

            <input
              type="search"
              placeholder="Search for Products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              type="button"
              className="ra-mic-button"
              aria-label="Voice search"
            >
              <FiMic />
            </button>
          </form>

          {/* RIGHT ICONS */}
          <div className="ra-action-icons">

            <Link
              to="/contact-us"
              aria-label="Customer support"
            >
              <FiBell />
            </Link>

            {/* <span
              className="ra-icon-static"
              title="Wishlist"
            >
              <FiHeart />
            </span> */}
<Link
  to="/wishlist"
  className="ra-wishlist-link"
  onClick={close}
  title="Wishlist"
  aria-label={`Wishlist, ${wishlistCount} products`}
>
  <FiHeart />

  {wishlistCount > 0 && (
    <b className="ra-badge">{wishlistCount}</b>
  )}
</Link>
            <Link
              to="/store/cart"
              className="ra-bag-link"
              aria-label={`Shopping bag, ${count} items`}
            >
              <FiShoppingBag />

              {count > 0 && (
                <b className="ra-badge">{count}</b>
              )}
            </Link>

          </div>

          {/* MOBILE ACCOUNT */}
          <div className="ra-mobile-account">

            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={close}
                >
                  My Profile
                </Link>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void logout()}
                >
                  {busy ? "Signing out..." : "Logout"}
                </button>
              </>
            ) : (
              <Link
                to="/store/register"
                onClick={close}
              >
                Create Account
              </Link>
            )}

          </div>

        </nav>
      )}

    </div>

  </header>
);
}
