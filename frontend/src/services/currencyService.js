export async function getExchangeRates() {
  try {
    const response = await fetch(
      "https://open.er-api.com/v6/latest/USD"
    );

    const data = await response.json();

    return {
      USD: data.rates.INR,
      EUR: (data.rates.INR / data.rates.EUR).toFixed(2),
      GBP: (data.rates.INR / data.rates.GBP).toFixed(2),
      AED: (data.rates.INR / data.rates.AED).toFixed(2),
    };
  } catch (error) {
    console.error(error);
    return null;
  }
}