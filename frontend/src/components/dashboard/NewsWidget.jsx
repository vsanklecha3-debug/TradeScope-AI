import { useEffect, useState } from "react";
import { getTradeNews } from "../../services/newsService";

function NewsWidget() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    async function loadNews() {
      const news = await getTradeNews();
      setArticles(news.slice(0, 4));
    }

    loadNews();
  }, []);

  return (
    <div className="dashboard-card">
      <h3>📰 Live Trade News</h3>

      <ul className="news-list">
        {articles.map((article, index) => (
          <li key={index}>
            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
            >
              {article.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NewsWidget;