🌤 Weather API (Node.js + Express)

A simple backend API that fetches real-time weather data using OpenWeatherMap and optionally stores search history in PostgreSQL (Neon).

🚀 Features
Get real-time weather data by city
External API integration (OpenWeatherMap)
Async/await handling
Clean MVC structure (Routes, Controllers, Models)
PostgreSQL (Neon) support for storing search history
Environment variables for security
🛠 Tech Stack
Node.js
Express.js
PostgreSQL (Neon)
Axios
Dotenv
📁 Project Structure
weather-api/
 ├── src/
 │   ├── config/
 │   │    └── db.js
 │   ├── controllers/
 │   │    └── weatherController.js
 │   ├── models/
 │   │    └── weatherModel.js
 │   ├── routes/
 │   │    └── weatherRoutes.js
 │   └── server.js
 ├── .env
 ├── package.json
⚙️ Installation
git clone <repo-url>
cd weather-api
npm install
🔑 Environment Variables

Create a .env file in the root folder:

PORT=5000
WEATHER_API_KEY=your_openweathermap_api_key
DATABASE_URL=your_neon_postgres_connection_string
▶️ Run the Server

Start in development mode:

npm run dev

Or run manually:

node src/server.js
📡 API Endpoint
🌤 Get Weather

POST /api/weather

Request Body:
{
  "city": "Manila"
}
Example Response:
{
  "city": "Manila",
  "temperature": 32,
  "condition": "clear sky",
  "humidity": 70
}
🗄 Database (Optional Feature)

If enabled, each weather search is stored in PostgreSQL.

Table: weather_searches
CREATE TABLE weather_searches (
  id SERIAL PRIMARY KEY,
  city VARCHAR(100),
  temperature FLOAT,
  condition TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
🧠 Learning Goals

This project helps you understand:

Working with external APIs
Backend architecture (MVC pattern)
Database integration using PostgreSQL + Neon
Managing secrets with environment variables
Error handling in Express
🔥 Future Improvements
Add 7-day forecast endpoint
Add GET /weather/:city
Add caching for faster responses
Add rate limiting
Add frontend UI
👨‍💻 Author

Built for backend practice and internship preparation.
