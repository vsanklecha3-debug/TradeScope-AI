import { useEffect, useState } from "react";
import { getExchangeRates } from "../../services/currencyService";

function CurrencyWidget() {
  const [rates, setRates] = useState(null);

  useEffect(() => {
    async function loadRates() {
      const data = await getExchangeRates();
      setRates(data);
    }

    loadRates();
  }, []);

  if (!rates) {
    return (
      <div className="dashboard-card">
        <h3>💱 Live Currency</h3>
        <p>Loading exchange rates...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-card">
      <h3>💱 Live Exchange Rates</h3>

      <div className="currency-item">
        <span>USD → INR</span>
        <strong>₹{rates.USD}</strong>
      </div>

      <div className="currency-item">
        <span>EUR → INR</span>
        <strong>₹{rates.EUR}</strong>
      </div>

      <div className="currency-item">
        <span>GBP → INR</span>
        <strong>₹{rates.GBP}</strong>
      </div>

      <div className="currency-item">
        <span>AED → INR</span>
        <strong>₹{rates.AED}</strong>
      </div>
    </div>
  );
}

export default CurrencyWidget;