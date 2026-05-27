const TicketFilters = ({
  filters,
  setFilters,
}) => {

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters({
      ...filters,
      [name]: value,
    });
  };

  // Handle breached toggle
  const handleBreached = () => {
    setFilters({
      ...filters,
      breached: !filters.breached,
    });
  };

  return (
    <div className="bg-slate-800 p-4 rounded-2xl mt-8">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">

        {/* Search */}
        <input
          type="text"
          name="search"
          placeholder="Search tickets..."
          value={filters.search}
          onChange={handleChange}
          className="bg-slate-900 border border-slate-700 rounded-lg p-3"
        />

        {/* Priority */}
        <select
          name="priority"
          value={filters.priority}
          onChange={handleChange}
          className="bg-slate-900 border border-slate-700 rounded-lg p-3"
        >
          <option value="">
            All Priorities
          </option>

          <option value="low">
            Low
          </option>

          <option value="medium">
            Medium
          </option>

          <option value="high">
            High
          </option>

          <option value="urgent">
            Urgent
          </option>
        </select>

        {/* Breached */}
        <button
          onClick={handleBreached}
          className={`rounded-lg p-3 font-semibold ${
            filters.breached
              ? "bg-red-600"
              : "bg-slate-700"
          }`}
        >
          {filters.breached
            ? "Showing Breached"
            : "Show Breached"}
        </button>

      </div>
    </div>
  );
};

export default TicketFilters;