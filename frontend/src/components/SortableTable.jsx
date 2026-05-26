export default function SortableTable({ columns, rows, sort, onSort }) {
  const toggle = (key) => {
    if (sort.sortBy === key) {
      onSort({ sortBy: key, sortDir: sort.sortDir === 'ASC' ? 'DESC' : 'ASC' });
    } else {
      onSort({ sortBy: key, sortDir: 'ASC' });
    }
  };

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>
                {col.sortable ? (
                  <button
                    type="button"
                    className="th-btn"
                    onClick={() => toggle(col.key)}
                  >
                    {col.label}
                    {sort.sortBy === col.key
                      ? sort.sortDir === 'ASC'
                        ? ' ↑'
                        : ' ↓'
                      : ''}
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty">
                No records found
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id || row._key}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
