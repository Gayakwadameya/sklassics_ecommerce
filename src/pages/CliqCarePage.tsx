
import { useEffect, useRef, useState } from "react";
import "../styles/cliq-care.css";
import {
  ShoppingBag,
  Percent,
  Wallet,
  ClipboardList,
  UserRound,
  Truck,
  ShoppingCart,
  PackageCheck,
  BookOpen,
  CreditCard,
  Headset,
  Globe,
  Tag,
  Box,
} from "lucide-react";
import { Link } from "react-router-dom";

const helpTopics = [
  { icon: ShoppingBag, title: "Shopping", description: "Place order, payment types, delivery modes, etc." },
  { icon: Percent, title: "Offers & Promotions", description: "Deals & offers, redeem offer & coupon, etc." },
  { icon: Wallet, title: "Payments", description: "Payment options, CoD, UPI, EMI options, etc." },
  { icon: ClipboardList, title: "Orders", description: "Manage your orders, order status, etc." },
  { icon: UserRound, title: "Manage Your Account", description: "Create account, password reset, etc." },
  { icon: Truck, title: "Shipping & Delivery", description: "Track order, shipping charge, delivery issues, etc." },
  { icon: ShoppingCart, title: "Cancellation", description: "Order cancellation, refund status, etc." },
  { icon: PackageCheck, title: "Returns & Refunds", description: "Return product, return pickup, refund modes, etc." },
  { icon: BookOpen, title: "Installation & Warranty", description: "Product warranty, product installation, etc." },
  { icon: CreditCard, title: "CLiQ Cash", description: "Redeem gift cards, manage CLiQ points, etc." },
];

const faqData: Record<string, string[]> = {
  Shopping: [
    "Why do I see different prices for the same product?",
    "What does the term pre-order mean?",
    "Can I cancel a pre-ordered item?",
    "How do I know if a product will fit me?",
    "Can you notify me once a product is back in stock?",
    "My shipping address and billing address may be different. Will that be a problem?",
    "What are the modes of delivery available?",
    "How do I find out if Tata CLiQ delivers to my location?",
    "How do I find out about delivery charges?",
    "Will all brand/sellers on Tata CLiQ ship to the area I live in?",
    "Why does the delivery time vary from brand/seller to brand/seller?",
    "Do you deliver internationally?",
    "Can I request different items from my bag to be delivered separately?",
    "My schedule is fully booked. Can I choose a specific date and time for delivery?",
    "Can I choose a specific date and time to collect a Tata CLiQ order from the store?",
    "Why is the Cash on Delivery (COD) payment option not available at my location?",
    "How do I place an order?",
  ],

  "Offers & Promotions": [
    "How do I find the best deals on Tata CLiQ?",
    "Are there any offers for new customers?",
    "Do I get any loyalty points for shopping on Tata CLiQ?",
    "How do I redeem a coupon?",
    "Why am I unable to redeem my coupon?",
  ],

  Payments: [
    "What is Tata Pay Later?",
    "What are the benefits of Tata Pay Later?",
    "Who are the lending partners of Tata Pay Later?",
    "How can I register myself for Tata Pay Later?",
    "What if I lose my internet connection and drop off during registration?",
    "What documents I need to apply for Tata Pay Later?",
    "My bank is not there in list of banks for setting up auto debit eNACH",
    "What are the eligibility criteria to apply for Tata Pay Later?",
    "Will I get refund of the money deducted during eNACH setup?",
    "My request got rejected, when can I reapply to get the limit?",
    "How do I use Tata Pay Later for carrying out a purchase?",
    "How do I delink or unlink Tata Pay Later from Tata CLiQ payment page?",
    "Will I be required to put OTP every time to complete the transaction?",
    "I am not able to see Tata Pay Later as an option during the checkout",
    "How can I check my available limit & other transaction details?",
    "Can I purchase product worth more than my available limit?",
    "I did a transaction which got failed, but my limit is blocked. By when should I expect reinstatement of my limit?",
    "Can I use NeuCoins and other applicable offers while doing payment with Tata Pay Later?",
    "Will I get NeuCoins for doing transaction using Tata Pay Later?",
    "I have not made this transaction, but it is showing in my Tata Pay Later dashboard. What should I do?",
    "My limit is deducted but order is not placed.",
    "How does the transaction get adjusted if my order is cancelled, returned or not fulfilled?",
    "When is the due date to pay my dues?",
    "How can I pay my dues?",
    "What happens if my dues remain unpaid?",
    "Will there be any charges if I do not clear dues on time?",
    "I am not able to pay back total due amount, can I clear my dues partially?",
    "How much time does it take to reflect repayment made in my account statement?",
    "Will I get any communication regarding due amount?",
    "What will happen if I have paid funds twice, through auto debit from bank account and manually from the app?",
    "How can I get the limit upgraded?",
    "How can I cancel Tata Pay Later limit?",
    "What are the reasons for blocking of Tata Pay Later limit?",
    "What all account information is accessible to me through Tata Pay Later dashboard?",
    "Is my data shared with anyone?",
    "What is the key fact statement and where can I see it and will I get it on email?",
    "What is the process to delete or revoke my consent for data stored at Tata Pay Later?",
    "What is an EMI payment option?",
    "How do I know if my order is eligible for an EMI?",
    "How do I know if the EMI payment process was successful?",
    "What happens if I cancel an order that is paid for using the EMI option?",
    "What are the payments modes available on Tata CLiQ?",
    "How does the COD payment option work?",
    "How do I save my card details so that I can check out quickly?",
    "How do I remove my saved card details?",
    "I got charged for my order but I haven't received an order confirmation mail or SMS. What should I do?",
    "How many cards can I save to my Tata CLiQ account?",
    "I typed an incorrect number while adding my card. How do I correct it?",
    "What is the Save Card feature?",
    "I received a message that says payment is pending. What does this mean?",
    "I got a message saying Payment has timed out.",
    "Is it safe to use my credit/debit card?",
    "What card information does Tata CLiQ store?",
    "How does Tata CLiQ prevent card fraud?",
    "Where do I find interest rates for credit card EMI plans?",
    "Can I pay with any credit card?",
    "Can I use a saved card to make an EMI payment?",
    "Can I use any debit card to pay for my order?",
    "Can I use the Cash on Delivery payment option for every product I buy on Tata CLiQ?",
    "Can I pay for my purchases on the app using my credit/debit cards or Netbanking?",
    "How do I find the 3D Secure password for my credit/debit card?",
    "What steps I have to follow to use UPI on Tata CLiQ site?",
    "What happens if I enter wrong UPI-PIN during a transaction?",
    "What happens if I forget my UPI pin?",
    "Why is my UPI transaction failing?",
    "I have paid for my UPI transaction but not received anything. Why is that?",
    "What if my account is debited but the UPI transaction does not go through?",
    "Can I put a stop payment request for funds transferred by UPI?",
    "Will you ever auto-deduct payments from my account for UPI?",
    "My UPI transaction has failed but my bank account has been debited.",
    "I've changed my mobile number in my phone. Do I need to set up UPI ID again?",
    "How do I delete my UPI ID?",
    "What is tokenization?",
    "What are the benefits of Tokenization?",
    "Who will tokenize my cards?",
    "Is it mandatory to tokenize a card?",
    "How can I tokenize my previously saved cards?",
    "Which of my cards can be tokenized as per new RBI guidelines?",
    "How do I provide my consent to tokenize the card?",
    "Do I need to provide consent separately for each card?",
    "My card is also stored in other accounts of my friend or family member. Do they also need to tokenize the card again as per RBI guidelines?",
    "Do I need to pay any charges for tokenizing my card?",
    "I gave consent and OTP to tokenize my card, but my card was not tokenized?",
    "How can I remove my tokenized card?",
  ],

  Orders: [
    "I cannot see my order in the ‘My Orders’ section",
    "When will my order arrive?",
    "I want to know where my package is. How can I track my order?",
    "How can I modify an order that I’ve already placed?",
    "Can I change the delivery address after I’ve placed my order?",
    "Is my order confirmed? Where can I find confirmation details?",
    "All these order statuses are confusing. What do they mean?",
    "How quickly can I get my order delivered?",
    "Why is the status on the logistics company's website different from the status shown in My Orders?",
    "What if my package is opened/tampered with?",
  ],

  "Manage Your Account": [
    "Do I need a Tata CLiQ account to be able to shop?",
    "How can I create an account?",
    "Is my personal information kept private?",
    "I forgot my password. How do I reset it?",
    "How can I change the password for my Tata CLiQ account?",
    "Can I revoke my decision to delete the account?",
    "Can I create another account on CLiQ in the future?",
    "What will happen to my current orders if I submit a request to delete my account?",
    "What will happen to my past orders after my account is deleted?",
    "Can I place orders after requesting account deletion?",
    "Can I get notifications about ongoing offers / discounts after account deletion?",
    "Can I get invoices for my orders after deletion?",
    "Can I return a product after deleting my account?",
    "Can I redeem my CLiQ Cash to Cash?",
    "Can I transfer my CLiQ cash to another Tata CLiQ account?",
    "Can I transfer my CLiQ cash to Tata Neu account?",
    "What happens to my CLiQ Cash on deleting the account?",
    "Can I use my NeuCoins if my account is deleted?",
    "Can I use the same contact details to register again?",
    "Can I view my NeuCoins if I create a new account?",
    "What happens to my product reviews after my account is deleted?",
  ],

  "Shipping & Delivery": [
    "My order is late. What should I do?",
    "I missed my delivery. What happens now?",
    "The order status says Delivered, but I haven’t received my order.",
    "Can I choose a specific date and time for delivery?",
    "Can I choose a specific time & date for collecting a QuiQ PiQ order from the store?",
    "When will I get my order if it says Out for Delivery?",
    "Will I be charged a shipping fee?",
    "What should I do if my order is confirmed but hasn't been shipped yet?",
    "Can I accept the shipment after opening and checking the contents inside?",
    "My order has reached the nearest delivery hub, but isn't it out for delivery yet. Why?",
    "Why can't I track my order even though it has been shipped?",
    "How will my order be delivered?",
    "I would like additional customised work done during the installation process. Who will bear the charges?",
    "There is no seal on the warranty card I received. How will I claim my warranty?",
    "I lost my warranty card/I did not receive a warranty card. What should I do?",
    "Why did I receive only part of my order?",
    "I paid for an Express Delivery, but my order didn't reach in the promised time. Now what?",
    "Can products from different brands/sellers be delivered together?",
    "What happens if my order remains undelivered?",
    "I got a call from the logistics partner asking me to collect my order. What should I do?",
    "Will the logistics partner call me before delivering my order?",
    "I was asked to pay an excess amount by the logistics company. What should I do?",
    "Do I get the option to check the contents of the package before accepting the delivery?",
    "Can I pay by card upon delivery?",
  ],

  Cancellation: [
    "How can I cancel my order?",
    "When can I cancel my order?",
    "Can I cancel only part of my order?",
    "Why do I see a disabled cancel link?",
    "How will I get my refund when I cancel an order?",
    "Will I get the complete refund for the order I’ve cancelled?",
    "What should I do if I don’t get my refund in the promised time?",
    "This is not what I ordered. How do I replace it?",
    "Why was my order cancelled by Tata CLiQ FASHION?",
  ],

  "Returns & Refunds": [
    "What is the Processing Fee?",
    "What are the components of the Processing Fee?",
    "Why am I supposed to pay a shipping fee?",
    "Why am I supposed to pay a platform fee?",
    "Why am I supposed to pay a packaging fee?",
    "Will I get a full refund or only a partial amount in case of a return/cancellation?",
    "I haven't received my delivery. Why hasn't the entire refund amount been issued?",
    "How can I initiate a return?",
    "What is the time period within which I can return a product?",
    "When are returns not possible?",
    "How should I pack my product for return?",
    "Can I get a replacement for the product I've ordered?",
    "Can I return a part of my order?",
    "When returning a product, do I have to return the free gift that came with it?",
    "The free gift I received is damaged/not working. What should I do?",
    "What is the pick-up process for the return of a product?",
    "Can I cancel my return request and choose to keep the product?",
    "How do I track the status of a product I have returned?",
    "I have received my order, but I can't see an option to initiate a return. What should I do?",
    "Why was my return request rejected?",
    "This is not what I ordered. How do I replace it?",
    "When are refunds possible?",
    "What is the mode of payment for refunds?",
    "What details do you need to wire-transfer the refunded amount?",
    "Can I change the mode of payment for my refund?",
    "How will I know that my refund has been initiated?",
    "I still haven't received my refund. Why?",
    "I have purchased a product using Net banking, Credit Card, Debit Card, or COD. Can I opt for a refund in the form of CLiQ Cash while initiating the return?",
    "My order was placed partially using CLiQ Cash and another payment option. Can I get my full refund in CLiQ Cash?",
    "I have selected CLiQ Cash as my mode of refund while requesting a return. When will the refund reflect in my CLiQ Cash wallet?",
    "While initiating the return, I opted for a CLiQ Cash refund. Can I change it to a bank refund option?",
    "Will the shipping charges be refunded if I cancel my order?",
    "Will the shipping charges be refunded if I return my order?",
  ],

  "Installation & Warranty": [
    "Should I call Tata CLiQ Care for installation once my product is delivered?",
    "Will my product be installed by the brand or Tata CLiQ?",
    "What should I do if a service centre denies my request to repair the product?",
    "Will my product warranty be affected if my appliance is installed by a local vendor?",
    "Is installation offered on all products?",
    "Will I be charged for installation?",
    "What if the appliance I received is defective?",
    "What products are classified as large appliance?",
    "What is your return policy for large appliances?",
    "Will a wall mount be included in the box if I buy a TV?",
    "Tell me more about the extended warranty.",
    "I would like additional customised work done during the installation process. Who will bear the charges?",
    "There is no seal on the warranty card I received. How will I claim my warranty?",
    "I lost my warranty card/I did not receive a warranty card. What should I do?",
  ],

  "CLiQ Cash": [
    "Should I call Tata CLiQ Care for installation once my product is delivered?",
    "Will my product be installed by the brand or Tata CLiQ?",
    "What should I do if a service centre denies my request to repair the product?",
    "Will my product warranty be affected if my appliance is installed by a local vendor?",
    "Is installation offered on all products?",
    "Will I be charged for installation?",
    "What if the appliance I received is defective?",
    "What products are classified as large appliance?",
    "What is your return policy for large appliances?",
    "Will a wall mount be included in the box if I buy a TV?",
    "Tell me more about the extended warranty.",
    "I would like additional customised work done during the installation process. Who will bear the charges?",
    "There is no seal on the warranty card I received. How will I claim my warranty?",
    "I lost my warranty card/I did not receive a warranty card. What should I do?",
  ],
};

const faqAnswers: Record<string, string[]> = {
  Shopping: [
    "We are a marketplace and give multiple brands and sellers a platform to list their products. This is why you may see different prices for the same product. To see the best price available, click the Buy Now button.",
    "At times, we're able to give you the chance to buy a much-wanted product before it is available in the market. This is when we list the product for pre-order, so you can pre-book and pay for it in advance. The product will be shipped by the brand or seller soon after the official launch.",
    "You can cancel your order until the seller process it. To cancel your order, visit My Orders in the My Account section. However, please check for specific terms and conditions at the time of pre-ordering.",
    "Please refer to the size guide provided; you can view size specifications and select the right product for you.",
    "As the the inventory is refreshed at intervals, we would suggest that you add the product you want to purchase to your wish list and check in on it from time to time.",
    "Not at all. You can choose to have separate shipping and billing addresses. Our team will deliver the order to your shipping address.",
    "We offer 3 delivery modes Standard Delivery: Delivered in 3-6 business days. Express Delivery: Delivered in 1-2 business days. QUiQ PiQ: Order online & collect from store in 1-2 business days. The delivery options available to you will depend on your PIN code, as well as the product you choose to buy and the brand/brand/seller's policies.",
    // "Not at all. You can choose to have separate shipping and billing addresses. Our team will deliver the order to your shipping address.",
    "When you enter your PIN code while placing your order, we will instantly be able to tell you if we can deliver to your location.",
    "Delivery charges, where applicable, will be added to your total at Checkout.",
    "Whether a brand/seller can ship to your area or not depends on the brand/seller’s capability to service your area through self or partner logistics networks, and legal restrictions, if any. brand/sellers may choose to not service certain areas based on their business policies or discretion",
    "The delivery time depends upon the availability of the product purchased, and the handling time for the brand/seller and logistics partner.",
    "We don’t deliver internationally at the moment. Right now, you can place your orders from anywhere in the world as long as the shipping address is in India.",
    "Unfortunately, at the moment we can’t ship different products in the same bag to separate addresses. We hope we can make this happen for you soon.",
    "We always show you the estimated delivery date for all the items in your shopping bag. We advise you to place your order keeping in mind when they will be delivered, and if that works for you. Unfortunately, you can’t choose a specific date and time for delivery on Tata CLiQ right now. But soon, maybe.",
    "We offer a 7-day window within which to collect the product from the store; this starts from the date the product has been made available in-store.",
    "The Cash on Delivery (COD) payment option is only available if the logistics partner delivering to your location offers the option. You can check if this payment option is available to you at Checkout. Please note that logistics companies also place limits on the amount you can pay through cash on delivery based on the destination, and your order could have exceeded this limit.",
    "To place an order, please follow these steps:1. Select the product you want to buy and check availability and delivery options at your preferred PIN code. If you are buying clothes or shoes please select the desired size.2. Add products to your bag and then click on the Buy Now button.3. If this is the first time you are shopping with us, add a delivery address; if you've shopped with us before, select a saved address.4. Use a preferred payment mode and confirm the order.",

  ],
};

const otherIssues = [
  { icon: Box, title: "Product related" },
  { icon: Globe, title: "Website related" },
  { icon: ShoppingCart, title: "Selling" },
  { icon: ShoppingBag, title: "Buying" },
  { icon: Tag, title: "Promotions & Offers" },
  { icon: CreditCard, title: "EGV / CLiQ Point" },
];

export default function CliqCarePage() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);
  const faqContentRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!selectedTopic) return;

    requestAnimationFrame(() => {
      faqContentRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [selectedTopic]);

  const selectTopic = (topic: string) => {
    setSelectedTopic(topic);
    setActiveQuestion(null);
  };

  return (
    <main className="cliq-care-page">
      <div className="cliq-care-layout">

        {/* LEFT HELP TOPICS SIDEBAR */}
        <aside className="cliq-care-sidebar">
          <h2>All Help Topics</h2>

          <div className="cliq-care-topic-list">
            {helpTopics.map((topic) => {
              const Icon = topic.icon;
              const active = selectedTopic === topic.title;

              return (
                <button
                  type="button"
                  key={topic.title}
                  onClick={() => selectTopic(topic.title)}
                  className={`cliq-care-topic ${active ? "active" : ""}`}
                >
                  <Icon className="cliq-care-topic-icon" />

                  <span>
                    <strong>{topic.title}</strong>
                    <small>{topic.description}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <section className="cliq-care-main">
          {selectedTopic ? (
            <section className="cliq-care-faq-panel" ref={faqContentRef}>
              <div className="cliq-care-faq-header">
                <h2>All Help Topics</h2>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopic(null);
                    setActiveQuestion(null);
                  }}
                >
                  Go Back to Previous Page
                </button>
              </div>

              <div className="cliq-care-faq-body">
                <h3>
                  {selectedTopic}
                  <span>
                    {" "}
                    (Browse all help topics related to {selectedTopic})
                  </span>
                </h3>

                <div className="cliq-care-faq-list">
                  {(faqData[selectedTopic] || []).map((question, index) => (
                    <div
                      className="cliq-care-faq-item"
                      key={`${selectedTopic}-${index}`}
                    >
                      <button
                        type="button"
                        className="cliq-care-faq-question"
                        aria-expanded={activeQuestion === index}
                        onClick={() =>
                          setActiveQuestion(
                            activeQuestion === index ? null : index
                          )
                        }
                      >
                        {question}
                      </button>

                      {activeQuestion === index && (
                        <div className="cliq-care-faq-answer">
                          <p>
                            {faqAnswers[selectedTopic]?.[index] ||
                              "For assistance with this question, please contact Tata CLiQ Care through the support options available on your account."}
                          </p>

                          <div className="cliq-care-helpful">
                            <div>
                              <strong>Was this helpful?</strong>
                              <p>Let us know. We're here to help!</p>
                            </div>

                            <div className="cliq-care-helpful-actions">
                              <button type="button">Yes</button>
                              <button type="button">No</button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : (
            <>
              <section className="cliq-care-hero">
                <div className="cliq-care-hero-text">
                  <h1>CLiQ Care</h1>
                  <p>
                    Your one stop solution center. We are happy to help you.
                  </p>
                </div>

                <div className="cliq-care-agent-art">
                  <div className="cliq-care-agent-circle">
                    <Headset size={76} strokeWidth={1.2} />
                  </div>
                </div>
              </section>

              <section className="cliq-care-orders">
                <div className="cliq-care-orders-art">
                  <div className="cliq-care-phone">
                    <ShoppingBag size={45} strokeWidth={1.4} />
                  </div>
                </div>

                <h2>Need help with recent orders?</h2>
                <p>
                  You have to login to TATA CLiQ app in order
                  <br />
                  to view your recent orders.
                </p>

                <Link to="/react/login" className="cliq-care-login">
                  LOGIN NOW
                </Link>
              </section>

              <section className="cliq-care-other-issues">
                <h2>Other Issues</h2>

                <div className="cliq-care-issue-grid">
                  {otherIssues.map((issue) => {
                    const Icon = issue.icon;

                    return (
                      <button
                        type="button"
                        className="cliq-care-issue-card"
                        key={issue.title}
                        onClick={() => selectTopic(issue.title)}
                      >
                        <span className="cliq-care-issue-icon">
                          <Icon size={36} strokeWidth={1.5} />
                        </span>
                        <span>{issue.title}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          )}
        </section>
      </div>
    </main>
  );
}