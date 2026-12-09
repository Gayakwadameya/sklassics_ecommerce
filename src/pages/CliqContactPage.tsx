
import "../styles/cliq-contact.css";
import { Link } from "react-router-dom";
import { Phone, BriefcaseBusiness, Headset } from "lucide-react";

export default function CliqContactPage() {
  return (
    <main className="cliq-contact-page">

      {/* FIRST SECTION: CONTACT INFORMATION */}
      <section className="cliq-contact-container">

        <h1>Contact Us</h1>

        <p className="cliq-contact-intro">
          Have a question, feedback, or need assistance with your
          Tata CLiQ FASHION transaction? We're here to help!
        </p>

        <div className="cliq-contact-section cliq-guidance">
          <h2>Guidance at your fingertips</h2>

          <p>
            Getting help is easy. Visit{" "}
            <Link to="/support/tickets">CLiQ Care</Link> to explore
            FAQs on common topics. Sign in to get guided steps and
            solutions tailored to your recent orders, making your
            shopping experience even smoother.
          </p>
        </div>

        <div className="cliq-contact-section cliq-immediate">
          <h2>Need immediate assistance?</h2>

          <p>
            For urgent queries or to speak with us directly, call
            022-68078282. We're available every day from 10:00 a.m.
            to 7:00 p.m.
          </p>

          <h2 className="cliq-post-heading">
            Want to write to us? You can reach us by post at:
          </h2>

          <p>
            Address: 4th Floor, Empire Plaza 2, Chandan Nagar,
            LBS Marg, Vikhroli (W), Mumbai – 400083.
          </p>
        </div>

        <div className="cliq-contact-section cliq-team">
          <h2>The crew at Tata CLiQ FASHION</h2>
        </div>

      </section>

      {/* SECOND SECTION: DIVIDER */}
      <div className="cliq-contact-divider"></div>

      {/* THIRD SECTION: BOTTOM CONTACT CARDS */}
      <section className="cliq-contact-footer">

        <Link
          to="/terms/contactus"
          className="cliq-contact-footer-card"
        >
          <Phone />
          <span>Contact us</span>
        </Link>

        <Link
          to="/about-us"
          className="cliq-contact-footer-card"
        >
          <BriefcaseBusiness />
          <span>About us</span>
        </Link>

        <Link
          to="/support/tickets"
          className="cliq-contact-footer-card"
        >
          <Headset />
          <span>Customer care</span>
        </Link>

      </section>

    </main>
  );
}
