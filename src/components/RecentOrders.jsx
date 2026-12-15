import { Search, ArrowUpRight } from "lucide-react";

export default function RecentOrders({ orders, search, setSearch }) {
  const getInitials = (name) =>
    name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("");

  return (
    <div className="recent-orders-card">
      <div className="orders-header">
        <div>
          <h3>Recent Orders</h3>
          <p>Keep track of your latest customer purchases</p>
        </div>

        <div className="orders-actions">
          <div className="table-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="view-all-button"
            onClick={() => setSearch("")}
          >
            Clear search <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>CUSTOMER</th>
              <th>PRODUCT</th>
              <th>DATE</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>

                  <td>
                    <div className="customer-cell">
                      <div className="customer-avatar">
                        {getInitials(order.customer)}
                      </div>
                      <div>
                        <strong>{order.customer}</strong>
                        <small>{order.email}</small>
                      </div>
                    </div>
                  </td>

                  <td>{order.product}</td>

                  <td>
                    {new Date(`${order.date}T00:00:00`).toLocaleDateString(
                      "en-IN",
                      { day: "2-digit", month: "short", year: "numeric" }
                    )}
                  </td>

                  <td className="amount-cell">
                    ₹{order.amount.toLocaleString("en-IN")}
                  </td>

                  <td>
                    <span
                      className={`status-badge ${order.status.toLowerCase()}`}
                    >
                      <i />
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-state">
                  No orders match your search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>Showing {orders.length} orders</span>
        <span className="table-footer-note">Updated with sample data</span>
      </div>
    </div>
  );
}