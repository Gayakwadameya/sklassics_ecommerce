// import GiftCardsPage from "./pages/GiftCardsPage";
// import CorporateGiftCardPage from "./pages/CorporateGiftCardPage";
// import CliqCashFaqPage from "./pages/CliqCashFaqPage";
// import CliqContactPage from "./pages/CliqContactPage";
// import CliqAboutPage from "./pages/CliqAboutPage";
// import CliqGiftTermsPage from "./pages/CliqGiftTermsPage";
// import CliqCarePage from "./pages/CliqCarePage";
// // import { Navigate, Route, Routes, useLocation } from "react-router-dom";
// import {
//   Link,
//   NavLink,
//   Navigate,
//   Outlet,
//   Route,
//   Routes,
//   useLocation
// } from "react-router-dom";
// import { SiteHeader } from "./components/SiteHeader";
// import { CategoriesPage } from "./pages/CategoriesPage";
// import { HomePage } from "./pages/HomePage";
// import { AdminDashboardPage } from "./pages/AdminDashboardPage";
// import { AdminOrdersPage } from "./pages/AdminOrdersPage";
// import { AdminSupportPage } from "./pages/AdminSupportPage";
// import { AdminOrderDetailPage } from "./pages/AdminOrderDetailPage";
// import { AdminOffersPage } from "./pages/AdminOffersPage";
// import { AdminCustomersPage } from "./pages/AdminCustomersPage";
// import { AdminDeliveryPricingPage } from "./pages/AdminDeliveryPricingPage";
// import { AdminServiceAreasPage } from "./pages/AdminServiceAreasPage";
// import { AdminCatalogPage } from "./pages/AdminCatalogPage";
// import { AdminCategoryFormPage } from "./pages/AdminCategoryFormPage";
// import { AdminItemFormPage } from "./pages/AdminItemFormPage";
// import { AdminTransactionsPage } from "./pages/AdminTransactionsPage";
// import { CommerceGate } from "./components/CommerceGates";

// import { DashboardPage } from "./pages/DashboardPage";
// import { ProfilePage } from "./pages/ProfilePage";
// import { ItemPage } from "./pages/ItemPage";
// import { LoginPage } from "./pages/LoginPage";
// import { OrderDetailPage } from "./pages/OrderDetailPage";
// import { OrdersPage } from "./pages/OrdersPage";
// import { UserRegistrationPage } from "./pages/UserRegistrationPage";
// import { AddressFormPage } from "./pages/AddressFormPage";
// import { AddressesPage } from "./pages/AddressesPage";
// import SupportTicketsPage from "./pages/SupportTicketsPage";
// import RaiseTicketPage from "./pages/RaiseTicketPage";
// import PrivacyPolicy from "./pages/PrivacyPolicy";
// import TermsAndConditions from "./pages/TermsAndConditions";
// import RefundPolicy from "./pages/RefundPolicy";
// import ShoppingPolicy from "./pages/ShoppingPolicy";
// import AboutUsPage from "./pages/AboutUsPage";
// import ContactUsPage from "./pages/ContactUsPage";
// import Footer from "./components/Footer";
// import AppContent from "./components/AppContent";



// function AdminShell() {
//   const menu = [
//     ["Dashboard", "/admin", "▦"],
//     ["Orders", "/admin/orders", "🛒"],
//     ["Products & Categories", "/admin/catalog", "◇"],
//     ["Customers", "/admin/customers", "♙"],
//     ["Complaints", "/admin/complaints", "☏"],
//     ["Enquiries", "/admin/enquiries", "✉"],
//     ["Offers & Coupons", "/admin/offers", "◇"],
//     ["Delivery Charges", "/admin/delivery-pricing", "🚚"],
//     ["Delivery Areas", "/admin/service-areas", "⌖"],
//     ["Payments", "/admin/payment-transactions", "▣"],
//     ["Settings", "/admin/profile", "⚙"],
//   ];

//   return (
//     <div className="ra-admin-layout">
//       <aside className="ra-admin-sidebar">
//         <Link to="/admin" className="ra-admin-logo">
//           <div className="ra-admin-logo-main">
//             TATA<br />CLiQ <b>FASHION</b>
//           </div>
//         </Link>

//         <div className="ra-admin-sidebar-label">STORE MANAGEMENT</div>

//         <nav className="ra-admin-menu">
//           {menu.map(([label, path, icon]) => (
//             <NavLink
//               key={label}
//               to={path}
//               end={path === "/admin"}
//               className={({ isActive }) =>
//                 `ra-admin-menu-link ${isActive ? "active" : ""}`
//               }
//             >
//               <span className="ra-admin-menu-icon">{icon}</span>
//               <span>{label}</span>
//             </NavLink>
//           ))}
//         </nav>

//         <div className="ra-admin-sidebar-footer">
//           <div className="ra-admin-avatar">A</div>
//           <div>
//             <strong>Admin</strong>
//             <small>Store Administrator</small>
//           </div>
//         </div>
//       </aside>

//       <div className="ra-admin-main">
//         <header className="ra-admin-topbar">
//           <strong>Store Administration</strong>
//           <Link to="/admin/profile" className="ra-admin-profile-link">
//             <div className="ra-admin-avatar">A</div>
//             <div>
//               <strong>Admin</strong>
//               <small>Store Administrator</small>
//             </div>
//           </Link>
//         </header>

//         <div className="ra-admin-content">
//           <Outlet />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function App() {
//   const pathname = useLocation().pathname.replace(/\/+$/, "") || "/";
//   const hideHeader = ["/react/login", "/login", "/register", "/register/user", "/store/register", "/store/login"].includes(pathname);
//   const showFooter = ["/", "/home", "/store", "/about-us", "/contact-us", "/privacy-policy", "/terms-conditions", "/refund-policy", "/shopping-policy"].includes(pathname);
  
//   return <AppContent>
//     {!hideHeader && <SiteHeader />}
//     <main><Routes>
      
//       <Route path="/" element={<HomePage />} />
//       <Route path="/home" element={<HomePage />} />
//       <Route path="/store" element={<CategoriesPage />} />
//       <Route path="/juice" element={<Navigate to="/categories" replace />} />
//       <Route path="/categories" element={<CategoriesPage />} />
//       <Route path="/categories/:slug" element={<CategoriesPage />} />

// <Route path="/categories" element={<CategoriesPage />} />
// <Route path="/categories/:slug" element={<CategoriesPage />} />

// {/* GIFT CARDS PAGE */}
// <Route
//   path="/gift-cards"
//   element={<GiftCardsPage />}
// />
// <Route
//   path="/corporate-gift-card"
//   element={<CorporateGiftCardPage />}
// />
// <Route
//   path="/terms/cliq-cash-faq"
//   element={<CliqCashFaqPage />}
// />
// <Route
//   path="/about-us"
//   element={<CliqAboutPage />}
// />
// <Route
//   path="/terms/cliq-cash-tnc"
//   element={<CliqGiftTermsPage />}
// />
// <Route
//   path="/my-account/cliq-care"
//   element={<CliqCarePage />}
// />
// <Route path="/terms/contactus" element={<CliqContactPage />} />
//       <Route path="/item/id/:itemId" element={<ItemPage />} />
//       <Route path="/item/:categorySlug/:itemSlug" element={<ItemPage />} />
//       <Route path="/cart" element={<CommerceGate />} />
//       <Route path="/store/cart" element={<CommerceGate />} />
//       <Route path="/checkout" element={<CommerceGate checkout />} />
//       <Route path="/store/checkout" element={<CommerceGate checkout />} />
//       <Route path="/orders" element={<OrdersPage />} />
//       <Route path="/orders/:orderId" element={<OrderDetailPage />} />
//       <Route path="/addresses" element={<AddressesPage />} />
//       <Route path="/addresses/new" element={<AddressFormPage />} />
//       <Route path="/addresses/:addressId/edit" element={<AddressFormPage />} />
//       <Route path="/react/login" element={<LoginPage />} />
//       <Route path="/store/login" element={<LoginPage />} />
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/register" element={<UserRegistrationPage />} />
//       <Route path="/register/user" element={<UserRegistrationPage />} />
//       <Route path="/store/register" element={<UserRegistrationPage />} />
//       <Route path="/dashboard" element={<DashboardPage />} />
//       <Route path="/profile" element={<ProfilePage />} />
//       <Route path="/admin/profile" element={<ProfilePage />} />
//       <Route path="/support" element={<Navigate to="/support/tickets" replace />} />
//       <Route path="/support/tickets" element={<SupportTicketsPage />} />
//       <Route path="/support/tickets/new" element={<RaiseTicketPage />} />
//       <Route path="/complaint-management" element={<Navigate to="/admin/complaints" replace />} />
//       <Route path="/admin" element={<AdminDashboardPage />} />
//       <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
//       <Route path="/admin/orders" element={<AdminOrdersPage />} />
//       <Route path="/admin/complaints" element={<AdminSupportPage kind="complaints" />} />
//       <Route path="/admin/enquiries" element={<AdminSupportPage kind="enquiries" />} />
//       <Route path="/admin/orders/:orderId" element={<AdminOrderDetailPage />} />
//       <Route path="/admin/customers" element={<AdminCustomersPage />} />
//       <Route path="/admin/accounts" element={<Navigate to="/admin/customers" replace />} />
//       <Route path="/admin/catalog" element={<AdminCatalogPage />} />
//       <Route path="/admin/catalog/categories/new" element={<AdminCategoryFormPage />} />
//       <Route path="/admin/catalog/categories/:categoryId/edit" element={<AdminCategoryFormPage />} />
//       <Route path="/admin/catalog/categories/:categoryId/items/new" element={<AdminItemFormPage />} />
//       <Route path="/admin/catalog/categories/:categoryId/items/:itemId/edit" element={<AdminItemFormPage />} />
//       <Route path="/admin/service-areas" element={<AdminServiceAreasPage />} />
//       <Route path="/admin/offers" element={<AdminOffersPage />} />
//       <Route path="/admin/coupons" element={<AdminOffersPage />} />
//       <Route path="/admin/catalog/sales" element={<AdminOffersPage />} />
//       <Route path="/admin/delivery-pricing" element={<AdminDeliveryPricingPage />} />
//       <Route path="/admin/payment-transactions" element={<AdminTransactionsPage />} />
//       <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//       <Route path="/terms-conditions" element={<TermsAndConditions />} />
//       <Route path="/refund-policy" element={<RefundPolicy />} />
//       <Route path="/shopping-policy" element={<ShoppingPolicy />} />
//       <Route path="/about-us" element={<AboutUsPage />} />
//       <Route path="/contact-us" element={<ContactUsPage />} />
//       {/* Historical URLs remain harmless but old role-specific pages are unavailable. */}
//       <Route path="/register/seller" element={<Navigate to="/register/user" replace />} />
//       <Route path="/register/delivery" element={<Navigate to="/register/user" replace />} />
//       <Route path="/seller/*" element={<Navigate to="/" replace />} />
//       <Route path="/delivery/*" element={<Navigate to="/" replace />} />
//       <Route path="/seller-delivery-manager/*" element={<Navigate to="/" replace />} />
//       <Route path="/subscription/*" element={<Navigate to="/categories" replace />} />
//       <Route path="/subscriptions/*" element={<Navigate to="/categories" replace />} />
//       <Route path="*" element={<Navigate to="/" replace />} />
      
//     </Routes></main>
//     {showFooter && <Footer />}
//   </AppContent>;
// }


// import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import GiftCardsPage from "./pages/GiftCardsPage";
import CorporateGiftCardPage from "./pages/CorporateGiftCardPage";
import CliqCashFaqPage from "./pages/CliqCashFaqPage";
import CliqContactPage from "./pages/CliqContactPage";
import CliqAboutPage from "./pages/CliqAboutPage";
import CliqGiftTermsPage from "./pages/CliqGiftTermsPage";
import CliqCarePage from "./pages/CliqCarePage";
import CliqCashPage from "./pages/CliqCashPage";
import CliqPerksPage from "./pages/CliqPerksPage";
import PaymentDetailsPage from "./pages/PaymentDetailsPage";
import AlertsCouponsPage from "./pages/AlertsCouponsPage";
import ManageNotificationsPage from "./pages/ManageNotificationsPage";
import UpdateProfilePage from "./pages/UpdateProfilePage";
import MyAccountPage from "./pages/MyAccountPage";
import {
  Link,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation
} from "react-router-dom";

import { SiteHeader } from "./components/SiteHeader";
import { CategoriesPage } from "./pages/CategoriesPage";
import { HomePage } from "./pages/HomePage";
import { WishlistPage } from "./pages/WishlistPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { AdminOrdersPage } from "./pages/AdminOrdersPage";
import { AdminSupportPage } from "./pages/AdminSupportPage";
import { AdminOrderDetailPage } from "./pages/AdminOrderDetailPage";
import { AdminOffersPage } from "./pages/AdminOffersPage";
import { AdminCustomersPage } from "./pages/AdminCustomersPage";
import { AdminDeliveryPricingPage } from "./pages/AdminDeliveryPricingPage";
import { AdminServiceAreasPage } from "./pages/AdminServiceAreasPage";
import { AdminCatalogPage } from "./pages/AdminCatalogPage";
import { AdminCategoryFormPage } from "./pages/AdminCategoryFormPage";
import { AdminItemFormPage } from "./pages/AdminItemFormPage";
import { AdminTransactionsPage } from "./pages/AdminTransactionsPage";

import { CommerceGate } from "./components/CommerceGates";

import { DashboardPage } from "./pages/DashboardPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ItemPage } from "./pages/ItemPage";
import { LoginPage } from "./pages/LoginPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { OrderDetailPage } from "./pages/OrderDetailPage";
import { OrdersPage } from "./pages/OrdersPage";
import { UserRegistrationPage } from "./pages/UserRegistrationPage";
import { AddressFormPage } from "./pages/AddressFormPage";
import { AddressesPage } from "./pages/AddressesPage";

import SupportTicketsPage from "./pages/SupportTicketsPage";
import RaiseTicketPage from "./pages/RaiseTicketPage";

import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundPolicy from "./pages/RefundPolicy";
import ShoppingPolicy from "./pages/ShoppingPolicy";
import AboutUsPage from "./pages/AboutUsPage";
import ContactUsPage from "./pages/ContactUsPage";

import Footer from "./components/Footer";
import AppContent from "./components/AppContent";


/* =========================================
   ADMIN LAYOUT
========================================= */

function AdminShell() {
  const menu = [
    ["Dashboard", "/admin", "▦"],
    ["Orders", "/admin/orders", "🛒"],
    ["Products & Categories", "/admin/catalog", "◇"],
    ["Customers", "/admin/customers", "♙"],
    ["Complaints", "/admin/complaints", "☏"],
    ["Enquiries", "/admin/enquiries", "✉"],
    ["Offers & Coupons", "/admin/offers", "◇"],
    ["Delivery Charges", "/admin/delivery-pricing", "🚚"],
    ["Delivery Areas", "/admin/service-areas", "⌖"],
    ["Payments", "/admin/payment-transactions", "▣"],
    ["Settings", "/admin/profile", "⚙"],
  ];

  return (
    <div className="ra-admin-layout">

      {/* SIDEBAR */}
      <aside className="ra-admin-sidebar">

        <Link to="/admin" className="ra-admin-logo">
          <div className="ra-admin-logo-main">
            TATA<br />
            CLiQ <b>FASHION</b>
          </div>
        </Link>

        <div className="ra-admin-sidebar-label">
          STORE MANAGEMENT
        </div>

        <nav className="ra-admin-menu">
          {menu.map(([label, path, icon]) => (
            <NavLink
              key={label}
              to={path}
              end={path === "/admin"}
              className={({ isActive }) =>
                `ra-admin-menu-link ${isActive ? "active" : ""}`
              }
            >
              <span className="ra-admin-menu-icon">{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="ra-admin-sidebar-footer">
          <div className="ra-admin-avatar">A</div>

          <div>
            <strong>Admin</strong>
            <small>Store Administrator</small>
          </div>
        </div>

      </aside>


      {/* MAIN ADMIN AREA */}
      <div className="ra-admin-main">

        <header className="ra-admin-topbar">

          <strong>Store Administration</strong>

          <Link
            to="/admin/profile"
            className="ra-admin-profile-link"
          >
            <div className="ra-admin-avatar">A</div>

            <div>
              <strong>Admin</strong>
              <small>Store Administrator</small>
            </div>
          </Link>

        </header>

        <div className="ra-admin-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}


/* =========================================
   MAIN APP
========================================= */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return null;
}

/* =========================================
   MAIN APP
========================================= */

// export default function App() {
export default function App() {
  const pathname =
    useLocation().pathname.replace(/\/+$/, "") || "/";
  const hideFooter =
    pathname.startsWith("/admin") ||
    [
      "/login",
      "/react/login",
      "/register",
      "/register/user",
      "/store/login",
      "/store/register"
    ].includes(pathname);
  const hideHeader = [
    "/react/login",
    "/login",
    "/register",
    "/register/user",
    "/store/register",
    "/store/login"
  ].includes(pathname);

  const showFooter = [
    "/",
    "/home",
    "/store",
    "/about-us",
    "/contact-us",
    "/privacy-policy",
    "/terms-conditions",
    "/refund-policy",
    "/shopping-policy"
  ].includes(pathname);

  return (
    <AppContent>
<ScrollToTop />
      {!hideHeader && <SiteHeader />}

      <main>
        <Routes>

          {/* =================================
              STOREFRONT ROUTES
          ================================= */}

          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/store" element={<CategoriesPage />} />

          <Route
            path="/juice"
            element={<Navigate to="/categories" replace />}
          />

          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoriesPage />} />
<Route path="/wishlist" element={<WishlistPage />} />
          {/* GIFT CARDS */}

          <Route path="/gift-cards" element={<GiftCardsPage />} />

          <Route
            path="/corporate-gift-card"
            element={<CorporateGiftCardPage />}
          />

          <Route
            path="/terms/cliq-cash-faq"
            element={<CliqCashFaqPage />}
          />

          <Route
            path="/about-us"
            element={<CliqAboutPage />}
          />

          <Route
            path="/terms/cliq-cash-tnc"
            element={<CliqGiftTermsPage />}
          />

          <Route
            path="/my-account/cliq-care"
            element={<CliqCarePage />}
          />

          <Route
            path="/terms/contactus"
            element={<CliqContactPage />}
          />

          {/* PRODUCTS */}

          <Route path="/item/id/:itemId" element={<ItemPage />} />
          <Route path="/item/:categorySlug/:itemSlug" element={<ItemPage />} />

          {/* CART AND CHECKOUT */}

          <Route path="/cart" element={<CommerceGate />} />
          <Route path="/store/cart" element={<CommerceGate />} />

          <Route
            path="/checkout"
            element={<CommerceGate checkout />}
          />

          <Route
            path="/store/checkout"
            element={<CommerceGate checkout />}
          />

          {/* CUSTOMER ORDERS */}

          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailPage />} />

          {/* CUSTOMER ADDRESSES */}

          <Route path="/addresses" element={<AddressesPage />} />
          <Route path="/addresses/new" element={<AddressFormPage />} />

          <Route
            path="/addresses/:addressId/edit"
            element={<AddressFormPage />}
          />
     <Route
  path="/my-account/cliq-cash"
  element={<CliqCashPage />}
/>
<Route
  path="/my-account/cliq-perks/homepage"
  element={<CliqPerksPage />}
/>
<Route
  path="/my-account/payment-details"
  element={<PaymentDetailsPage />}
/>
<Route
  path="/my-account/alerts"
  element={<AlertsCouponsPage />}
/>
<Route
  path="/my-account/update-profile"
  element={<UpdateProfilePage />}
/>
<Route path="/my-account" element={<MyAccountPage />} />
          {/* LOGIN AND REGISTRATION */}

          <Route path="/react/login" element={<LoginPage />} />
          <Route path="/store/login" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/register" element={<UserRegistrationPage />} />
          <Route path="/register/user" element={<UserRegistrationPage />} />
          <Route path="/store/register" element={<UserRegistrationPage />} />

          {/* CUSTOMER DASHBOARD */}

          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route
  path="/my-account/update-profile"
  element={<ProfilePage />}
/>
          <Route
  path="/my-account/notifications"
  element={<ManageNotificationsPage />}
/>

          {/* CUSTOMER SUPPORT */}

          <Route
            path="/support"
            element={<Navigate to="/support/tickets" replace />}
          />

          <Route
            path="/support/tickets"
            element={<SupportTicketsPage />}
          />

          <Route
            path="/support/tickets/new"
            element={<RaiseTicketPage />}
          />


          {/* =================================
              ADMIN ROUTES
              SHARED ADMIN SIDEBAR
          ================================= */}

          <Route path="/admin" element={<AdminShell />}>

            <Route index element={<AdminDashboardPage />} />

            <Route
              path="dashboard"
              element={<AdminDashboardPage />}
            />

            <Route
              path="profile"
              element={<ProfilePage />}
            />

            <Route
              path="orders"
              element={<AdminOrdersPage />}
            />

            <Route
              path="complaints"
              element={<AdminSupportPage kind="complaints" />}
            />

            <Route
              path="enquiries"
              element={<AdminSupportPage kind="enquiries" />}
            />

            <Route
              path="orders/:orderId"
              element={<AdminOrderDetailPage />}
            />

            <Route
              path="customers"
              element={<AdminCustomersPage />}
            />

            <Route
              path="accounts"
              element={<Navigate to="/admin/customers" replace />}
            />

            <Route
              path="catalog"
              element={<AdminCatalogPage />}
            />

            <Route
              path="catalog/categories/new"
              element={<AdminCategoryFormPage />}
            />

            <Route
              path="catalog/categories/:categoryId/edit"
              element={<AdminCategoryFormPage />}
            />

            <Route
              path="catalog/categories/:categoryId/items/new"
              element={<AdminItemFormPage />}
            />

            <Route
              path="catalog/categories/:categoryId/items/:itemId/edit"
              element={<AdminItemFormPage />}
            />

            <Route
              path="service-areas"
              element={<AdminServiceAreasPage />}
            />

            <Route
              path="offers"
              element={<AdminOffersPage />}
            />

            <Route
              path="coupons"
              element={<AdminOffersPage />}
            />

            <Route
              path="catalog/sales"
              element={<AdminOffersPage />}
            />

            <Route
              path="delivery-pricing"
              element={<AdminDeliveryPricingPage />}
            />

            <Route
              path="payment-transactions"
              element={<AdminTransactionsPage />}
            />

          </Route>


          {/* =================================
              OTHER PAGES
          ================================= */}

          <Route
            path="/complaint-management"
            element={<Navigate to="/admin/complaints" replace />}
          />

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsAndConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/shopping-policy" element={<ShoppingPolicy />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />


          {/* HISTORICAL URL REDIRECTS */}

          <Route
            path="/register/seller"
            element={<Navigate to="/register/user" replace />}
          />

          <Route
            path="/register/delivery"
            element={<Navigate to="/register/user" replace />}
          />

          <Route
            path="/seller/*"
            element={<Navigate to="/" replace />}
          />

          <Route
            path="/delivery/*"
            element={<Navigate to="/" replace />}
          />

          <Route
            path="/seller-delivery-manager/*"
            element={<Navigate to="/" replace />}
          />

          <Route
            path="/subscription/*"
            element={<Navigate to="/categories" replace />}
          />

          <Route
            path="/subscriptions/*"
            element={<Navigate to="/categories" replace />}
          />

          {/* FALLBACK */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </main>

      {/* {showFooter && <Footer />} */}
{!hideFooter && <Footer />}
    </AppContent>
  );
}
