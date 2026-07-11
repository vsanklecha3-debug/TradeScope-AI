import { useEffect, useState } from "react";
import { askGemini } from "../../services/gemini";

function InsightCard() {
  const [insight, setInsight] = useState("Loading AI insight...");

  useEffect(() => {
    async function loadInsight() {
      const prompt = `
You are an international trade analyst.

Generate ONE short market insight (50-70 words).

Focus on:
- global trade
- exports
- imports
- logistics
- business opportunities

Keep it professional.
`;

      const response = await askGemini(prompt);
      setInsight(response);
    }

    loadInsight();
  }, []);

  return (
    <div className="dashboard-card">
      <h3>🤖 AI Market Insight</h3>
      <p>{insight}</p>
    </div>
  );
}

export default InsightCard;