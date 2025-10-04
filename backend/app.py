from flask import Flask, request, jsonify
from flask_cors import CORS
from pdf_utils import extract_text_from_pdf
from openai_utils import summarize_text, generate_flashcards

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/upload', methods=['POST'])
def upload_pdf():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    pdf_file = request.files['file']
    text = extract_text_from_pdf(pdf_file)
    return jsonify({'text': text})

@app.route('/summarize', methods=['POST'])
def summarize():
    data = request.get_json()
    text = data.get('text', '')
    try:
        summary = summarize_text(text)
        return jsonify({'summary': summary})
    except Exception as e:
        print("Error in /summarize:", e)  # Log error to console
        return jsonify({'error': str(e)}), 500

@app.route('/flashcards', methods=['POST'])
def flashcards():
    data = request.get_json()
    text = data.get('text', '')
    try:
        flashcards = generate_flashcards(text)
        return jsonify({'flashcards': flashcards})
    except Exception as e:
        print("Error in /flashcards:", e)  # Log the error to terminal
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
