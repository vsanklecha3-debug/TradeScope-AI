import CurrencyWidget from "../components/dashboard/CurrencyWidget";
import NewsWidget from "../components/dashboard/NewsWidget";
import InsightCard from "../components/dashboard/InsightCard";
import CommodityWidget from "../components/dashboard/CommodityWidget";
import AnalyticsChart from "../components/dashboard/AnalyticsChart";
import QuickActions from "../components/dashboard/QuickActions";
import StatsCards from "../components/dashboard/StatsCards";
import SearchBar from "../components/dashboard/SearchBar";

import { getAuth } from "firebase/auth";

function Dashboard() {
  const auth = getAuth();

  return (
    <section className="dashboard-page">

      <h1>📊 TradeScope Dashboard</h1>

      <div className="profile-card">
        <h2>👋 Welcome back!</h2>

        <p>Logged in as:</p>

        <h3>{auth.currentUser?.email}</h3>

        <span>TradeScope AI Premium Member</span>
      </div>

      <div className="dashboard-grid">

        <CurrencyWidget />

        <NewsWidget />

        <InsightCard />

        <CommodityWidget />

        <AnalyticsChart />

        <QuickActions />

        <StatsCards />

        <SearchBar />

      </div>

    </section>
  );
}

export default Dashboard;