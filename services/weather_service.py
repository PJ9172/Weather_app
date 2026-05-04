import requests
import os
from dotenv import load_dotenv

load_dotenv()


def get_weather(city):
    api_key = os.getenv("API_ID")

    if not api_key:
        return {
            "cod": 500,
            "message": "Weather API key is not configured. Add API_ID in your environment variables."
        }

    url = "https://api.openweathermap.org/data/2.5/weather"
    params = {
        "appid": api_key,
        "units": "metric",
        "q": city
    }

    try:
        response = requests.get(url, params=params, timeout=10)
        return response.json()
    except requests.RequestException:
        return {
            "cod": 503,
            "message": "Weather service is temporarily unavailable. Please try again."
        }
