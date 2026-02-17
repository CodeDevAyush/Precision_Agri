import requests

API_KEY = "b76f41058edc62112fc857d8018a5928"

def fetch_weather(region):
    url = f"https://api.openweathermap.org/data/2.5/weather?q={region}&appid={API_KEY}&units=metric"
    response = requests.get(url)
    data = response.json()

    print("Requested Region:", region)
    print("Weather API Response:", data)

    if "main" not in data:
        print("API FAILED — USING FALLBACK VALUES")
        return {
            "temperature": 30,
            "humidity": 60,
            "rainfall": 0
        }

    print("API SUCCESS")
    return {
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "rainfall": data.get("rain", {}).get("1h", 0)
    }
