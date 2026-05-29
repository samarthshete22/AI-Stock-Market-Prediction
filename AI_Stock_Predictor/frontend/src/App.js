import React, { useState } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [ticker, setTicker] = useState('AAPL');
  const [stockData, setStockData] = useState(null);
  const [prediction, setPrediction] = useState(null);

  const fetchData = async () => {
    const stockRes = await axios.get(`http://127.0.0.1:8000/stock/${ticker}`);
    const predRes = await axios.get(`http://127.0.0.1:8000/predict/${ticker}`);

    setStockData(stockRes.data);
    setPrediction(predRes.data);
  };

  const chartData = {
    labels: stockData?.dates,
    datasets: [
      {
        label: 'Stock Price',
        data: stockData?.prices,
        borderColor: 'blue',
        backgroundColor: 'lightblue',
      },
    ],
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>AI Stock Market Prediction Platform</h1>

      <input
        type="text"
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
        placeholder="Enter Stock Symbol"
      />

      <button onClick={fetchData}>Analyze</button>

      {prediction && (
        <div>
          <h2>Prediction Result</h2>
          <p>Predicted Price: ${prediction.predicted_price}</p>
          <p>Market Sentiment: {prediction.market_sentiment}</p>
        </div>
      )}

      {stockData && (
        <div>
          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}

export default App; 