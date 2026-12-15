import { Filter, RotateCcw } from "lucide-react";

export default function DashboardFilters({
  category,
  setCategory,
  status,
  setStatus,
  dateRange,
  setDateRange,
  resetFilters,
}) {
  return (
    <div className="filters-panel">
      <div className="filter-heading">
        <div className="filter-title">
          <Filter size={18} />
          <strong>Filter Overview</strong>
        </div>

        <button className="reset-button" onClick={resetFilters}>
          <RotateCcw size={14} />
          Reset filters
        </button>
      </div>

      <div className="filter-controls">
        <label className="filter-field">
          <span>Date range</span>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="all">All dates</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
          </select>
        </label>

        <label className="filter-field">
          <span>Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
            <option value="Beauty">Beauty</option>
            <option value="Home">Home</option>
          </select>
        </label>

        <label className="filter-field">
          <span>Order status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Completed">Completed</option>
            <option value="Processing">Processing</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </label>
      </div>
    </div>
  );
}