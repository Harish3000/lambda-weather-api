# 🌦️ Serverless Weather API

A simple API built on AWS that shows you the real-time weather for any city in the world.

## 🔗 Live Demo
Click the link below to see it in action:
**[https://weather.harishbalakrishnar.online/weather-api?city=Colombo](https://weather.harishbalakrishnar.online/weather-api?city=Colombo)**

*(Change `Colombo` to any city name like `London` or `Tokyo`)*

## ✨ Features
*   **Live Weather:** Fetches real-time temperature and humidity.
*   **Fast:** Runs on AWS Lambda (Serverless).
*   **Smart:** Handles errors if you type a wrong city name.
*   **Secure:** Uses HTTPS with a custom domain.

## 📥 How to Run This Project

### 1. Clone & Setup
Open your terminal and run these commands:

```bash
# Clone the project (if you hosted it on GitHub)
git clone https://github.com/Harish3000/lambda-weather-api.git

# Go into the folder
cd lambda-weather-api

# Install dependencies
npm install
```

### 2. Add API Key
1.  Open `serverless.ts` in your code editor.
2.  Find `OPENWEATHER_API_KEY` and paste your key.

### 3. Run Locally (Test on your laptop)
```bash
serverless offline
```
Open your browser to: `http://localhost:3000/dev/weather-api?city=Colombo`

## 🚀 How to Deploy to AWS
To put this live on the internet, run:

```bash
serverless deploy
```

## 🧹 Cleanup
To delete everything and stop AWS costs:

```bash
serverless remove
serverless delete_domain
```
