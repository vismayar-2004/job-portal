# Job Portal Application

A full-stack Job Portal web application built using the MERN stack where users can register, log in, upload resumes, apply for jobs, and recruiters can post and manage job listings.

## Features

### User Features

* User Registration and Login
* JWT Authentication
* Upload Resume
* View Available Jobs
* Apply for Jobs
* View Applied Jobs

### Recruiter Features

* Recruiter Login
* Post New Jobs
* View Applications
* Manage Job Listings

### Admin Features

* Admin Dashboard
* Manage Users and Jobs

---

## Tech Stack

### Frontend

* React.js
* React Router
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Authentication

* JWT (JSON Web Token)

---

## Project Structure

```bash
job-portal/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/vismayar-2004/job-portal.git
cd job-portal
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside backend folder:

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
PORT=5000
```

Run backend:

```bash
npm start
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

Backend runs on:

```bash
http://localhost:5000
```

---

## API Features

* User Authentication
* Job Posting API
* Resume Upload API
* Job Application API

---

## Future Improvements

* Email Notifications
* Search and Filter Jobs
* Profile Management
* Deployment
* Real-time Notifications

---

## Author

Vismaya R



