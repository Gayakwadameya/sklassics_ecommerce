
import { useState } from "react";
import { Link } from "react-router-dom";
import tataCliqLogo from "../assets/tata-cliq-fashion-logo.webp";
import "../styles/gift-cards.css";

export default function GiftCardsPage() {
  // Gift Card login popup
  const [giftLoginOpen, setGiftLoginOpen] = useState(false);
  const [giftMobile, setGiftMobile] = useState("");
  const [giftEmail, setGiftEmail] = useState("");
  const [giftUseEmail, setGiftUseEmail] = useState(false);

  return (
    <main className="gift-page">

      {/* HERO BANNER */}
      <section className="gift-hero">
        <div className="gift-hero-content">
          <h1>GREAT GIFTS</h1>
          <p>Redefine gifting with the best choice</p>
        </div>

        <div className="gift-card-visual">
          <div className="gift-card-design">
            <span className="gift-card-brand">
              TATA
              <br />
              CLiQ
              <br />
              FASHION
            </span>

            <span className="gift-card-label">GIFT CARD</span>

            <h2>A gift that CLiQs with you</h2>
          </div>
        </div>
      </section>

      {/* GIFT CARD OPTIONS */}
      <section className="gift-options">

        {/* E-GIFT CARD */}
        <article className="gift-option-card">
          <div className="gift-option-heading">
            <span className="gift-number">1</span>

            <div>
              <h2>E-Gift Card</h2>
              <p>
                Gift the joy of choice with a Tata CLiQ Gift Card
              </p>
            </div>
          </div>

          <button
            type="button"
            className="gift-option-button"
            onClick={() => {
              setGiftMobile("");
              setGiftEmail("");
              setGiftUseEmail(false);
              setGiftLoginOpen(true);
            }}
          >
            Send or Redeem a Gift Card
          </button>
        </article>

        {/* CORPORATE GIFT CARD */}
        <article className="gift-option-card">
          <div className="gift-option-heading">
            <span className="gift-number">2</span>

            <div>
              <h2>Corporate Gift Cards</h2>
              <p>
                The perfect gifting options to reward your employees
              </p>
            </div>
          </div>

          <Link
            to="/corporate-gift-card"
            className="gift-option-button"
          >
            Explore Benefits
          </Link>
        </article>

      </section>

      {/* FAQ AND PLEASE NOTE */}
      <section className="gift-information">

        {/* FAQ AND T&C CARD */}
        <div className="gift-faq-card">

          {/* FAQ LINK */}
          <Link
            to="/terms/cliq-cash-faq"
            className="gift-faq-group-heading"
          >
            <span>FAQ's</span>
            <span className="gift-faq-arrow">›</span>
          </Link>

          {/* TERMS AND CONDITIONS LINK */}
          <Link
            to="/terms/cliq-cash-tnc"
            className="gift-faq-group-heading"
          >
            <span>T&C's</span>
            <span className="gift-faq-arrow">›</span>
          </Link>

          {/* QWIKCILVER BRAND */}
          <div className="gift-provider">
            <strong>Qwikcilver</strong>
            <small>GIFTCARDS AND BEYOND</small>
          </div>

        </div>

        {/* PLEASE NOTE CARD */}
        <div className="gift-note-card">
          <h2>Please Note</h2>

          <ul>
            <li>
              CLiQ Cash can't be cancelled or transferred to another account.
            </li>

            <li>
              It can't be withdrawn in the form of cash or transferred to
              any bank account. It can't be used to purchase Gift Cards.
            </li>

            <li>
              Net-banking and credit/debit cards issued in India can be used
              for CLiQ Credit top-up.
            </li>

            <li>
              CLiQ Cash has an expiration date. Check FAQs for details.
            </li>
          </ul>
        </div>

      </section>

      {/* GIFT CARD LOGIN POPUP */}
      {giftLoginOpen && (
        <div
          className="cliq-modal-overlay"
          onClick={() => setGiftLoginOpen(false)}
        >
          <div
            className="cliq-login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-login-title"
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              className="cliq-modal-close"
              onClick={() => setGiftLoginOpen(false)}
              aria-label="Close popup"
            >
              ×
            </button>

            {/* LOGO */}
            <img
              src={tataCliqLogo}
              alt="Tata CLiQ Fashion"
              className="cliq-modal-logo"
            />

            {/* HEADING */}
            <h2 id="gift-login-title">
              Please enter your mobile number
            </h2>

            {/* MOBILE LOGIN */}
            {!giftUseEmail ? (
              <>
                <div className="cliq-mobile-field">
                  <label htmlFor="gift-mobile-number">
                    Mobile Number
                  </label>

                  <div className="cliq-mobile-input">
                    <span className="cliq-country-code">+91</span>

                    <input
                      id="gift-mobile-number"
                      type="tel"
                      inputMode="numeric"
                      value={giftMobile}
                      onChange={(event) =>
                        setGiftMobile(
                          event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10)
                        )
                      }
                      placeholder="Enter Mobile Number"
                      maxLength={10}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="cliq-email-switch"
                  onClick={() => setGiftUseEmail(true)}
                >
                  Use Email Address
                </button>
              </>
            ) : (
              <>
                <div className="cliq-mobile-field">
                  <label htmlFor="gift-email">
                    Email Address
                  </label>

                  <div className="cliq-mobile-input">
                    <input
                      id="gift-email"
                      type="email"
                      value={giftEmail}
                      onChange={(event) =>
                        setGiftEmail(event.target.value)
                      }
                      placeholder="Enter Email Address"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="cliq-email-switch"
                  onClick={() => setGiftUseEmail(false)}
                >
                  Use Mobile Number
                </button>
              </>
            )}

            {/* LEGAL TEXT */}
            <div className="cliq-legal-text">
              <p>
                This site is protected by reCAPTCHA and the Google{" "}
                <strong>Privacy Policy</strong> and{" "}
                <strong>Terms of Service</strong> apply.
              </p>

              <p>
                By continuing, you agree to our{" "}
                <strong>Terms of Use</strong> and{" "}
                <strong>Privacy Policy</strong>.
              </p>
            </div>

            {/* CONTINUE */}
            <button
              type="button"
              className="cliq-continue-btn"
              disabled={
                giftUseEmail
                  ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(giftEmail)
                  : giftMobile.length !== 10
              }
              onClick={() => {
                setGiftLoginOpen(false);
                window.location.href = "/react/login";
              }}
            >
              Continue
            </button>

          </div>
        </div>
      )}

    </main>
  );
}
