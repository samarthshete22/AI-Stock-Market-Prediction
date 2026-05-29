from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf
from stock_model import predict_stock
from sentiment import get_sentiment

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI Stock Prediction API Running"}

@app.get("/stock/{ticker}")
def get_stock(ticker: str):
    stock = yf.Ticker(ticker)
    hist = stock.history(period="1mo")

    data = {
        "dates": hist.index.strftime('%Y-%m-%d').tolist(),
        "prices": hist['Close'].tolist()
    }

    return data

@app.get("/predict/{ticker}")
def predict(ticker: str):
    prediction = predict_stock(ticker)
    sentiment = get_sentiment(ticker)

    return {
        "ticker": ticker,
        "predicted_price": prediction,
        "market_sentiment": sentiment
    }
