import { useEffect, useState, useCallback } from "react";
import CryptoCard from "../components/CryptoCard";
import PriceChart from "../components/PriceChart";

const Dashboard = () => {
  const [coins, setCoins] = useState([]);
  const [currency, setCurrency] = useState("usd");
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState([]);

  // Fetch live prices
  const fetchCrypto = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&ids=bitcoin,ethereum,solana`
      );
      const data = await res.json();
      setCoins(data);
      setLoading(false);
    } catch (err) {
      console.error("Crypto API error", err);
      setLoading(false);
    }
  }, [currency]);

  // Fetch BTC chart
  const fetchChartData = useCallback(async () => {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=${currency}&days=7`
    );
    const data = await res.json();

    const formatted = data.prices.map((p) => ({
      time: new Date(p[0]).toLocaleDateString(),
      price: p[1],
    }));

    setChartData(formatted);
  }, [currency]);

  useEffect(() => {
    fetchCrypto();
    fetchChartData();

    const interval = setInterval(fetchCrypto, 30000);
    return () => clearInterval(interval);
  }, [fetchCrypto, fetchChartData]);

  return (
    <div className="container">
      <header className="header">
        <h1>📊 Crypto Price Dashboard</h1>

        <div className="controls">
          <button
            className={currency === "usd" ? "active" : ""}
            onClick={() => setCurrency("usd")}
          >
            USD
          </button>
          <button
            className={currency === "inr" ? "active" : ""}
            onClick={() => setCurrency("inr")}
          >
            INR
          </button>
        </div>
      </header>

      {chartData.length > 0 && (
        <div className="chart">
          <h3>Bitcoin – Last 7 Days</h3>
          <PriceChart prices={chartData} currency={currency} />
        </div>
      )}

      {loading ? (
        <p>Loading prices...</p>
      ) : (
        <div className="grid">
          {coins.map((coin) => (
            <CryptoCard
              key={coin.id}
              coin={coin}
              currency={currency}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
