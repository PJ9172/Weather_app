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
        data = response.json()

        if response.status_code != 200:
            return {
                "cod": data.get("cod", response.status_code),
                "message": data.get("message", "Could not load weather for that city.")
            }

        weather = data.get("weather", [{}])[0]
        main = data.get("main", {})
        wind = data.get("wind", {})

        return {
            "cod": 200,
            "city": data.get("name", city),
            "country": data.get("sys", {}).get("country", ""),
            "condition": weather.get("main", "Weather"),
            "description": weather.get("description", "Current conditions"),
            "temperature": round(main.get("temp", 0)),
            "feels_like": round(main.get("feels_like", 0)),
            "humidity": main.get("humidity"),
            "pressure": main.get("pressure"),
            "wind": wind.get("speed")
        }
    except requests.RequestException:
        return {
            "cod": 503,
            "message": "Weather service is temporarily unavailable. Please try again."
        }
