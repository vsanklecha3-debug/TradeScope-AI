import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const countries = [
  {
    name: "India",
    position: [20.5937, 78.9629],
    exports: "Pharmaceuticals, Textiles, Petroleum",
    imports: "Crude Oil, Gold, Electronics",
    partners: "USA, UAE, China",
    opportunity: "★★★★★",
    market: "$776B Exports",
    growth: "+9.4%",
  },
  {
    name: "Germany",
    position: [51.1657, 10.4515],
    exports: "Cars, Machinery, Chemicals",
    imports: "Electronics, Energy, Metals",
    partners: "France, USA, Netherlands",
    opportunity: "★★★★☆",
    market: "$1.7T Exports",
    growth: "+3.8%",
  },
  {
    name: "United States",
    position: [37.0902, -95.7129],
    exports: "Aircraft, Machinery, Medical Equipment",
    imports: "Electronics, Vehicles, Clothing",
    partners: "Canada, Mexico, China",
    opportunity: "★★★★★",
    market: "$2.1T Exports",
    growth: "+4.1%",
  },
];

function TradeMap() {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [search, setSearch] = useState("");

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="assistant-page">

      <h1>🌍 Global Trade Intelligence Map</h1>

      <p>
        Click any country to view live trade insights.
      </p>

      <input
        type="text"
        placeholder="Search Country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginTop: "20px",
          marginBottom: "20px",
          padding: "12px",
          width: "320px",
          borderRadius: "10px",
          border: "none",
          fontSize: "16px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "25px",
        }}
      >

        {/* MAP */}

        <div
          style={{
            height: "650px",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 0 25px rgba(0,0,0,.4)",
          }}
        >
          <MapContainer
            center={[20, 0]}
            zoom={2}
            style={{
              width: "100%",
              height: "100%",
            }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredCountries.map((country) => (
              <Marker
                key={country.name}
                position={country.position}
                eventHandlers={{
                  click: () => setSelectedCountry(country),
                }}
              >
                <Popup>{country.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* SIDE PANEL */}

        <div
          style={{
            background: "#131c30",
            borderRadius: "20px",
            padding: "25px",
            color: "white",
            boxShadow: "0 0 20px rgba(0,0,0,.3)",
          }}
        >
          <h2>{selectedCountry.name}</h2>

          <hr />

          <h3>📦 Top Exports</h3>
          <p>{selectedCountry.exports}</p>

          <h3>📥 Top Imports</h3>
          <p>{selectedCountry.imports}</p>

          <h3>🤝 Major Trading Partners</h3>
          <p>{selectedCountry.partners}</p>

          <h3>💰 Export Market Size</h3>
          <p>{selectedCountry.market}</p>

          <h3>📈 Export Growth</h3>
          <p
            style={{
              color: "#4ade80",
              fontWeight: "bold",
            }}
          >
            {selectedCountry.growth}
          </p>

          <h3>🚀 AI Opportunity Score</h3>

          <p
            style={{
              color: "#4ade80",
              fontSize: "28px",
              letterSpacing: "2px",
            }}
          >
            {selectedCountry.opportunity}
          </p>
        </div>

      </div>
    </section>
  );
}

export default TradeMap;