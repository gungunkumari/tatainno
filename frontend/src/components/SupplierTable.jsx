export default function SupplierTable({
  filteredRankings,
  deleteSupplier,
}) {
  return (
    <>
      <h2 className="table-title">Top Suppliers</h2>

      <table className="ranking-table">
        <thead>
          <tr>
            <th>Supplier Name</th>
            <th>Trust Score</th>
            <th>Risk Level</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredRankings.map((supplier) => (
            <tr key={supplier.id}>
              <td>{supplier.supplier_name}</td>

              <td>{supplier.trust_score}</td>

              <td>
                <span
                  className={`risk-badge ${
                    supplier.risk_level.toLowerCase()
                  }`}
                >
                  {supplier.risk_level}
                </span>
              </td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteSupplier(supplier.id)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}