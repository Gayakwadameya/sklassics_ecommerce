
// // import { guestCartCount } from "../lib/guestCart";
// // import { useEffect, useState } from "react";
// // import { Link, useLocation, useNavigate } from "react-router-dom";
// // import { JWT_AUTH_CHANGED_EVENT, notifyJwtAuthChanged } from "../lib/jwtAuth";
// // import { loadAdminOrders } from "../services/adminOrdersApi";
// // import "../styles/site-header-ecommerce.css";
// // import { ShopCategoryMenu } from "./ShopCategoryMenu";
// // import { FiShoppingCart } from "react-icons/fi";

// // const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

// // type CurrentUser = {
// //   id: string;
// //   full_name?: string;
// //   email: string;
// //   role: string;
// // };

// // type Session = {
// //   authenticated?: boolean;
// //   user?: CurrentUser | null;
// //   csrf_token?: string;
// // };

// // /**
// //  * The original ecommerce stylesheet can impose a centered max-width on
// //  * .ec-site-inner (the reason the outer margins remained unchanged).
// //  * Keep the override here so replacing this single component is sufficient.
// //  */
// // const HEADER_EDGE_SPACING_CSS = `
// //   .ec-site-header {
// //     width: 100% !important;
// //     max-width: none !important;
// //     box-sizing: border-box !important;
// //   }
// //   .ec-site-header > .ec-site-inner {
// //     width: 100% !important;
// //     max-width: none !important;
// //     min-width: 0 !important;
// //     margin-left: 0 !important;
// //     margin-right: 0 !important;
// //     padding-left: clamp(16px, 2.3vw, 44px) !important;
// //     padding-right: clamp(16px, 2.3vw, 44px) !important;
// //     box-sizing: border-box !important;
// //   }
// //   /* Keep the actual casing from JSX: Rudraamshika (capital R). */
// //   .ec-site-header .ec-site-brand {
// //     text-transform: none !important;
// //   }
// //   .ec-site-header .ec-site-brand::first-letter {
// //     text-transform: uppercase !important;
// //   }
// //   /* React Icons cart: maintain horizontal alignment on all screen sizes. */
// //   .ec-site-header .ec-site-cart-link {
// //     display: inline-flex;
// //     align-items: center;
// //     gap: 6px;
// //     white-space: nowrap;
// //   }
// //   .ec-site-header .ec-site-cart-icon {
// //     display: block;
// //     width: 18px;
// //     height: 18px;
// //     flex-shrink: 0;
// //   }
// //   @media (min-width: 992px) {
// //     .ec-site-header > .ec-site-inner {
// //       display: flex !important;
// //       align-items: center !important;
// //       justify-content: space-between !important;
// //       gap: 28px;
// //     }
// //     .ec-site-header .ec-site-nav {
// //       margin-left: auto;
// //       margin-right: 0 !important;
// //     }
// //   }
// //   @media (max-width: 767px) {
// //     .ec-site-header > .ec-site-inner {
// //       padding-left: 16px !important;
// //       padding-right: 16px !important;
// //     }
// //   }
// // `;

// // export function SiteHeader() {
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const [user, setUser] = useState<CurrentUser | null>(null);
// //   const [csrf, setCsrf] = useState("");
// //   const [count, setCount] = useState(guestCartCount());
// //   const [newOrders, setNewOrders] = useState(0);
// //   const [supportCounts, setSupportCounts] = useState({ complaints: 0, enquiries: 0 });
// //   const [mobile, setMobile] = useState(false);
// //   const [busy, setBusy] = useState(false);

// //   useEffect(() => {
// //     let live = true;
// //     async function refresh() {
// //       try {
// //         const r = await fetch(`${BASE}/react/api/auth/session`, {
// //           credentials: "include",
// //           cache: "no-store",
// //         });
// //         const s = (await r.json()) as Session;
// //         if (!live) return;
// //         setUser(s.authenticated ? s.user || null : null);
// //         setCsrf(s.csrf_token || "");

// //         if (s.user?.role === "user") {
// //           const q = await fetch(`${BASE}/react/api/commerce/cart/count`, {
// //             credentials: "include",
// //             cache: "no-store",
// //           });
// //           const x = await q.json();
// //           if (live) setCount(Number(x.count || 0) + guestCartCount());
// //         } else if (live) {
// //           setCount(guestCartCount());
// //         }

// //         if (s.user?.role === "admin") {
// //           const o = await loadAdminOrders();
// //           if (live) setNewOrders(o.summary.new_count);
// //           try {
// //             const r = await fetch(`${BASE}/react/api/admin/support/summary`, {
// //               credentials: "include",
// //               cache: "no-store",
// //             });
// //             const x = await r.json();
// //             if (live && x.success)
// //               setSupportCounts({
// //                 complaints: Number(x.open_complaints || 0),
// //                 enquiries: Number(x.new_enquiries || 0),
// //               });
// //           } catch {
// //             /* Keep navigation usable during a support-service outage. */
// //           }
// //         }
// //       } catch {
// //         if (live) setCount(guestCartCount());
// //       }
// //     }

// //     void refresh();
// //     const timer = window.setInterval(() => void refresh(), 30000);
// //     window.addEventListener(JWT_AUTH_CHANGED_EVENT, refresh);
// //     window.addEventListener("cart-updated", refresh);
// //     return () => {
// //       live = false;
// //       window.clearInterval(timer);
// //       window.removeEventListener(JWT_AUTH_CHANGED_EVENT, refresh);
// //       window.removeEventListener("cart-updated", refresh);
// //     };
// //   }, [location.pathname]);

// //   const logout = async () => {
// //     setBusy(true);
// //     try {
// //       const r = await fetch(`${BASE}/react/api/auth/logout`, {
// //         method: "POST",
// //         credentials: "include",
// //         headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
// //         body: JSON.stringify({ csrf_token: csrf }),
// //       });
// //       if (!r.ok) throw new Error("Logout failed");
// //       setUser(null);
// //       notifyJwtAuthChanged();
// //       navigate("/");
// //     } catch {
// //       window.location.href = "/react/login";
// //     } finally {
// //       setBusy(false);
// //       setMobile(false);
// //     }
// //   };
// //   const close = () => setMobile(false);
// //   const isAdmin = user?.role === "admin";

// //   return (
// //     <>
// //       <style>{HEADER_EDGE_SPACING_CSS}</style>
// //       <header className="ec-site-header">
// //         <div className="ec-site-inner">
// //         <Link
// //           to={isAdmin ? "/admin" : "/"}
// //           onClick={close}
// //           className="ec-site-brand"
// //         >
// //           Rudraamshika
// //           <span>{isAdmin ? "ADMIN PORTAL" : "ROYAL COLLECTIONS"}</span>
// //         </Link>
// //         <button
// //           className="ec-site-toggle"
// //           type="button"
// //           aria-expanded={mobile}
// //           aria-label="Toggle menu"
// //           onClick={() => setMobile(!mobile)}
// //         >
// //           {mobile ? "✕" : "☰"}
// //         </button>
// //         <nav aria-label="Main menu" className={`ec-site-nav ${mobile ? "is-open" : ""}`}>
// //           {isAdmin ? (
// //             <>
// //               <Link to="/admin" onClick={close}>Dashboard</Link>
// //               <Link to="/admin/orders" onClick={close}>
// //                 Orders {newOrders > 0 && <b className="ec-site-badge alert">{newOrders}</b>}
// //               </Link>
// //               <Link to="/admin/catalog" onClick={close}>Products</Link>
// //               <Link to="/admin/customers" onClick={close}>Customers</Link>
// //               <Link to="/admin/complaints" onClick={close}>
// //                 Complaints {supportCounts.complaints > 0 && <b className="ec-site-badge alert">{supportCounts.complaints}</b>}
// //               </Link>
// //               <Link to="/admin/enquiries" onClick={close}>
// //                 Enquiries {supportCounts.enquiries > 0 && <b className="ec-site-badge alert">{supportCounts.enquiries}</b>}
// //               </Link>
// //               <Link to="/admin/offers" onClick={close}>Offers & Coupons</Link>
// //               <Link to="/admin/delivery-pricing" onClick={close}>Delivery Charges</Link>
// //               <Link to="/admin/service-areas" onClick={close}>Service Areas</Link>
// //               <Link to="/admin/payment-transactions" onClick={close}>Payments</Link>
// //             </>
// //           ) : (
// //             <>
// //               <Link to="/" onClick={close}>Home</Link>
// //               <ShopCategoryMenu close={close} />
// //               {user?.role === "user" && <Link to="/orders" onClick={close}>My Orders</Link>}
// //               <Link to="/store/cart" onClick={close} className="ec-site-cart-link">
// //                 <FiShoppingCart className="ec-site-cart-icon" aria-hidden="true" />
// //                 <span>Cart</span>
// //                 {count > 0 && <b className="ec-site-badge">{count}</b>}
// //               </Link>
// //               <Link to="/about-us" onClick={close}>About Us</Link>
// //               <Link to="/contact-us" onClick={close}>Contact</Link>
// //             </>
// //           )}
// //           {user ? (
// //             <>
// //               <Link
// //                 to={isAdmin ? "/admin/profile" : "/profile"}
// //                 onClick={close}
// //                 className="ec-site-user"
// //                 aria-label="My Profile"
// //               >
// //                 My Profile
// //               </Link>
// //               <button type="button" disabled={busy} onClick={() => void logout()}>
// //                 {busy ? "Signing out…" : "Logout"}
// //               </button>
// //             </>
// //           ) : (
// //             <>
// //               <Link to="/react/login" onClick={close}>Login</Link>
// //               <Link className="ec-site-signup" to="/store/register" onClick={close}>Create Account</Link>
// //             </>
// //           )}
// //         </nav>
// //         </div>
// //       </header>
// //     </>
// //   );
// // }

// import { guestCartCount } from "../lib/guestCart";
// import { useEffect, useState, type FormEvent } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { JWT_AUTH_CHANGED_EVENT, notifyJwtAuthChanged } from "../lib/jwtAuth";
// import { loadAdminOrders } from "../services/adminOrdersApi";
// import "../styles/site-header-ecommerce.css";
// import "../styles/site-header-tatacliq.css";
// import { ShopCategoryMenu } from "./ShopCategoryMenu";
// import tataCliqLogo from "../assets/tata-cliq-fashion-logo.webp";
// import {
//   FiBell,
//   FiChevronDown,
//   FiHeart,
//   FiMic,
//   FiSearch,
//   FiShoppingBag,
// } from "react-icons/fi";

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
//   const [search, setSearch] = useState("");
// const [showCustomerLogin, setShowCustomerLogin] = useState(false);
// const [customerLoginMethod, setCustomerLoginMethod] =
//   useState<"mobile" | "email">("mobile");

// const [customerLoginValue, setCustomerLoginValue] = useState("");
// const [wishlistCount, setWishlistCount] = useState(() => {
//   try {
//     const saved = JSON.parse(
//       localStorage.getItem("rudraamshika-wishlist") || "[]"
//     );
//     return Array.isArray(saved) ? saved.length : 0;
//   } catch {
//     return 0;
//   }
// });
// useEffect(() => {
//   const refreshWishlist = () => {
//     try {
//       const saved = JSON.parse(
//         localStorage.getItem("rudraamshika-wishlist") || "[]"
//       );

//       setWishlistCount(
//         Array.isArray(saved) ? saved.length : 0
//       );
//     } catch {
//       setWishlistCount(0);
//     }
//   };

//   refreshWishlist();

//   window.addEventListener("wishlist-updated", refreshWishlist);
//   window.addEventListener("storage", refreshWishlist);

//   return () => {
//     window.removeEventListener("wishlist-updated", refreshWishlist);
//     window.removeEventListener("storage", refreshWishlist);
//   };
// }, []);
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

//   // Uses the existing category listing route; no API or backend changes.
//   const submitSearch = (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const value = search.trim();
//     navigate(`/categories${value ? `?q=${encodeURIComponent(value)}` : ""}`);
//     close();
//   };

  
// return (
//   <>
//     <header className="ra-header">

//     {/* TOP BLACK BAR */}
//    {/* TOP UTILITY BAR */}
// <div className="ra-utility-bar">

//   <div className="ra-utility-left">
//     Tata CLiQ Luxury
//   </div>

//   <nav className="ra-utility-links">

//     <span>CLiQ Cash</span>

//     <span>Gift Card</span>

//     <Link to="/contact-us">
//       CLiQ Care
//     </Link>

//     {user?.role === "user" && (
//       <Link to="/orders">
//         Track Orders
//       </Link>
//     )}

//     {user ? (
//       <>
//         <Link to={isAdmin ? "/admin/profile" : "/profile"}>
//           My Account
//         </Link>

//         <button
//           type="button"
//           disabled={busy}
//           onClick={() => void logout()}
//         >
//           {busy ? "Signing out..." : "Logout"}
//         </button>
//       </>
//     ) : (
//       <Link to="/store/login">
//         Sign In / Sign Up
//       </Link>
//     )}
//   </nav>
// </div>

//     {/* MAIN NAVIGATION */}
//     <div className="ra-main-bar">

      
// {/* TATA CLIQ FASHION LOGO */}
// <Link
//   to={isAdmin ? "/admin" : "/"}
//   onClick={close}
//   className="ra-brand"
//   aria-label="Tata CLiQ Fashion home"
// >
//   <img
//     src={tataCliqLogo}
//     alt="Tata CLiQ Fashion"
//     className="ra-brand-logo"
//   />
// </Link>


//       {/* MOBILE MENU */}
//       <button
//         className="ra-mobile-toggle"
//         type="button"
//         aria-label="Toggle navigation"
//         aria-expanded={mobile}
//         onClick={() => setMobile(!mobile)}
//       >
//         <span />
//         <span />
//         <span />
//       </button>

//       {isAdmin ? (

//         /* ADMIN NAVIGATION */
//         <nav className="ra-admin-nav">

//           <Link to="/admin">Dashboard</Link>

//           <Link to="/admin/orders">
//             Orders
//             {newOrders > 0 && (
//               <b className="ra-badge">{newOrders}</b>
//             )}
//           </Link>

//           <Link to="/admin/catalog">Products</Link>
//           <Link to="/admin/customers">Customers</Link>

//           <Link to="/admin/complaints">
//             Complaints
//             {supportCounts.complaints > 0 && (
//               <b className="ra-badge">
//                 {supportCounts.complaints}
//               </b>
//             )}
//           </Link>

//           <Link to="/admin/enquiries">
//             Enquiries
//             {supportCounts.enquiries > 0 && (
//               <b className="ra-badge">
//                 {supportCounts.enquiries}
//               </b>
//             )}
//           </Link>

//           <Link to="/admin/offers">Offers & Coupons</Link>
//           <Link to="/admin/delivery-pricing">Delivery Charges</Link>
//           <Link to="/admin/service-areas">Service Areas</Link>
//           <Link to="/admin/payment-transactions">Payments</Link>

//         </nav>

//       ) : (

//         /* CUSTOMER NAVIGATION */
//         <nav className={`ra-shop-nav ${mobile ? "is-open" : ""}`}>

//           {/* CATEGORIES */}
//           <div className="ra-category-control">
//             <ShopCategoryMenu close={close} />
//             <FiChevronDown />
//           </div>

//           {/* BRANDS */}
//           {/* <Link
//             to="/categories"
//             className="ra-brands-link"
//             onClick={close}
//           >
//             Brands
//             <FiChevronDown />
//           </Link> */}

//           {/* SEARCH */}
//           <form
//             className="ra-search"
//             onSubmit={submitSearch}
//           >
//             <FiSearch className="ra-search-icon" />

//             <input
//               type="search"
//               placeholder="Search for Products"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />

//             <button
//               type="button"
//               className="ra-mic-button"
//               aria-label="Voice search"
//             >
//               <FiMic />
//             </button>
//           </form>

//           {/* RIGHT ICONS */}
//           <div className="ra-action-icons">

//             {/* <Link
//               to="/contact-us"
//               aria-label="Customer support"
//             >
//               <FiBell />
//             </Link> */}

//             <button
//   type="button"
//   className="ra-notification-button"
//   aria-label="Notifications"
//   onClick={() => setShowCustomerLogin(true)}
// >
//   <FiBell />
// </button>

//             {/* <span
//               className="ra-icon-static"
//               title="Wishlist"
//             >
//               <FiHeart />
//             </span> */}
// <Link
//   to="/wishlist"
//   className="ra-wishlist-link"
//   onClick={close}
//   title="Wishlist"
//   aria-label={`Wishlist, ${wishlistCount} products`}
// >
//   <FiHeart />

//   {wishlistCount > 0 && (
//     <b className="ra-badge">{wishlistCount}</b>
//   )}
// </Link>
//             <Link
//               to="/store/cart"
//               className="ra-bag-link"
//               aria-label={`Shopping bag, ${count} items`}
//             >
//               <FiShoppingBag />

//               {count > 0 && (
//                 <b className="ra-badge">{count}</b>
//               )}
//             </Link>

//           </div>

//           {/* MOBILE ACCOUNT */}
//           <div className="ra-mobile-account">

//             {user ? (
//               <>
//                 <Link
//                   to="/profile"
//                   onClick={close}
//                 >
//                   My Profile
//                 </Link>

//                 <button
//                   type="button"
//                   disabled={busy}
//                   onClick={() => void logout()}
//                 >
//                   {busy ? "Signing out..." : "Logout"}
//                 </button>
//               </>
//             ) : (
//               <Link
//                 to="/store/register"
//                 onClick={close}
//               >
//                 Create Account
//               </Link>
//             )}

//           </div>

//         </nav>
//       )}
//     {showCustomerLogin && (
//   <div
//     className="customer-login-overlay"
//     onClick={() => setShowCustomerLogin(false)}
//   >
//     <div
//       className="customer-login-modal"
//       onClick={(e) => e.stopPropagation()}
//     >
//       <button
//         className="customer-login-close"
//         type="button"
//         onClick={() => setShowCustomerLogin(false)}
//       >
//         ×
//       </button>

//       <img
//         src={tataCliqLogo}
//         alt="Tata CLiQ Fashion"
//         className="customer-login-logo"
//       />

//       <h2>Please enter your {customerLoginMethod === "mobile" ? "mobile number" : "email address"}</h2>

//       <form onSubmit={(e) => e.preventDefault()}>
//         {customerLoginMethod === "mobile" ? (
//           <div className="customer-login-input">
//             <span>+91</span>
//             <input
//               type="tel"
//               placeholder="Enter Mobile Number"
//               maxLength={10}
//               value={customerLoginValue}
//               onChange={(e) =>
//                 setCustomerLoginValue(
//                   e.target.value.replace(/\D/g, "").slice(0, 10)
//                 )
//               }
//             />
//           </div>
//         ) : (
//           <div className="customer-login-input">
//             <input
//               type="email"
//               placeholder="Enter Email Address"
//               value={customerLoginValue}
//               onChange={(e) => setCustomerLoginValue(e.target.value)}
//             />
//           </div>
//         )}

//         <button
//           type="button"
//           className="customer-login-switch"
//           onClick={() => {
//             setCustomerLoginMethod(
//               customerLoginMethod === "mobile" ? "email" : "mobile"
//             );
//             setCustomerLoginValue("");
//           }}
//         >
//           Use {customerLoginMethod === "mobile" ? "Email Address" : "Mobile Number"}
//         </button>

//         <p className="customer-login-terms">
//           This site is protected by reCAPTCHA and the Google
//           <strong> Privacy Policy </strong> and
//           <strong> Terms of Service </strong> apply.
//           <br />
//           By continuing, you agree to our Terms of Use and Privacy Policy.
//         </p>

//         <button
//           type="submit"
//           className="customer-login-continue"
//           disabled={
//             customerLoginMethod === "mobile"
//               ? customerLoginValue.length !== 10
//               : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerLoginValue)
//           }
//         >
//           Continue
//         </button>
//       </form>
//     </div>
//   </div>
// )}
//     </div>

//   </header>
//   </>
// );
// }



import { guestCartCount } from "../lib/guestCart";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { JWT_AUTH_CHANGED_EVENT, notifyJwtAuthChanged } from "../lib/jwtAuth";
import { loadAdminOrders } from "../services/adminOrdersApi";
import "../styles/site-header-ecommerce.css";
import "../styles/site-header-tatacliq.css";
import { ShopCategoryMenu } from "./ShopCategoryMenu";
import tataCliqLogo from "../assets/image.png";
import {
  FiBell,
  FiChevronDown,
  FiHeart,
  FiMic,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiGift,
  FiCreditCard,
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
  const [supportCounts, setSupportCounts] = useState({
    complaints: 0,
    enquiries: 0,
  });
  const [mobile, setMobile] = useState(false);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");

  const [showCustomerLogin, setShowCustomerLogin] = useState(false);
  const [customerLoginMethod, setCustomerLoginMethod] = useState<
    "mobile" | "email"
  >("mobile");
  const [customerLoginValue, setCustomerLoginValue] = useState("");
const [showAccountMenu, setShowAccountMenu] = useState(false);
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
        setWishlistCount(Array.isArray(saved) ? saved.length : 0);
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

          if (live) {
            setCount(Number(x.count || 0) + guestCartCount());
          }
        } else if (live) {
          setCount(guestCartCount());
        }

        if (s.user?.role === "admin") {
          const o = await loadAdminOrders();

          if (live) setNewOrders(o.summary.new_count);

          try {
            const r = await fetch(
              `${BASE}/react/api/admin/support/summary`,
              {
                credentials: "include",
                cache: "no-store",
              }
            );

            const x = await r.json();

            if (live && x.success) {
              setSupportCounts({
                complaints: Number(x.open_complaints || 0),
                enquiries: Number(x.new_enquiries || 0),
              });
            }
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
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrf,
        },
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

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = search.trim();

    navigate(`/categories${value ? `?q=${encodeURIComponent(value)}` : ""}`);

    close();
  };

  const closeCustomerLogin = () => {
    setShowCustomerLogin(false);
    setCustomerLoginValue("");
  };

  const switchCustomerLoginMethod = () => {
    setCustomerLoginMethod((current) =>
      current === "mobile" ? "email" : "mobile"
    );
    setCustomerLoginValue("");
  };

  const validCustomerLogin =
    customerLoginMethod === "mobile"
      ? /^\d{10}$/.test(customerLoginValue)
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerLoginValue);

  return (
    <>
      <header className="ra-header">
        {/* TOP UTILITY BAR */}
        <div className="ra-utility-bar">
          <div className="ra-utility-left">
            Tata CLiQ Luxury
          </div>

          <nav className="ra-utility-links">
    <Link
  to="/my-account/cliq-cash"
  onClick={() => setShowAccountMenu(false)}
>
  CLiQ Cash
</Link>
            <Link
  to="/gift-cards"
  onClick={() => {
    setShowAccountMenu(false);
    close();
  }}
>
  Gift Card
</Link>

           <Link to="/my-account/cliq-care">
  CLiQ Care
</Link>

            {user?.role === "user" && (
              <Link to="/orders">
                Track Orders
              </Link>
            )}

            {user ? (
              <>
               <Link to={isAdmin ? "/admin/profile" : "/my-account"}>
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
            // ) : (
            //   <Link to="/store/login">
            //     Sign In / Sign Up
            //   </Link>
            // )}
            ) : (
          
<div
  style={{
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
  }}
>
  <button
    type="button"
    onClick={() => setShowAccountMenu((prev) => !prev)}
    aria-expanded={showAccountMenu}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "6px",
      background: "transparent",
      border: "none",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
      whiteSpace: "nowrap",
    }}
  >
    Sign In / Sign Up
    <FiChevronDown />
  </button>

  {showAccountMenu && (
    <div
      style={{
        position: "absolute",
        top: "calc(100% + 12px)",
        right: 0,
        width: "250px",
        padding: "16px",
        backgroundColor: "#FFFCF5",
        border: "1px solid #E2D3C0",
        borderRadius: "5px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        zIndex: 999999,
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: "0",
      }}
    >
      <Link
        to="/store/login"
        onClick={() => setShowAccountMenu(false)}
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "12px",
          borderRadius: "25px",
          background: "#806044",
          color: "#ffffff",
          textDecoration: "none",
          fontWeight: 600,
          marginBottom: "12px",
        }}
      >
        Login / Register
      </Link>

      <div style={{ height: "1px", background: "#E2D3C0" }} />

      {[
        { label: "My Account", icon: <FiUser />, path: "/profile" },
        { label: "Order History", icon: <FiShoppingBag />, path: "/orders" },
        { label: "My Wishlist", icon: <FiHeart />, path: "/store/login"},
        { label: "Alerts & Coupons", icon: <FiBell />, path: "/store/login" },
        { label: "Gift Card", icon: <FiGift />, path: "/store/login" },
        { label: "CLiQ Cash", icon: <FiCreditCard />, path: "/store/login" },
      ].map((item) => (
        <Link
          key={item.label}
          to={item.path}
          onClick={() => setShowAccountMenu(false)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "13px",
            width: "100%",
            boxSizing: "border-box",
            padding: "12px 8px",
            color: "#30251D",
            background: "transparent",
            textDecoration: "none",
            fontSize: "15px",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: "#806044", display: "flex" }}>
            {item.icon}
          </span>
          {item.label}
        </Link>
      ))}
    </div>
  )}
</div>

)}
          </nav>
        </div>

        {/* MAIN NAVIGATION */}
        <div className="ra-main-bar">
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
            <nav className={`ra-shop-nav ${mobile ? "is-open" : ""}`}>
              {/* CATEGORIES */}
              <div className="ra-category-control">
                <ShopCategoryMenu close={close} />
                <FiChevronDown />
              </div>
              {/* MOBILE UTILITY LINKS */}
<div className="ra-mobile-utility-links">

  <Link to="/my-account/cliq-cash" onClick={close}>
    CLiQ Cash
  </Link>

  <Link to="/gift-cards" onClick={close}>
    Gift Card
  </Link>

  <Link to="/my-account/cliq-care" onClick={close}>
    CLiQ Care
  </Link>

  {user?.role === "user" && (
    <Link to="/orders" onClick={close}>
      Track Orders
    </Link>
  )}

  {user && (
    <Link to={isAdmin ? "/admin/profile" : "/my-account"} onClick={close}>
      My Account
    </Link>
  )}

  {user && (
    <button
      type="button"
      disabled={busy}
      onClick={() => void logout()}
    >
      {busy ? "Signing out..." : "Logout"}
    </button>
  )}

</div>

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
                <button
  type="button"
  className="ra-notification-button"
  aria-label="Notifications"
  onClick={() => {
  setShowCustomerLogin(false);
  navigate("/store/login");
  close();
}}
  style={{
    all: "unset",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    backgroundColor: "transparent",
    border: "none",
    boxShadow: "none",
    outline: "none",
    padding: "6px",
    color: "#ffffff",
    cursor: "pointer",
    appearance: "none",
    WebkitAppearance: "none",
  }}
>
  <FiBell size={25} />
</button>

                <Link
                  to="/store/login"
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
                    <Link to="/profile" onClick={close}>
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
                  <Link to="/store/register" onClick={close}>
                    Create Account
                  </Link>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* CUSTOMER LOGIN MODAL — OUTSIDE HEADER */}
      
{showCustomerLogin && (
  <div
    onClick={closeCustomerLogin}
    style={{
      position: "fixed",
      inset: 0,
      width: "100vw",
      height: "100vh",
      zIndex: 9999999,
      background: "rgba(0,0,0,0.65)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      boxSizing: "border-box",
    }}
  >
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "relative",
        width: "590px",
        maxWidth: "100%",
        minHeight: "650px",
        background: "#ffffff",
        borderRadius: "40px",
        padding: "95px 75px 55px",
        boxSizing: "border-box",
        textAlign: "center",
        color: "#292929",
        boxShadow: "0 15px 60px rgba(0,0,0,0.2)",
      }}
    >
      <button
        type="button"
        onClick={closeCustomerLogin}
        style={{
          position: "absolute",
          top: "20px",
          right: "25px",
          border: "none",
          background: "transparent",
          fontSize: "36px",
          color: "#888",
          cursor: "pointer",
        }}
      >
        ×
      </button>

      <img
        src={tataCliqLogo}
        alt="Tata CLiQ Fashion"
        style={{
          width: "265px",
          maxWidth: "100%",
          height: "auto",
          objectFit: "contain",
          marginBottom: "12px",
        }}
      />

      <h2 style={{
        fontSize: "20px",
        fontWeight: 400,
        color: "#999",
        margin: "10px 0 32px",
      }}>
        Please enter your{" "}
        {customerLoginMethod === "mobile" ? "mobile number" : "email address"}
      </h2>

      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          borderBottom: "1px solid #ddd",
          padding: "12px 5px",
          textAlign: "left",
        }}>
          {customerLoginMethod === "mobile" && (
            <span style={{ fontSize: "18px" }}>+91</span>
          )}

          <input
            type={customerLoginMethod === "mobile" ? "tel" : "email"}
            inputMode={customerLoginMethod === "mobile" ? "numeric" : "email"}
            placeholder={
              customerLoginMethod === "mobile"
                ? "Enter Mobile Number"
                : "Enter Email Address"
            }
            maxLength={customerLoginMethod === "mobile" ? 10 : undefined}
            value={customerLoginValue}
            onChange={(e) =>
              setCustomerLoginValue(
                customerLoginMethod === "mobile"
                  ? e.target.value.replace(/\D/g, "").slice(0, 10)
                  : e.target.value
              )
            }
            style={{
              flex: 1,
              minWidth: 0,
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: "18px",
              color: "#222",
              padding: "5px",
            }}
          />
        </div>

        <button
          type="button"
          onClick={switchCustomerLoginMethod}
          style={{
            border: "none",
            background: "transparent",
            color: "#e91e63",
            fontSize: "19px",
            fontWeight: 700,
            margin: "25px 0 42px",
            cursor: "pointer",
          }}
        >
          Use{" "}
          {customerLoginMethod === "mobile"
            ? "Email Address"
            : "Mobile Number"}
        </button>

        <p style={{
          fontSize: "14px",
          lineHeight: 1.5,
          textAlign: "left",
          color: "#444",
          marginBottom: "18px",
        }}>
          This site is protected by reCAPTCHA and the Google
          <strong style={{ color: "#e91e63" }}> Privacy Policy </strong>
          and
          <strong style={{ color: "#e91e63" }}> Terms of Service </strong>
          apply.
          <br />
          By continuing, you agree to our Terms of Use and Privacy Policy.
        </p>

        <button
          type="submit"
          disabled={!validCustomerLogin}
          style={{
            width: "100%",
            height: "58px",
            border: "none",
            borderRadius: "18px",
            background: validCustomerLogin ? "#D5A62E" : "#e4e4e4",
            color: "#fff",
            fontSize: "20px",
            cursor: validCustomerLogin ? "pointer" : "not-allowed",
          }}
        >
          Continue
        </button>
      </form>
    </div>
  </div>
)}

    </>
  );
}
