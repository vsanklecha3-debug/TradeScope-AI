function StatsCards() {

  const stats = [
    {
      title: "Export Opportunities",
      value: "1,250",
      icon: "📦",
    },
    {
      title: "Countries",
      value: "196",
      icon: "🌍",
    },
    {
      title: "AI Reports",
      value: "542",
      icon: "🤖",
    },
    {
      title: "Trade News",
      value: "128",
      icon: "📰",
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((item, index) => (
        <div className="stat-card" key={index}>
          <h2>{item.icon}</h2>

          <h3>{item.value}</h3>

          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;