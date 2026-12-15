import { useMemo, useState } from "react";
import {
  Menu,
  Bell,
  CalendarDays,
  ShoppingCart,
  IndianRupee,
  Users,
  TrendingUp,
  ArrowUpRight,
  Download,
  Sun,
  Moon,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import DashboardFilters from "./components/DashboardFilters";
import RevenueChart from "./components/RevenueChart";
import OrderStatusChart from "./components/OrderStatusChart";
import RecentOrders from "./components/RecentOrders";
import ordersData from "./data/orders";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [dateRange, setDateRange] = useState("all");
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(() => {
    return ordersData.filter((order) => {
      const matchesCategory =
        category === "All" || order.category === category;

      const matchesStatus =
        status === "All" || order.status === status;

      const matchesSearch =
        `${order.id} ${order.customer} ${order.product} ${order.email}`
          .toLowerCase()
          .includes(search.toLowerCase());

      let matchesDate = true;

      if (dateRange !== "all") {
        const today = new Date("2026-12-11T23:59:59");
        const orderDate = new Date(`${order.date}T00:00:00`);
        const days = Number(dateRange);
        const startDate = new Date(today);
        startDate.setDate(startDate.getDate() - days);

        matchesDate = orderDate >= startDate && orderDate <= today;
      }

      return (
        matchesCategory &&
        matchesStatus &&
        matchesSearch &&
        matchesDate
      );
    });
  }, [category, status, dateRange, search]);

  const totalRevenue = filteredOrders
    .filter((order) => order.status === "Completed")
    .reduce((sum, order) => sum + order.amount, 0);

  const completedOrders = filteredOrders.filter(
    (order) => order.status === "Completed"
  ).length;

  const uniqueCustomers = new Set(
    filteredOrders.map((order) => order.email)
  ).size;

  const averageOrderValue =
    completedOrders > 0 ? totalRevenue / completedOrders : 0;

  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
    setDateRange("all");
    setSearch("");
  };

  const downloadOrders = () => {
    const headers = [
      "Order ID",
      "Customer",
      "Email",
      "Product",
      "Category",
      "Amount",
      "Status",
      "Date",
    ];

    const rows = filteredOrders.map((order) => [
      order.id,
      order.customer,
      order.email,
      order.product,
      order.category,
      order.amount,
      order.status,
      order.date,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nexora-orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const formattedRevenue = `₹${totalRevenue.toLocaleString("en-IN")}`;

  return (
    <div className={`app-shell ${darkMode ? "dark-theme" : "light-theme"}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <div className="breadcrumb">Workspace / {activePage}</div>
              <h1>{activePage}</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="today-date">
              <CalendarDays size={17} />
              <span>11 December 2026</span>
            </div>

            <button
              className="icon-button theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              className="icon-button notification-button"
              title="Notifications"
              onClick={() => alert("You're all caught up!")}
            >
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="topbar-avatar">AM</div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <div className="welcome-eyebrow">
                <span className="welcome-sparkle">✦</span>
                YOUR BUSINESS AT A GLANCE
              </div>
              <h2>
                Welcome back, <span>Annayasha!</span>
              </h2>
              <p>Here's what's happening with your store today.</p>
            </div>

            <button className="export-button" onClick={downloadOrders}>
              <Download size={17} />
              Export Report
            </button>
          </section>

          {activePage === "Dashboard" ||
          activePage === "Orders" ||
          activePage === "Analytics" ? (
            <>
              <DashboardFilters
                category={category}
                setCategory={setCategory}
                status={status}
                setStatus={setStatus}
                dateRange={dateRange}
                setDateRange={setDateRange}
                resetFilters={resetFilters}
              />

              <section className="stats-grid">
                <StatCard
                  title="Total Revenue"
                  value={formattedRevenue}
                  change="+12.8%"
                  description="from completed orders"
                  icon={IndianRupee}
                  color="pink"
                />

                <StatCard
                  title="Total Orders"
                  value={filteredOrders.length.toString()}
                  change="+8.2%"
                  description="orders in this selection"
                  icon={ShoppingCart}
                  color="gold"
                />

                <StatCard
                  title="Customers"
                  value={uniqueCustomers.toString()}
                  change="+6.4%"
                  description="unique customers"
                  icon={Users}
                  color="plum"
                />

                <StatCard
                  title="Average Order"
                  value={`₹${Math.round(averageOrderValue).toLocaleString(
                    "en-IN"
                  )}`}
                  change="+4.6%"
                  description="per completed order"
                  icon={TrendingUp}
                  color="lavender"
                />
              </section>

              <section className="charts-grid">
                <RevenueChart darkMode={darkMode} />
                <OrderStatusChart
                  orders={filteredOrders}
                  darkMode={darkMode}
                />
              </section>

              <RecentOrders
                orders={filteredOrders}
                search={search}
                setSearch={setSearch}
              />
            </>
          ) : activePage === "Customers" ? (
            <section className="placeholder-card">
              <div className="placeholder-icon"><Users size={28} /></div>
              <h2>Customer Overview</h2>
              <p>
                Your store currently has {uniqueCustomers} unique customers
                in the selected orders.
              </p>
              <RecentOrders
                orders={filteredOrders}
                search={search}
                setSearch={setSearch}
              />
            </section>
          ) : activePage === "Products" ? (
            <section className="placeholder-card">
              <div className="placeholder-icon"><ShoppingCart size={28} /></div>
              <h2>Product Overview</h2>
              <p>Explore the products available in your current order data.</p>
              <div className="product-summary-grid">
                {[...new Set(ordersData.map((item) => item.category))].map(
                  (item) => (
                    <div className="product-summary" key={item}>
                      <span>{item}</span>
                      <strong>
                        {
                          ordersData.filter(
                            (order) => order.category === item
                          ).length
                        }{" "}
                        orders
                      </strong>
                    </div>
                  )
                )}
              </div>
            </section>
          ) : (
            <section className="placeholder-card">
              <div className="placeholder-icon"><ArrowUpRight size={28} /></div>
              <h2>{activePage}</h2>
              <p>
                Welcome to NEXORA. This section is ready for future
                customization.
              </p>
              <button className="export-button" onClick={() => setActivePage("Dashboard")}>
                Back to Dashboard
              </button>
            </section>
          )}

          <footer className="dashboard-footer">
            <span>© 2026 NEXORA. All rights reserved.</span>
            <span>Designed with care <b>♥</b></span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;