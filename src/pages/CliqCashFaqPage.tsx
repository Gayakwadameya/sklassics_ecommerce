
import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, BriefcaseBusiness, Headset } from "lucide-react";
import "../styles/cliq-cash-faq.css";

const faqQuestions = [
  "How do I add Gift Card into my CLiQ Cash Account?",
  "How can you add money into CLiQ Cash Account?",
  "Where can I use my CLiQ Cash Balance?",
  "How do I use CLiQ Cash to buy items on Tata CLiQ App/Website?",
  "Can I redeem CLiQ Cash to Cash?",
  "Can I buy items on other websites/stores with CLiQ Cash?",
  "Do I need to have an account on Tata CLiQ App/Website to use CLiQ Cash?",
  "How do I check balance in my CLiQ Cash Account?",
  "Can I transfer my CLiQ Cash to another Tata CLiQ Account?",
  "Can my CLiQ Cash account be suspended/closed?",
  "What happens to my CLiQ Cash account if I Uninstall the Tata CLiQ App?",
  "What happens to my CLiQ Cash if I don't use Tata CLiQ App for over 1 year?",
  "What happens if I return the Items which I have bought with CLiQ Cash?",
  "Can I pay for an Item partially from CLiQ Cash and Partially from other payment options?",
  "Can I use partial CLiQ Cash amount to pay for my Product?",
  "Can I decide to not pay through CLiQ Cash, even though I might have amount available?",
  "Is there a validity of my CLiQ Cash account?",
  "What are the benefits of taking refund to CLiQ Cash Account?",
  "What Payment Methods can I use to top up my CLiQ Cash Account?",
];

export default function CliqCashFaqPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="cliq-cash-faq-page">

      {/* FAQ LIST */}
      <section className="cliq-cash-faq-list">

        {faqQuestions.map((question, index) => (
          <div className="cliq-cash-faq-item" key={index}>

            <button
              type="button"
              className="cliq-cash-faq-question"
              aria-expanded={openFaq === index}
              onClick={() =>
                setOpenFaq(openFaq === index ? null : index)
              }
            >
              <span>{question}</span>

              <span className="cliq-cash-faq-arrow">
                {openFaq === index ? "−" : "+"}
              </span>
            </button>

            {openFaq === index && (
              <div className="cliq-cash-faq-answer">
                Please refer to the applicable Tata CLiQ Cash
                terms and conditions for the details of this topic.
              </div>
            )}

          </div>
        ))}

      </section>

      {/* FAQ TITLE SECTION */}
      <section className="cliq-cash-faq-title">
        <h1>CLiQ Cash FAQs</h1>
      </section>

      {/* DIVIDER */}
      <div className="cliq-cash-faq-divider" />

      {/* BOTTOM INFORMATION CARDS */}
      <section className="cliq-cash-faq-footer">

        <Link
          to="/terms/contactus"
          className="cliq-cash-footer-card"
        >
          <Phone />
          <span>Contact us</span>
        </Link>

        <Link
          to="/about-us"
          className="cliq-cash-footer-card"
        >
          <BriefcaseBusiness />
          <span>About us</span>
        </Link>

        <Link
          to="/support/tickets"
          className="cliq-cash-footer-card"
        >
          <Headset />
          <span>Customer care</span>
        </Link>

      </section>

    </main>
  );
}
