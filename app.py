from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return '<h1>YouTube API is Working!</h1><p>Visit <a href="/videos">/videos</a> to see data</p>'

@app.route('/videos')
def get_videos():
    try:
        df = pd.read_csv('youtube_videos.csv')
        return jsonify(df.to_dict(orient='records'))
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

