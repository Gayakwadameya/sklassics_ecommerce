
import {
  CreditCard,
  Wallet,
  Clock,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/payment-details-page.css";

export default function PaymentDetailsPage() {
  const paymentMethods = [
    {
      title: "Saved Cards",
      description: "No Saved Cards",
      icon: CreditCard,
    },
    {
      title: "UPI",
      description: "No saved UPIs available",
      icon: CreditCard,
    },
    {
      title: "Wallet",
      description: "No saved wallets available",
      icon: Wallet,
    },
    {
      title: "Pay Later",
      description: "No saved Pay Later methods available",
      icon: Clock,
    },
  ];

  return (
    <main className="payment-details-page">
      <div className="payment-details-layout">
        <aside className="payment-details-sidebar">
          <h3>Menu</h3>
          {[
            ["Wishlist", "/wishlist"],
            ["Order History", "/orders"],
            ["CLiQ Perks", "/my-account/cliq-perks/homepage"],
            ["Addresses", "/addresses"],
            ["Payment Modes", "/my-account/payment-details"],
            ["Coupons & Alerts", "/my-account/alerts"],
            ["Gift Card", "/gift-cards"],
            ["CLiQ Cash", "/my-account/cliq-cash"],
          ].map(([label, path]) => (
            <Link
              key={label}
              to={path}
              className={label === "Payment Modes" ? "active" : ""}
            >
              {label}
            </Link>
          ))}
        </aside>

        <section className="payment-details-content">
          <h2>Payment Modes</h2>

          {paymentMethods.map((method) => {
            const Icon = method.icon;

            return (
              <div className="payment-method-row" key={method.title}>
                <Icon size={30} strokeWidth={1.5} />
                <div>
                  <h3>{method.title}</h3>
                  <p>{method.description}</p>
                </div>
                <ChevronRight size={19} />
              </div>
            );
          })}
        </section>

        <aside className="payment-details-right">
          <div className="payment-user-card">
            <div className="payment-user-avatar">A</div>
            <h3>My Account</h3>
            <p>0.00 NeuCoins</p>
          </div>

          <div className="payment-rewards-card">
            <h3>You're a BRONZE Member</h3>
            <hr />
            <p>NeuCoins Balance</p>
            <strong>0.00</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
