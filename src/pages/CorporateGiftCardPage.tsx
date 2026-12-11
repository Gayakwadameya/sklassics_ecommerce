
// import "../styles/corporate-gift-card.css";
// import {
//   Award,
//   ChartNoAxesCombined,
//   Gift,
//   Network,
//   Ticket,
//   Mail,
//   Truck,
//   Boxes,
// } from "lucide-react";

// const benefits = [
//   {
//     title: "Instant Delivery",
//     description: "Buy your Gift Card seamlessly in one click",
//   },
//   {
//     title: "Easy to Use & Track",
//     description: "Use the gift card on more than 4500+ Brands and Luxury",
//   },
//   {
//     title: "Gifting Methods that work for You",
//     description: "Choose between Email, Physical or bulk delivery",
//   },
//   {
//     title: "Access to Shop from All Tata CLiQ Platforms",
//     description: "Tata CLiQ Fashion, Tata CLiQ Luxury and Tata CLiQ Palette",
//   },
//   {
//     title: "Access to Exclusive Discount",
//     description: "Get unbeatable discounts with bulk deals",
//   },
// ];

// const purposes = [
//   { icon: "medal", title: "Employee Rewards" },
//   { icon: "chart", title: "Sales Incentives" },
//   { icon: "gift", title: "Festive Gifting" },
//   { icon: "network", title: "Channel Gifting" },
//   { icon: "ticket", title: "Consumer Promotion" },
// ];

// const deliveryOptions = [
//   { icon: "mail", title: "Email Delivery" },
//   { icon: "truck", title: "Physical Delivery" },
//   { icon: "boxes", title: "Bulk Codes" },
// ];

// const brands = [
//   "RADO",
//   "YSL",
//   "EMPORIO ARMANI",
//   "FOREVERMARK",
//   "VERSACE",
//   "TOMMY HILFIGER",
//   "CALVIN KLEIN",
//   "MICHAEL KORS",
// ];

// export default function CorporateGiftCardPage() {
//   return (
//     <main className="corporate-gift-page">

//       {/* HERO BANNER */}
//       <section className="corporate-gift-hero">
//         <div className="corporate-hero-content">
//           <h1>GREAT GIFTS</h1>
//           <p>
//             Redefine your corporate gifting
//             <br />
//             with Tata CLiQ Fashion Gift Cards
//           </p>
//         </div>

//         <div className="corporate-hero-card">
//           <div className="corporate-card-brand">
//             TATA
//             <br />
//             CLiQ
//             <br />
//             FASHION
//           </div>

//           <div className="corporate-card-bottom">
//             <span>GIFT CARD</span>
//             <h2>A gift that CLiQs with you</h2>
//             <small>Issued by Qwikcilver</small>
//           </div>
//         </div>
//       </section>

//       {/* GIFT CARDS AND BENEFITS */}
//       <section className="corporate-main-grid">

//         <div className="corporate-card-gallery">

//           <div className="fashion-gift-card">
//             <div className="fashion-gift-card-brand">
//               TATA
//               <br />
//               CLiQ
//               <br />
//               FASHION
//             </div>

//             <div>
//               <span>GIFT CARD</span>
//               <h2>A gift that CLiQs with you</h2>
//               <small>Issued by Qwikcilver</small>
//             </div>
//           </div>

//           <div className="luxury-gift-card">
//             <div>
//               TATA
//               <br />
//               CLiQ LUXURY
//             </div>

//             <h2>GIFT CARD</h2>
//             <p>The perfect present, every time</p>
//             <small>Issued by pine labs</small>
//           </div>

//         </div>

//         <div className="corporate-benefits">
//           <h2>Benefits of Tata CLiQ Gift Card for Corporate</h2>

//           <div className="corporate-benefit-list">
//             {benefits.map((benefit, index) => (
//               <div className="corporate-benefit-item" key={benefit.title}>
//                 <span className="corporate-benefit-number">
//                   {index + 1}
//                 </span>

//                 <div>
//                   <h3>{benefit.title}</h3>
//                   <p>{benefit.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <a
//             href="/contact-us"
//             className="corporate-contact-button"
//           >
//             Contact Us
//           </a>
//         </div>

//       </section>

//       {/* CORPORATE GIFTING PURPOSES */}
//      <section className="corporate-purpose-section">
//   <h2>Tata CLiQ Gift Cards are a Perfect Choice For</h2>

//   <div className="corporate-purpose-grid">
//     <div className="corporate-purpose-item">
//       <Award />
//       <p>Employee Rewards</p>
//     </div>

//     <div className="corporate-purpose-item">
//       <ChartNoAxesCombined />
//       <p>Sales Incentives</p>
//     </div>

//     <div className="corporate-purpose-item">
//       <Gift />
//       <p>Festive Gifting</p>
//     </div>

//     <div className="corporate-purpose-item">
//       <Network />
//       <p>Channel Gifting</p>
//     </div>

//     <div className="corporate-purpose-item">
//       <Ticket />
//       <p>Consumer Promotion</p>
//     </div>
//   </div>
// </section>

//       {/* BRANDS */}
//       <section className="corporate-brands-section">
//         <h2>Brands We Offer</h2>

//         <div className="corporate-brands-track">
//           {brands.map((brand, index) => (
//             <div className="corporate-brand-box" key={`${brand}-${index}`}>
//               {brand}
//             </div>
//           ))}
//         </div>
//       </section>

//     </main>
//   );
// }


// import "../styles/corporate-gift-card.css";
import { useState } from "react";
import "../styles/corporate-gift-card.css";
import {
  Award,
  ChartNoAxesCombined,
  Gift,
  Network,
  Ticket,
  Mail,
  Truck,
  Boxes,
} from "lucide-react";

const benefits = [
  {
    title: "Instant Delivery",
    description: "Buy your Gift Card seamlessly in one click",
  },
  {
    title: "Easy to Use & Track",
    description: "Use the gift card on more than 4500+ Brands and Luxury",
  },
  {
    title: "Gifting Methods that work for You",
    description: "Choose between Email, Physical or bulk delivery",
  },
  {
    title: "Access to Shop from All Tata CLiQ Platforms",
    description:
      "Tata CLiQ Fashion, Tata CLiQ Luxury and Tata CLiQ Palette",
  },
  {
    title: "Access to Exclusive Discount",
    description: "Get unbeatable discounts with bulk deals",
  },
];

const brands = [
  "RADO",
  "YSL",
  "EMPORIO ARMANI",
  "FOREVERMARK",
  "VERSACE",
  "TOMMY HILFIGER",
  "CALVIN KLEIN",
  "MICHAEL KORS",
];

export default function CorporateGiftCardPage() {
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <main className="corporate-gift-page">

      {/* HERO BANNER */}
      <section className="corporate-gift-hero">

        <div className="corporate-hero-content">
          <h1>GREAT GIFTS</h1>

          <p>
            Redefine your corporate gifting
            <br />
            with Tata CLiQ Fashion Gift Cards
          </p>
        </div>

        <div className="corporate-hero-card">

          <div className="corporate-card-brand">
            TATA
            <br />
            CLiQ
            <br />
            FASHION
          </div>

          <div className="corporate-card-bottom">
            <span>GIFT CARD</span>
            <h2>A gift that CLiQs with you</h2>
            <small>Issued by Qwikcilver</small>
          </div>

        </div>

      </section>

      {/* GIFT CARDS AND BENEFITS */}
      <section className="corporate-main-grid">

        {/* GIFT CARD IMAGES */}
        <div className="corporate-card-gallery">

          <div className="fashion-gift-card">

            <div className="fashion-gift-card-brand">
              TATA
              <br />
              CLiQ
              <br />
              FASHION
            </div>

            <div>
              <span>GIFT CARD</span>
              <h2>A gift that CLiQs with you</h2>
              <small>Issued by Qwikcilver</small>
            </div>

          </div>

          <div className="luxury-gift-card">

            <div>
              TATA
              <br />
              CLiQ LUXURY
            </div>

            <h2>GIFT CARD</h2>

            <p>The perfect present, every time</p>

            <small>Issued by pine labs</small>

          </div>

        </div>

        {/* CORPORATE BENEFITS */}
        <div className="corporate-benefits">

          <h2>
            Benefits of Tata CLiQ Gift Card for Corporate
          </h2>

          <div className="corporate-benefit-list">

            {benefits.map((benefit, index) => (
              <div
                className="corporate-benefit-item"
                key={benefit.title}
              >

                <span className="corporate-benefit-number">
                  {index + 1}
                </span>

                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>

              </div>
            ))}

          </div>

          <button
  type="button"
  className="corporate-contact-button"
  onClick={() => setContactOpen(true)}
>
  Contact Us
</button>
        </div>

      </section>

      {/* CORPORATE GIFTING PURPOSES */}
      <section className="corporate-purpose-section">

        <h2>
          Tata CLiQ Gift Cards are a Perfect Choice For
        </h2>

        <div className="corporate-purpose-grid">

          <div className="corporate-purpose-item">
            <Award />
            <p>Employee Rewards</p>
          </div>

          <div className="corporate-purpose-item">
            <ChartNoAxesCombined />
            <p>Sales Incentives</p>
          </div>

          <div className="corporate-purpose-item">
            <Gift />
            <p>Festive Gifting</p>
          </div>

          <div className="corporate-purpose-item">
            <Network />
            <p>Channel Gifting</p>
          </div>

          <div className="corporate-purpose-item">
            <Ticket />
            <p>Consumer Promotion</p>
          </div>

        </div>

      </section>

      {/* GIFTING OPTIONS */}
      <section className="corporate-delivery-section">

        <h2>Gifting Options</h2>

        <div className="corporate-delivery-grid">

          <div className="corporate-delivery-item">
            <Mail />
            <p>Email Delivery</p>
          </div>

          <div className="corporate-delivery-item">
            <Truck />
            <p>Physical Delivery</p>
          </div>

          <div className="corporate-delivery-item">
            <Boxes />
            <p>Bulk Codes</p>
          </div>

        </div>

      </section>

      {/* BRANDS WE OFFER */}
      <section className="corporate-brands-section">

        <h2>Brands We Offer</h2>

        <div className="corporate-brands-track">

          {brands.map((brand, index) => (
            <div
              className="corporate-brand-box"
              key={`${brand}-${index}`}
            >
              {brand}
            </div>
          ))}

        </div>

      </section>
      {/* CORPORATE GIFT CARD ENQUIRY POPUP */}
{contactOpen && (
  <div
    className="corporate-enquiry-overlay"
    onClick={() => setContactOpen(false)}
  >
    <div
      className="corporate-enquiry-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="corporate-enquiry-title"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="corporate-enquiry-close"
        onClick={() => setContactOpen(false)}
        aria-label="Close popup"
      >
        ×
      </button>

      <h2 id="corporate-enquiry-title">
        Corporate Gift Card Enquiry
      </h2>

      <form
        className="corporate-enquiry-form"
        onSubmit={(event) => {
          event.preventDefault();
          alert("Your enquiry form has been submitted.");
          setContactOpen(false);
        }}
      >
        <input type="text" placeholder="Name" required />
        <input type="text" placeholder="Company Name" required />
        <input type="email" placeholder="Corporate Email" required />

        <div className="corporate-enquiry-phone">
          <span>+91</span>
          <input
            type="tel"
            placeholder="Mobile Number"
            pattern="[0-9]{10}"
            maxLength={10}
            required
          />
        </div>

        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  </div>
)}
    </main>
  );
}
