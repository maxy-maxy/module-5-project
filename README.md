# StudyMate

A collaborative flashcard study platform with React frontend and Flask backend.

## Backend

Install dependencies and run the Flask API:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
export FLASK_APP=backend.app
export FLASK_ENV=development
export SECRET_KEY=supersecretkey
export JWT_SECRET_KEY=jwt-secret-key
flask run
```

## Frontend

Install dependencies and start the React app:

```bash
cd frontend
npm install
npm start
```

## Project Structure

- `frontend/` contains React pages, components, context, and services.
- `backend/` contains Flask app configuration, models, routes, and JWT authentication.

## Features

- JWT authentication for register/login/logout
- Protected routes in React
- One-to-many relationship: User → Deck → Flashcards
- Many-to-many relationship: Users ↔ Deck subscriptions
- CRUD operations for decks and flashcards
- Environment variables for sensitive configuration
