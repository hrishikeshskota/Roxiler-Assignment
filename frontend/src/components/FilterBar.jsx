export default function FilterBar({ filters, onChange, showRole }) {
  return (
    <div className="filters">
      <input
        placeholder="Filter by name"
        value={filters.name}
        onChange={(e) => onChange({ ...filters, name: e.target.value })}
      />
      <input
        placeholder="Filter by email"
        value={filters.email}
        onChange={(e) => onChange({ ...filters, email: e.target.value })}
      />
      <input
        placeholder="Filter by address"
        value={filters.address}
        onChange={(e) => onChange({ ...filters, address: e.target.value })}
      />
      {showRole && (
        <select
          value={filters.role}
          onChange={(e) => onChange({ ...filters, role: e.target.value })}
        >
          <option value="">All roles</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">Normal User</option>
          <option value="STORE_OWNER">Store Owner</option>
        </select>
      )}
    </div>
  );
}
