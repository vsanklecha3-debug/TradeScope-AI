import { useState } from "react";
import { askGemini } from "../services/gemini";

function BuyerFinder() {
  const [product, setProduct] = useState("");
  const [country, setCountry] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchBuyer() {
    if (!product) return;

    setLoading(true);

    const prompt = `
You are an international trade expert.

Find potential buyers for:

Product: ${product}

Target Country: ${country || "Any Country"}

Give:

1. Top importing countries
2. Type of buyers
3. Suggested industries
4. Export advice
5. Market opportunity

Format nicely.
`;

    const answer = await askGemini(prompt);

    setResult(answer);
    setLoading(false);
  }

  return (
    <section className="assistant-page">

      <h1>🌍 AI Buyer Finder</h1>

      <div className="assistant-box">

        <input
          placeholder="Product (Example: Cotton)"
          value={product}
          onChange={(e)=>setProduct(e.target.value)}
        />

        <input
          placeholder="Country (Optional)"
          value={country}
          onChange={(e)=>setCountry(e.target.value)}
        />

        <button onClick={searchBuyer}>
          Find Buyers
        </button>

      </div>

      <div className="assistant-response">

        {loading
          ? "Searching..."
          : result || "Search for a product."}

      </div>

    </section>
  );
}

export default BuyerFinder;