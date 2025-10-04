import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
genai.configure(api_key=GEMINI_API_KEY)

MODEL_NAME = "models/gemini-2.5-pro"

def summarize_text(text):
    model = genai.GenerativeModel(MODEL_NAME)
    response = model.generate_content(f"Summarize the following text:\n{text}")
    return response.text

def generate_flashcards(text):
    model = genai.GenerativeModel(MODEL_NAME)
    prompt = (
        "From the following text, generate a list of flashcards in the format:\n"
        "Q: <question>\nA: <answer>\n\n"
        "Only output the flashcards. Do not include any explanations or preamble.\n\n"
        f"{text}"
    )
    response = model.generate_content(prompt)
    return response.text.strip()
