# Healthcare Chatbot Backend (Node.js + Express + MongoDB)

This is a backend implementation for a dynamic, intent-driven healthcare chatbot. It uses Node.js, Express, and MongoDB with Mongoose for flow-based conversation logic.

---

## 🚀 Features
- Intent & Flow Management
- Step-by-step dialogue branching
- Message logging (input/output)
- REST API for chatbot runtime

---

## 🏗 Project Structure
```
├── server.js
├── .env
├── src
│   ├── app.js
│   ├── models
│   │   ├── intent.model.js
│   │   ├── step.model.js
│   │   └── message.model.js
│   ├── controllers
│   │   ├── intent.controller.js
│   │   ├── step.controller.js
│   │   └── message.controller.js
│   └── routes
│       ├── intent.routes.js
│       ├── step.routes.js
│       └── message.routes.js
```

---

## 📦 Installation
```bash
git clone https://github.com/yourusername/healthcare-chatbot-api.git
cd healthcare-chatbot-api
npm install
cp .env.example .env
```

---

## 🔌 Running the App
```bash
npm start
```
The server runs on [http://localhost:5000](http://localhost:5000)

---

## 📬 API Endpoints
- `POST /api/intents` – Create intent
- `GET /api/intents` – List intents
- `POST /api/steps` – Create chatbot step
- `POST /api/messages` – Save user input & bot response

---

## 🧠 Future Scope
- Chatbot runtime logic engine
- Trigger actions (e.g., reminders)
- User interface integration (React frontend)

---

## 🛠 Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- REST API

---

## 📌 License
MIT License
