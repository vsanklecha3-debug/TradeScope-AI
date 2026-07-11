import { useEffect, useState } from "react";
import { getTradeNews } from "../services/newsService";

function TradeNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      const news = await getTradeNews();
      setArticles(news);
      setLoading(false);
    }

    loadNews();
  }, []);

  if (loading) {
    return (
      <section className="news-page">
        <h1>🌍 Trade News</h1>
        <p>Loading latest trade news...</p>
      </section>
    );
  }

  return (
    <section className="news-page">
      <h1>🌍 Latest Trade News</h1>

      <div className="news-grid">
        {articles.map((article, index) => (
          <div className="news-card" key={index}>

            <h3>{article.title}</h3>

            <p>
              {article.description || "No description available."}
            </p>

            <button
              onClick={() => window.open(article.url, "_blank")}
            >
              Read More
            </button>

          </div>
        ))}
      </div>
    </section>
  );
}

export default TradeNews;