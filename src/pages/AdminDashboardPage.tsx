// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { loadAdminCatalog, loadAdminDashboard } from "../services/coreCommerceApi";
// import { loadAdminOrders, type StoreOrder, type StoreOrderSummary } from "../services/adminOrdersApi";
// import "../styles/admin-ecommerce.css";

// type DashboardNumbers = { products: number; categories: number; customers: number };
// const initialTotals: DashboardNumbers = { products: 0, categories: 0, customers: 0 };
// const initialSummary: StoreOrderSummary = { total: 0, new_count: 0, active: 0, delivered: 0, cancelled: 0, payment_pending: 0 };
// const rupees = (value: unknown) => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
// const titleCase = (value: unknown) => String(value || "-").replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

// export function AdminDashboardPage() {
//   const navigate = useNavigate();
//   const [totals, setTotals] = useState(initialTotals);
//   const [summary, setSummary] = useState(initialSummary);
//   const [orders, setOrders] = useState<StoreOrder[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [supportTotals,setSupportTotals]=useState({open_complaints:0,new_enquiries:0});
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let active = true;
//     const refresh = async () => {
//       try {
//         const [data, catalogue, orderData] = await Promise.all([
//           loadAdminDashboard(), loadAdminCatalog(), loadAdminOrders(),
//         ]);
//         if (!active) return;
//         setTotals({
//           products: Number(catalogue.summary?.item_count || 0),
//           categories: Number(catalogue.summary?.category_count || 0),
//           customers: Number(data.accounts?.filter(x => x.role === "user" && !x.is_deleted).length || data.account_summary?.users || 0),
//         });
//         setSummary(orderData.summary); setOrders(orderData.orders.slice(0, 8)); setError("");
//         try { const response = await fetch("/react/api/admin/support/summary",{credentials:"include",cache:"no-store"}); if (response.ok) {const support=await response.json();if(active&&support.success)setSupportTotals({open_complaints:Number(support.open_complaints||0),new_enquiries:Number(support.new_enquiries||0)});}} catch { /* Do not block order dashboard if support API is unavailable. */ }
//       } catch (err) {
//         if (active) {
//           const message = err instanceof Error ? err.message : "Unable to load admin dashboard";
//           if (/login|unauthori[sz]ed|authenticat/i.test(message)) navigate("/react/login?next=/admin", { replace: true });
//           else setError(message);
//         }
//       } finally { if (active) setLoading(false); }
//     };
//     void refresh();
//     const timer = window.setInterval(() => void refresh(), 25000);
//     return () => { active = false; window.clearInterval(timer); };
//   }, [navigate]);

//   return <main className="ec-react-page">
//     <div className="ec-react-heading"><div><span className="ec-react-eyebrow">Store administration</span><h1>Admin Dashboard</h1><p>Manage customer orders, products, categories and delivery availability from one place.</p></div>
//       <Link className="ec-react-primary" to="/admin/orders">Customer Orders {summary.new_count > 0 && <span className="ec-react-notification">{summary.new_count} new</span>}</Link>
//     </div>
//     {error && <div role="alert" className="ec-react-error">{error} <button onClick={() => window.location.reload()}>Retry</button></div>}
//     <nav className="ec-react-links" aria-label="Admin features">
//       <Link to="/admin/profile"><span>👤</span> My Profile</Link>
//       <Link to="/admin/orders"><span>📦</span> Customer Orders</Link>
//       <Link to="/admin/catalog"><span>🛍️</span> Manage Products</Link>
//       <Link to="/admin/catalog/categories/new"><span>📁</span> Create Category</Link>
//       <Link to="/admin/customers"><span>👤</span> Customers</Link>
//       <Link to="/admin/complaints"><span>📨</span> Complaints {supportTotals.open_complaints>0&&`(${supportTotals.open_complaints})`}</Link>
//       <Link to="/admin/enquiries"><span>✉️</span> Contact Enquiries {supportTotals.new_enquiries>0&&`(${supportTotals.new_enquiries})`}</Link>
//       <Link to="/admin/offers"><span>🏷️</span> Product & Category Offers</Link>
//       <Link to="/admin/offers?tab=coupons"><span>🎟️</span> Coupon Management</Link>
//       <Link to="/admin/service-areas"><span>📍</span> Delivery Area Rules</Link>
//       <Link to="/admin/delivery-pricing"><span>🚚</span> Delivery Charges</Link>
//       <Link to="/admin/payment-transactions"><span>💳</span> Payment Transactions</Link>
//     </nav>
//     <section className="ec-react-stats" aria-label="Store summary">
//       {[
//         ["New Orders", summary.new_count], ["Orders In Progress", summary.active], ["Delivered", summary.delivered],
//         ["All Orders", summary.total], ["Active Complaints",supportTotals.open_complaints],["New Enquiries",supportTotals.new_enquiries], ["Categories", totals.categories], ["Products", totals.products], ["Customers", totals.customers],
//       ].map(([label, value]) => <article key={label}><strong>{loading ? "…" : value}</strong><span>{label}</span></article>)}
//     </section>
//     <section className="ec-react-panel"><div className="ec-react-panel-title"><h2>Latest Customer Orders</h2><Link to="/admin/orders">See all orders</Link></div>
//       {orders.length ? <div className="ec-react-table-scroll"><table><thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th><th>Created</th><th></th></tr></thead>
//       <tbody>{orders.map(order => <tr key={order.id}><td><strong>{order.order_number || order.id.slice(0, 8)}</strong>{!order.admin_seen_at && order.status === "placed" && <span className="ec-react-new">New</span>}</td><td>{order.customer_name || order.user_email}</td><td>{rupees(order.total)}</td><td>{titleCase(order.payment_status)}</td><td><span className="ec-react-pill">{titleCase(order.status)}</span></td><td>{new Date(order.created_at).toLocaleString("en-IN")}</td><td><Link to="/admin/orders">Manage</Link></td></tr>)}</tbody></table></div> : <div className="ec-react-empty">{loading ? "Loading orders…" : "New customer orders will appear here automatically."}</div>}
//     </section>
//   </main>;
// }




import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  loadAdminCatalog,
  loadAdminDashboard,
} from "../services/coreCommerceApi";

import {
  loadAdminOrders,
  type StoreOrder,
  type StoreOrderSummary,
} from "../services/adminOrdersApi";

import "../styles/admin-ecommerce.css";

type DashboardNumbers = {
  products: number;
  categories: number;
  customers: number;
};

const initialTotals: DashboardNumbers = {
  products: 0,
  categories: 0,
  customers: 0,
};

const initialSummary: StoreOrderSummary = {
  total: 0,
  new_count: 0,
  active: 0,
  delivered: 0,
  cancelled: 0,
  payment_pending: 0,
};

const rupees = (value: unknown) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const titleCase = (value: unknown) =>
  String(value || "-")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());


export function AdminDashboardPage() {
  const navigate = useNavigate();

  const [totals, setTotals] = useState(initialTotals);
  const [summary, setSummary] = useState(initialSummary);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const [supportTotals, setSupportTotals] = useState({
    open_complaints: 0,
    new_enquiries: 0,
  });

  const [error, setError] = useState("");


  // LOAD DASHBOARD DATA
  useEffect(() => {
    let active = true;

    const refresh = async () => {
      try {
        const [data, catalogue, orderData] = await Promise.all([
          loadAdminDashboard(),
          loadAdminCatalog(),
          loadAdminOrders(),
        ]);

        if (!active) return;

        setTotals({
          products: Number(catalogue.summary?.item_count || 0),
          categories: Number(catalogue.summary?.category_count || 0),
          customers: Number(
            data.accounts?.filter(
              (x) => x.role === "user" && !x.is_deleted
            ).length ||
              data.account_summary?.users ||
              0
          ),
        });

        setSummary(orderData.summary);
        setOrders(orderData.orders.slice(0, 8));
        setError("");

        // SUPPORT SUMMARY
        try {
          const response = await fetch(
            "/react/api/admin/support/summary",
            {
              credentials: "include",
              cache: "no-store",
            }
          );

          if (response.ok) {
            const support = await response.json();

            if (active && support.success) {
              setSupportTotals({
                open_complaints: Number(
                  support.open_complaints || 0
                ),
                new_enquiries: Number(
                  support.new_enquiries || 0
                ),
              });
            }
          }
        } catch {
          // Support data should not block the dashboard.
        }

      } catch (err) {
        if (active) {
          const message =
            err instanceof Error
              ? err.message
              : "Unable to load admin dashboard";

          if (/login|unauthori[sz]ed|authenticat/i.test(message)) {
            navigate("/react/login?next=/admin", {
              replace: true,
            });
          } else {
            setError(message);
          }
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void refresh();

    // Refresh every 25 seconds
    const timer = window.setInterval(
      () => void refresh(),
      25000
    );

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [navigate]);


  // DASHBOARD STATISTICS
  const stats = [
    {
      label: "Total Orders",
      value: summary.total,
      icon: "🛒",
      color: "gold",
    },
    {
      label: "Products",
      value: totals.products,
      icon: "◇",
      color: "purple",
    },
    {
      label: "Categories",
      value: totals.categories,
      icon: "▦",
      color: "pink",
    },
    {
      label: "Customers",
      value: totals.customers,
      icon: "♙",
      color: "green",
    },
    {
      label: "New Orders",
      value: summary.new_count,
      icon: "✦",
      color: "gold",
    },
    {
      label: "Orders In Progress",
      value: summary.active,
      icon: "◷",
      color: "purple",
    },
    {
      label: "Delivered Orders",
      value: summary.delivered,
      icon: "✓",
      color: "green",
    },
    {
      label: "Active Complaints",
      value: supportTotals.open_complaints,
      icon: "⚠",
      color: "red",
    },
  ];


  return (
    <div>

      {/* PAGE HEADING */}
      <section className="ra-admin-welcome">
        <div>
          <span className="ra-admin-eyebrow">
            STORE ADMINISTRATION
          </span>

          <h1>Admin Dashboard</h1>

          <p>
            Manage customer orders, products, categories and delivery
            availability from one place.
          </p>
        </div>

        <Link
          to="/admin/orders"
          className="ra-admin-gold-button"
        >
          View Customer Orders <span>→</span>
        </Link>
      </section>


      {/* ERROR MESSAGE */}
      {error && (
        <div role="alert" className="ec-react-error">
          {error}

          <button onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      )}


      {/* QUICK SHORTCUTS */}
      <section className="ra-admin-shortcuts">

        <Link
          to="/admin/offers?tab=coupons"
          className="ra-admin-shortcut gold"
        >
          <span>◇</span>

          <div>
            <strong>Create Discount Code</strong>
            <small>Set up new offers and coupons</small>
          </div>

          <b>›</b>
        </Link>


        <Link
          to="/admin/enquiries"
          className="ra-admin-shortcut purple"
        >
          <span>✉</span>

          <div>
            <strong>Customer Enquiries</strong>
            <small>View customer messages</small>
          </div>

          <b>›</b>
        </Link>


        <Link
          to="/admin/offers"
          className="ra-admin-shortcut green"
        >
          <span>⚑</span>

          <div>
            <strong>Announcement & Offers</strong>
            <small>Manage store promotions</small>
          </div>

          <b>›</b>
        </Link>


        <Link
          to="/admin/catalog"
          className="ra-admin-shortcut pink"
        >
          <span>◇</span>

          <div>
            <strong>Manage Products</strong>
            <small>Update your product catalogue</small>
          </div>

          <b>›</b>
        </Link>

      </section>


      {/* DASHBOARD BODY */}
      <div className="ra-admin-dashboard-grid">

        {/* LEFT COLUMN */}
        <div>

          {/* STATISTICS */}
          <section className="ra-admin-stats-grid">

            {stats.map((item) => (
              <article
                className="ra-admin-stat-card"
                key={item.label}
              >
                <div className="ra-admin-stat-top">

                  <span
                    className={`ra-admin-stat-icon ${item.color}`}
                  >
                    {item.icon}
                  </span>

                  <span
                    className={`ra-admin-stat-glow ${item.color}`}
                  />

                </div>

                <div className="ra-admin-stat-value">
                  {loading
                    ? "…"
                    : Number(item.value).toLocaleString("en-IN")}
                </div>

                <div className="ra-admin-stat-label">
                  {item.label}
                </div>
              </article>
            ))}

          </section>


          {/* LATEST CUSTOMER ORDERS */}
          <section className="ra-admin-orders-card">

            <div className="ra-admin-section-heading">

              <div>
                <span>🛒</span>

                <div>
                  <h2>Latest Customer Orders</h2>
                  <p>Recently placed customer orders</p>
                </div>
              </div>

              <Link to="/admin/orders">
                See all orders →
              </Link>

            </div>


            {orders.length ? (

              <div className="ec-react-table-scroll">

                <table>
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Payment</th>
                      <th>Status</th>
                      <th>Created</th>
                      <th></th>
                    </tr>
                  </thead>

                  <tbody>

                    {orders.map((order) => (
                      <tr key={order.id}>

                        <td>
                          <strong>
                            {order.order_number ||
                              order.id.slice(0, 8)}
                          </strong>

                          {!order.admin_seen_at &&
                            order.status === "placed" && (
                              <span className="ec-react-new">
                                New
                              </span>
                            )}
                        </td>

                        <td>
                          {order.customer_name || order.user_email}
                        </td>

                        <td>{rupees(order.total)}</td>

                        <td>
                          {titleCase(order.payment_status)}
                        </td>

                        <td>
                          <span className="ec-react-pill">
                            {titleCase(order.status)}
                          </span>
                        </td>

                        <td>
                          {new Date(
                            order.created_at
                          ).toLocaleString("en-IN")}
                        </td>

                        <td>
                          <Link to="/admin/orders">
                            Manage
                          </Link>
                        </td>

                      </tr>
                    ))}

                  </tbody>
                </table>

              </div>

            ) : (

              <div className="ra-admin-empty">
                <span>🛒</span>

                <strong>
                  {loading
                    ? "Loading orders..."
                    : "No customer orders yet"}
                </strong>

                <p>
                  New customer orders will appear here automatically.
                </p>
              </div>

            )}

          </section>

        </div>


        {/* RIGHT COLUMN */}
        <aside className="ra-admin-side-panels">


          {/* QUICK ACTIONS */}
          <section className="ra-admin-info-card">

            <h2>
              <span>ϟ</span> Quick Actions
            </h2>

            <Link to="/admin/catalog">
              <span>◇</span>
              Manage Products
              <b>›</b>
            </Link>

            <Link to="/admin/catalog/categories/new">
              <span>▤</span>
              Create Category
              <b>›</b>
            </Link>

            <Link to="/admin/orders">
              <span>🛒</span>
              Customer Orders
              <b>›</b>
            </Link>

            <Link to="/admin/customers">
              <span>♙</span>
              Customer List
              <b>›</b>
            </Link>

            <Link to="/admin/offers">
              <span>◇</span>
              Manage Offers
              <b>›</b>
            </Link>

          </section>


          {/* STORE OVERVIEW */}
          <section className="ra-admin-info-card">

            <h2>
              <span>◷</span> Store Overview
            </h2>

            <div className="ra-admin-overview-row">
              <span>◇</span>
              <label>Total Products</label>
              <strong>
                {loading ? "…" : totals.products}
              </strong>
            </div>

            <div className="ra-admin-overview-row">
              <span>▦</span>
              <label>Total Categories</label>
              <strong>
                {loading ? "…" : totals.categories}
              </strong>
            </div>

            <div className="ra-admin-overview-row">
              <span>♙</span>
              <label>Total Customers</label>
              <strong>
                {loading ? "…" : totals.customers}
              </strong>
            </div>

          </section>


          {/* CUSTOMER INSIGHTS */}
          <section className="ra-admin-info-card">

            <h2>
              <span>▥</span> Customer Insights
            </h2>

            <div className="ra-admin-overview-row">
              <span>♙</span>
              <label>New Enquiries</label>
              <strong>
                {supportTotals.new_enquiries}
              </strong>
            </div>

            <div className="ra-admin-overview-row">
              <span>⚠</span>
              <label>Active Complaints</label>
              <strong>
                {supportTotals.open_complaints}
              </strong>
            </div>

            <div className="ra-admin-overview-row">
              <span>🛒</span>
              <label>New Orders</label>
              <strong>
                {summary.new_count}
              </strong>
            </div>

          </section>

        </aside>

      </div>

    </div>
  );
}
