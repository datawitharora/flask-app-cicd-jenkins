from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/process', methods=['POST'])
@app.route('/submit', methods=['POST'])
def process_data():
    try:
        data = request.get_json(silent=True) or request.form.to_dict()

        print(f"Received data from frontend: {data}")

        response_message = f"Data received successfully: {data}"

        return jsonify({'message': response_message}), 200
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':    
    app.run(debug=False, host='0.0.0.0', port=5000)
    