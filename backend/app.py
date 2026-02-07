from flask import Flask, jsonify
from flask_cors import CORS
import requests
from flask import request

app = Flask(__name__)
CORS(app)

# Register blueprints
baseURL = "https://gamma-api.polymarket.com"
websocketURL = "wss://sports-api.polymarket.com/ws"

leagues = ['nba', 'nfl', 'nhl', 'mlb', 'cbb', 'cfb', 'mls']

@app.route('/')
def index():
    return jsonify({"message": "Polymarket API Service"})

@app.route('/api/health')
@app.route('/api/health/')
def health():
    try:
        response = requests.get(f"{baseURL}/status")
        data = response.json()
        
        return jsonify({
            "status": "success",
            "polymarket_status": data.get("status"),
            "version": data.get("version"),
            "timestamp": data.get("timestamp")
        })
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@app.route('/api/markets')
@app.route('/api/markets/')
def get_markets():
    sport = request.args.get('sport')
    try: 
        response = requests.get(f"{baseURL}/teams", params={'league': sport})
        data = response.json()
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500





if __name__ == '__main__':
    app.run(debug=True, port=5000)
