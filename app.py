from services import weather_service
from flask import Flask, jsonify, render_template

app = Flask(__name__)


@app.route("/", methods=["GET"])
def home():
    return render_template("index.html")


@app.route("/get_weather/<city>", methods=['GET'])
def weather(city):
    data = weather_service.get_weather(city)
    status_code = data.get("cod", 200)

    try:
        status_code = int(status_code)
    except (TypeError, ValueError):
        status_code = 200

    if status_code < 100 or status_code > 599:
        status_code = 200

    return jsonify(data), status_code


if __name__ == "__main__":
    app.run(debug=True)
