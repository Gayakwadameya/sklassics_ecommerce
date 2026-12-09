
import { Link } from "react-router-dom";
import { Phone, UserRound, Headset } from "lucide-react";
import "../styles/cliq-about.css";

export default function CliqAboutPage() {
  return (
    <main className="cliq-about-page">
      <section className="cliq-about-content">
        <h2>We’re a Movement Beyond Style</h2>

        <p>
          Tata CLiQ Fashion is more than just an e-commerce platform – it
          stands at the intersection of style, individuality, and impact.
          In a world where trends constantly shift, we remain grounded,
          empowering you to define your own narrative. Our aim is to create
          a space where fashion is not just worn but lived – where every
          click brings you closer to expressing your true self.
        </p>

        <h3>Our Vision</h3>
        <p>
          We aim to revolutionize fashion by building a platform where
          everyone can find their voice, identity, and tribe. We believe
          in the power of individuality, the beauty of diversity, and
          the importance of responsible fashion. Our vision is an
          inclusive future where style is more than an outward impression –
          it is an expression of who you truly are.
        </p>

        <h3 className="cliq-about-spaced">Best in Stores</h3>
        <p>
          Discover curated collections tailored to every style and need.
        </p>

        <ul>
          <li>
            CLiQ Drip: Capture everyone’s attention with our Gen Z edit,
            where fashion meets street style.
          </li>
          <li>
            Sneaker Store: Give your look a slick finish with our latest
            drops of hypebeast-approved kicks.
          </li>
          <li>
            Indie Finds Store: Discover handpicked pieces from homegrown
            brands, blending tradition with modern sensibility.
          </li>
          <li>
            Lingerie Store: Redefine confidence with a collection designed
            to flatter every curve.
          </li>
          <li>
            Tata CLiQ Palette: Explore a curated selection of skincare,
            makeup, and wellness essentials to put your best face forward.
          </li>
        </ul>

        <h3 className="cliq-about-spaced">Endless Options, Now Yours</h3>
        <p>
          Explore over 6,000 brands and a wide array of styles, making it
          effortless to find something for every mood, occasion, and moment.
        </p>

        <h3 className="cliq-about-spaced">
          The e-Stylist: Your Fashion Guide
        </h3>
        <p>
          Be inspired by The e-Stylist, your digital fashion companion.
          Dive into:
        </p>

        <ul>
          <li>
            Trend Reports: Stay updated on what’s in and what’s next.
          </li>
          <li>
            How-to-Style Playbooks: Build your wardrobe with practical
            styling advice.
          </li>
          <li>
            Care & Maintenance Guides: Keep your wardrobe timeless with
            expert tips.
          </li>
          <li>
            Curated Shopping Lists: Explore trendy collections tailored
            to your personal style.
          </li>
        </ul>

        <h3>An Effortless Shopping Journey</h3>
        <p className="cliq-about-last">
          Navigate seamlessly with curated category and brand pages
          designed to deliver a trend-driven experience every time.
          Our goal is simple: to help you discover your perfect style
          with ease.
        </p>
      </section>

      <div className="cliq-about-divider" />

      <section className="cliq-about-support">
        <Link to="/terms/contactus" className="cliq-about-support-card">
          <Phone />
          <span>Contact us</span>
        </Link>

        <Link to="/terms/aboutus" className="cliq-about-support-card">
          <UserRound />
          <span>About us</span>
        </Link>

        <Link to="/terms/contactus" className="cliq-about-support-card">
          <Headset />
          <span>Customer care</span>
        </Link>
      </section>
    </main>
  );
}
