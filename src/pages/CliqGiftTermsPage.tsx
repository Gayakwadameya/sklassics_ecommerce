
import "../styles/cliq-gift-terms.css";
import { Link } from "react-router-dom";
import { Phone, BriefcaseBusiness, Headset } from "lucide-react";

export default function CliqGiftTermsPage() {
  return (
    <main className="cliq-gift-terms-page">

      {/* TERMS AND CONDITIONS */}
      <section className="cliq-gift-terms-content">
        <h1>CLiQ Cash Terms &amp; Conditions</h1>

        <p>
          These terms and conditions apply to Tata CLiQ Gift Cards
          ("Gift Cards") issued by Pine Labs Limited (formerly known
          as Pine Labs Private Limited) ("Pine Labs") under the brand
          name of "Pine Labs". Pine Labs is a limited company organized
          under the laws of India, and is the issuer of Gift Cards.
          By purchasing or using a Gift Card, you agree to and accept
          these terms and conditions.
        </p>

        <h3>Redemption.</h3>
        <p>
          Gift Cards may only be redeemed toward the purchase of eligible
          products on www.tatacliq.com, https://luxury.tatacliq.com/
          and https://palette.tatacliq.com/. Gift Cards are not applicable
          on purchase of bullion. Additionally, Gift Cards will not be
          applicable on purchase of gold jewellery from 20th June 2025
          onwards.
        </p>
        <p>
          Gift Cards are deducted from the redeemer's CLiQ Cash balance.
          Any unused CLiQ Cash balance will remain associated with the
          redeemer's account and applied to purchases in order of
          earliest expiration date.
        </p>
        <p>
          If a purchase exceeds the redeemer's CLiQ Cash balance,
          the remaining amount must be paid with a credit card,
          net banking or debit card. No fees or charges apply to Gift Cards.
        </p>
        <p>
          Gift Cards, including any unused Gift Card balances, expire
          one year from the date of issuance. Gift Cards cannot be used
          to purchase other gift cards. Gift Cards cannot be reloaded,
          resold, transferred for value or redeemed for cash.
        </p>

        <h3>Fraud.</h3>
        <p>
          Pine Labs or Tata CLiQ is not responsible if a Gift Card is lost,
          stolen, destroyed or used without permission. Tata UniStore
          Limited ("Tata CLiQ") will have the right to close customer
          accounts and take payment from alternative forms of payment
          if a fraudulently obtained Gift Card is redeemed and/or used
          to make purchases on www.tatacliq.com.
        </p>

        <h3>Terms &amp; Conditions.</h3>
        <p>
          Please find below the process for registration of a user of
          the Tata CLiQ Gift Card. The registration process is mandated
          by the Reserve Bank of India for all users of Tata CLiQ Gift
          Cards prior to redemption.
        </p>

        <h3>User flow for loading Gift Card value into Tata CLiQ/User Account.</h3>
        <p>
          Every holder of Gift Cards shall be required to add the value
          stored on such Gift Card into the Tata CLiQ/User Account as a
          prerequisite to redemption. Loading the Gift Card onto the
          Tata CLiQ/User Account shall constitute registration of the User.
        </p>
        <p>
          Tata CLiQ shall honour and consider requests for blocking of
          Gift Cards only from users who have registered in accordance
          with the terms above.
        </p>

        <h3>For Dispute and Liability.</h3>
        <p>
          Please refer to the Customer Grievance policy for liability,
          dispute and unauthorized transactions:
          https://www.qwikcilver.com/grievance-policy/
        </p>

        <h3>Governing Law and Jurisdiction.</h3>
        <p>
          These terms and conditions are governed by and construed in
          accordance with the laws of India. You, Pine Labs and Tata
          CLiQ each agree to submit to the exclusive jurisdiction of
          the courts at Mumbai.
        </p>

        <h3>Limitation of Liability.</h3>
        <p>
          Neither Pine Labs nor Tata CLiQ make any warranties, express
          or implied, with respect to Gift Cards, including warranties
          of merchantability or fitness for a particular purpose.
        </p>

        <h3>General Terms.</h3>
        <p>
          The tatacliq.com Conditions of Use apply to Gift Cards.
          Pine Labs reserves the right to change these Gift Card terms
          and conditions from time to time in its discretion and without
          prior notice, subject to applicable law.
        </p>

        <p>Pine Labs Contact Information.</p>
        <p>Customer Service contact number: 080 6718 1401</p>
        <p>Website address: www.qwikcilver.com</p>
      </section>

      {/* DIVIDER */}
      <div className="cliq-gift-terms-divider" />

      {/* BOTTOM SUPPORT CARDS */}
      <section className="cliq-gift-terms-support">
        <Link to="/terms/contactus" className="cliq-gift-terms-card">
          <Phone />
          <span>Contact us</span>
        </Link>

        <Link to="/about-us" className="cliq-gift-terms-card">
          <BriefcaseBusiness />
          <span>About us</span>
        </Link>

        <Link to="/support/tickets" className="cliq-gift-terms-card">
          <Headset />
          <span>Customer care</span>
        </Link>
      </section>

    </main>
  );
}
