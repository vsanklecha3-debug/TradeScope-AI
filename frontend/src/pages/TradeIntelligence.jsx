import { useState } from "react";
import { askGemini } from "../services/gemini";
import jsPDF from "jspdf";

function TradeIntelligence() {
  const [product, setProduct] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState("");

  async function generateReport() {
    if (!product || !country) {
      alert("Please enter both Product and Country.");
      return;
    }

    setLoading(true);

    const prompt = `
You are a senior international trade consultant.

Create a professional market intelligence report.

Product: ${product}

Country: ${country}

Format your response using Markdown headings and bullet points.

Include these sections:

# Market Demand

# Opportunity Score

# Top Importing Industries

# Target Buyers

# Competitors

# Required Certifications

# Logistics Advice

# Risks

# AI Recommendation

Keep the report concise, professional, and actionable.
`;

    try {
      const response = await askGemini(prompt);
      setReport(response);
    } catch (error) {
      setReport("Something went wrong while generating the report.");
    }

    setLoading(false);
  }

  function downloadPDF() {
    if (!report) return;

    const doc = new jsPDF();

    const today = new Date().toLocaleString();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("TradeScope AI", 20, 20);

    doc.setFontSize(15);
    doc.text("Trade Intelligence Report", 20, 30);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    doc.text(`Generated: ${today}`, 20, 42);
    doc.text(`Product: ${product}`, 20, 50);
    doc.text(`Country: ${country}`, 20, 58);

    doc.line(20, 64, 190, 64);

    const lines = doc.splitTextToSize(report, 170);

    doc.text(lines, 20, 74);

    doc.save("TradeScope_AI_Report.pdf");
  }

  return (
    <section className="assistant-page">

      <h1>🌍 AI Trade Intelligence</h1>

      <p>
        Generate a complete AI market report for any product and country.
      </p>

      <div className="assistant-box">

        <input
          type="text"
          placeholder="Product (e.g. Coffee)"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />

        <input
          type="text"
          placeholder="Country (e.g. Germany)"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />

        <button onClick={generateReport}>
          Analyze Market
        </button>

      </div>

      <div className="assistant-response">

        {loading ? (

          <div className="loading-box">

            <div className="loader"></div>

            <p>🤖 AI is analyzing global trade data...</p>

          </div>

        ) : (

          <>
            <pre className="report-text">
              {report}
            </pre>

            {report && (

              <div className="report-buttons">

                <button
                  onClick={() => navigator.clipboard.writeText(report)}
                >
                  📋 Copy Report
                </button>

                <button onClick={downloadPDF}>
                  📄 Download PDF
                </button>

              </div>

            )}

          </>

        )}

      </div>

    </section>
  );
}

export default TradeIntelligence;