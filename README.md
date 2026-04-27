# 🚀HopesWorks NGO

## 🌍 Overview

The Smart Resource Allocation System is designed to bridge the gap between **community needs** and **volunteer support**.
It transforms scattered survey data into actionable insights and enables volunteers to take real-time action where help is needed most.

---

## 🎯 Problem Statement

NGOs and local organizations collect large amounts of data about community issues (health, nutrition, etc.), but:

* Data is scattered and hard to interpret
* Urgent needs are not clearly identified
* Volunteers are not efficiently assigned

👉 This leads to **delayed response and reduced impact**

---

## 💡 Solution

Our platform:

* Centralizes all community data
* Identifies high-priority issues using data analysis
* Connects volunteers to the right tasks
* Enables real-time task assignment and tracking

---

## ✨ Key Features

* 📊 **Centralized Dashboard**
  View all community needs in one place

* 🤖 **AI-Based Prioritization**
  Categorizes urgency (High / Medium / Low)

* 🤝 **Smart Volunteer Matching**
  Assigns tasks based on needs and availability

* 📍 **Geo-Based Insights**
  Highlights high-impact locations

* ⚡ **Real-Time Task Assignment**
  “Help Now” feature for instant action

* 📈 **Impact Tracking**
  Track task status (Pending → Completed)

---

## 🏗️ Tech Stack

### 🟢 Frontend

* React.js
* HTML, CSS, JavaScript

### 🔵 Backend

* Node.js
* Express.js

### 🟡 Database

* MongoDB (Atlas)
* Mongoose

### 🔐 Authentication

* JWT (JSON Web Tokens)
* Google OAuth

### 🧠 Data Processing

* Python (Pandas, NumPy)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <your-repo-link>
cd google-hackathon
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GOOGLE_CLIENT_ID=your_google_client_id
```

Run backend:

```bash
node server.js
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🔑 API Endpoints

### 🔐 Auth

* `POST /api/auth/register`
* `POST /api/auth/login`
* `POST /api/auth/google`

### 📊 Needs

* `GET /api/needs`

### 🧩 Tasks

* `POST /api/tasks/assign`
* `GET /api/tasks/my`
* `POST /api/tasks/update`

---

## 🔄 Workflow

1. User registers/logs in
2. Dashboard displays community needs
3. Volunteer clicks **Help Now**
4. Task is assigned and stored
5. Volunteer tracks and completes task

---

## 🚀 Future Enhancements

* 🌍 Live Map Integration (heatmaps & GPS tracking)
* 🤖 AI-based prediction of future risk areas
* 🔔 Real-time notifications (SMS/Email)
* 🏢 NGO & Government data integration
* 🌐 Multi-language support

---

## 🏆 Impact

* Faster response to urgent needs
* Better resource allocation
* Improved volunteer coordination
* Data-driven decision making

---

## 👩‍💻 Contributors

* Unnati Yogi (Backend & System Design)
* Arti Verma  (Frontend Designing)
* Sanjana Jha and Khushi Yadav (Presentation Creation )

---

## 📌 Conclusion

This system transforms raw data into **real-time action**, ensuring that help reaches the right place at the right time.

---
