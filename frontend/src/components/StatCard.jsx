function StatCard({ title, value, change, color }) {
  return (
    <div className="stat-card glass-card">

      <div className="stat-top">
        <span>{title}</span>

        <div className={`stat-icon ${color}`}>
          <span>●</span>
        </div>
      </div>

      <h2>{value}</h2>

      <p className="stat-change">{change}</p>

    </div>
  );
}

export default StatCard;