const CryptoCard = ({ coin, currency }) => {
  const symbol = currency === "usd" ? "$" : "₹";

  return (
    <div className="card">
      <img src={coin.image} alt={coin.name} />
      <h2>{coin.name}</h2>

      <p className="price">
        {symbol} {coin.current_price.toLocaleString()}
      </p>

      <p
        className={
          coin.price_change_percentage_24h >= 0
            ? "green"
            : "red"
        }
      >
        {coin.price_change_percentage_24h.toFixed(2)}%
      </p>
    </div>
  );
};

export default CryptoCard;
