import { Link } from "react-router-dom";
import "../styles/site-header-ecommerce.css";

/**
 * Full-width footer with the same responsive horizontal gutters as the
 * Rudraamshika header and homepage. The footer's original styling and
 * navigation are preserved.
 */
// export default function Footer() {
//   return (
//     <footer className="ec-store-footer">
//       <style>{`
//         /* Override the narrow, centered footer container from the shared CSS. */
//         .ec-store-footer {
//           width: 100% !important;
//           max-width: none !important;
//           box-sizing: border-box;
//           padding-left: 0 !important;
//           padding-right: 0 !important;
//         }

//         .ec-store-footer > .ec-store-footer-inner,
//         .ec-store-footer > .ec-store-footer-copy {
//           width: 100% !important;
//           max-width: none !important;
//           box-sizing: border-box;
//           margin-left: auto !important;
//           margin-right: auto !important;
//           padding-left: clamp(16px, 2.4vw, 46px) !important;
//           padding-right: clamp(16px, 2.4vw, 46px) !important;
//         }

//         @media (max-width: 767px) {
//           .ec-store-footer > .ec-store-footer-inner,
//           .ec-store-footer > .ec-store-footer-copy {
//             padding-left: 16px !important;
//             padding-right: 16px !important;
//           }
//         }
//       `}</style>

//       <div className="ec-store-footer-inner">
//         <div>
//           <strong>Rudraamshika</strong>
//           <p>Everything you need, in one online store.</p>
//         </div>
//         <nav aria-label="Shop links">
//           <Link to="/">Home</Link>
//           <Link to="/categories">Categories</Link>
//           <Link to="/orders">My Orders</Link>
//           <Link to="/contact-us">Contact</Link>
//         </nav>
//         <nav aria-label="Customer policy links">
//           <Link to="/about-us">About</Link>
//           <Link to="/privacy-policy">Privacy</Link>
//           <Link to="/terms-conditions">Terms</Link>
//           <Link to="/refund-policy">Refund Policy</Link>
//         </nav>
//       </div>
//       <p className="ec-store-footer-copy">
//         © {new Date().getFullYear()} Rudraamshika. All rights reserved.
//       </p>
//     </footer>
//   );
// }

// import { Link } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="rv-footer">
      <div className="rv-footer-main">

        {/* Brand */}
        <div className="rv-footer-brand">
          <Link to="/" className="rv-footer-logo">
            TATA CLiQ <span>FASHION</span>
          </Link>

          <p>
            Everything you need, in one online store.
            Discover fashion, lifestyle and more.
          </p>

          <div className="rv-footer-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>

        {/* Shop */}
        <div className="rv-footer-column">
          <h3>Shop</h3>
          <Link to="/categories">All Categories</Link>
          <Link to="/categories/clothing">Clothing</Link>
          <Link to="/categories/electronics">Electronics</Link>
          <Link to="/categories/home-kitchen">Home & Kitchen</Link>
        </div>

        {/* Customer Service */}
        <div className="rv-footer-column">
          <h3>Customer Service</h3>
          <Link to="/orders">My Orders</Link>
          <Link to="/support">Help & Support</Link>
          <Link to="/contact-us">Contact Us</Link>
          <Link to="/refund-policy">Returns & Refunds</Link>
        </div>

        {/* About */}
        <div className="rv-footer-column">
          <h3>About Rudraamshika</h3>
          <Link to="/about-us">About Us</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-conditions">Terms & Conditions</Link>
          <Link to="/shopping-policy">Shopping Policy</Link>
        </div>

      </div>

      {/* Bottom strip */}
      <div className="rv-footer-bottom">
        <p>© {new Date().getFullYear()} Rudraamshika. All rights reserved.</p>
        <span>Designed for a better shopping experience.</span>
      </div>
    </footer>
  );
}
