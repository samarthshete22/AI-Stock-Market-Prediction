from textblob import TextBlob

def get_sentiment(ticker):
    sample_news = [
        f"{ticker} stock market is performing very well",
        f"Investors are positive about {ticker}",
        f"{ticker} expected to grow strongly"
    ]

    score = 0

    for news in sample_news:
        analysis = TextBlob(news)
        score += analysis.sentiment.polarity

    avg = score / len(sample_news)

    if avg > 0:
        return "Positive"
    elif avg < 0:
        return "Negative"
    else:
        return "Neutral"
