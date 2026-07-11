function CommodityWidget() {
  return (
    <div className="dashboard-card">
      <h3>📦 Commodity Prices</h3>

      <div className="commodity-item">
        <span>Gold</span>
        <span>$3,330 / oz</span>
      </div>

      <div className="commodity-item">
        <span>Crude Oil</span>
        <span>$68 / barrel</span>
      </div>

      <div className="commodity-item">
        <span>Cotton</span>
        <span>$0.67 / lb</span>
      </div>
    </div>
  );
}

export default CommodityWidget;