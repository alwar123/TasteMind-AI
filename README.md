# TasteMind AI - Recipe Finder

![Chef Icon](chef-claude-icon.png)

## Project Overview
**TasteMind AI** is an AI-powered recipe generator that helps users create delicious recipes based on available ingredients. It uses **Hugging Face’s Mixtral model** to generate recipe instructions dynamically. The project includes a **fullstack setup** with a Node.js backend and a React frontend.

---

## Tech Stack
- **Backend:** Node.js, Express
- **Frontend:** React, Vite
- **AI Model:** Hugging Face Inference API (`mistralai/Mixtral-8x7B-Instruct-v0.1`)
- **Other Tools:** JavaScript, CSS, HTML, CORS, dotenv

---

## Features
- Enter a list of ingredients to get a **custom recipe**.  
- Recipe includes:
  - Title  
  - Ingredients list  
  - Step-by-step instructions  
- Fully **dynamic and interactive** frontend.  
- Backend handles AI requests securely using `.env` for API keys.  

---

## 📂 Project Structure
```bash
Recipe Finder/
│
├─ server/ # Backend server
│ ├─ server.js
│ ├─ package.json
│ └─ package-lock.json
│
├─ src/ # React frontend
│ ├─ App.jsx
│ ├─ components/
│ ├─ index.jsx
│ └─ styles/
│
├─ public/ # Static files
├─ .gitignore
├─ README.md
└─ package.json

---

## Setup & Installation

### 1. Clone the repository

git clone https://github.com/alwar123/TasteMind-AI.git
cd "Recipe Finder"
2. Backend Setup
bash
Copy code
cd server
npm install
Create a .env file inside server/:

ini
Copy code
HF_ACCESS_TOKEN=your_huggingface_api_token
PORT=5000
3. Run Backend Server
bash
Copy code
npm run dev
Server runs at: http://localhost:5000

4. Frontend Setup
bash
Copy code
cd ..
npm install
5. Run Frontend
bash
Copy code
npm run dev
Frontend runs at: http://localhost:5173 (Vite default)

 API Usage
Endpoint: POST /api/recipe
Request Body:

json
Copy code
{
  "ingredients": ["tomato", "cheese", "basil"]
}
Response Example:

json
Copy code
{
  "recipe": "Title: Cheesy Tomato Basil Pasta\nIngredients: ...\nInstructions: ..."
}
 How It Works
Frontend collects ingredients from the user.

Backend sends the request to Hugging Face AI model.

AI returns a recipe with title, ingredients, and step-by-step instructions.

Frontend displays the recipe dynamically.



