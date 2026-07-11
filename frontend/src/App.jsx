import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DashboardPreview from "./components/DashboardPreview";
import Features from "./components/Features";
import WhySection from "./components/WhySection";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import TradeAssistant from "./pages/TradeAssistant";
import TradeNews from "./pages/TradeNews";
import BuyerFinder from "./pages/BuyerFinder";
import TradeIntelligence from "./pages/TradeIntelligence";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import ProtectedRoute from "./components/ProtectedRoute";
import TradeMap from "./pages/TradeMap";

import "./App.css";

function Home() {
  return (
    <>
      <Hero />
      <DashboardPreview />
      <Features />
      <WhySection />
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assistant"
          element={
            <ProtectedRoute>
              <TradeAssistant />
            </ProtectedRoute>
          }
        />

        <Route
          path="/news"
          element={
            <ProtectedRoute>
              <TradeNews />
            </ProtectedRoute>
          }
        />

        <Route
          path="/buyers"
          element={
            <ProtectedRoute>
              <BuyerFinder />
            </ProtectedRoute>
          }
        />

        <Route
          path="/intelligence"
          element={
            <ProtectedRoute>
              <TradeIntelligence />
            </ProtectedRoute>
          }
        />

        <Route
  path="/map"
  element={
    <ProtectedRoute>
      <TradeMap />
    </ProtectedRoute>
  }
/>

      </Routes>
    </>
  );
}

export default App;