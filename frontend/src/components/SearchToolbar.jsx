export default function SearchToolbar({
  searchTerm,
  setSearchTerm,
  riskFilter,
  setRiskFilter,
  sortOrder,
  setSortOrder,
  exportCSV,
}) {
  return (
    <>
      <div className="toolbar">
        <input
          type="text"
          className="search-box"
          placeholder="🔍 Search Supplier..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="filter-box"
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
        >
          <option value="All">All Risks</option>
          <option value="Low">Low Risk</option>
          <option value="Medium">Medium Risk</option>
          <option value="High">High Risk</option>
        </select>

        <select
          className="filter-box"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="desc">Highest Trust Score</option>
          <option value="asc">Lowest Trust Score</option>
        </select>
      </div>

      <div className="table-actions">
        <button className="export-btn" onClick={exportCSV}>
          📥 Export CSV
        </button>
      </div>
    </>
  );
}