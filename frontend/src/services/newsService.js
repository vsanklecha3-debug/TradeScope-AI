const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export async function getTradeNews() {
  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=international trade OR export OR import OR logistics&language=en&pageSize=9&sortBy=publishedAt&apiKey=${API_KEY}`
    );

    const data = await response.json();

    return data.articles;
  } catch (error) {
    console.error(error);
    return [];
  }
}