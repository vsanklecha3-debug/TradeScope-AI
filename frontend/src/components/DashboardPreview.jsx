import { motion } from "framer-motion";

function DashboardPreview() {
  return (
    <motion.section
      id="dashboard"
      className="dashboard-preview"
      initial={{ opacity: 0, y: 80, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <p className="section-tag">
        PLATFORM PREVIEW
      </p>

      <h2>
        Everything you need to grow your
        <br />
        international business.
      </h2>

      <div className="dashboard-box">

        <div className="left-panel">

  <motion.div
    className="panel-card"
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: 0.2 }}
    viewport={{ once: true }}
  >
    <h3>📈 Market Intelligence</h3>
    <p>AI monitors global markets in real time.</p>
  </motion.div>

  <motion.div
    className="panel-card"
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: 0.4 }}
    viewport={{ once: true }}
  >
    <h3>🌍 New Export Opportunities</h3>
    <p>Discover countries importing your products.</p>
  </motion.div>

  <motion.div
    className="panel-card"
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: 0.6 }}
    viewport={{ once: true }}
  >
    <h3>🤖 AI Assistant</h3>
    <p>Ask trade questions instantly.</p>
  </motion.div>

</div>

        <div className="right-panel">

          <div className="mock-chart">
            <div className="bar" style={{ height: "70%" }}></div>
            <div className="bar" style={{ height: "40%" }}></div>
            <div className="bar" style={{ height: "85%" }}></div>
            <div className="bar" style={{ height: "60%" }}></div>
            <div className="bar" style={{ height: "95%" }}></div>
            <div className="bar" style={{ height: "55%" }}></div>
          </div>

          <p className="chart-title">
            Live Trade Analytics
          </p>

        </div>

      </div>
    </motion.section>
  );
}

export default DashboardPreview;