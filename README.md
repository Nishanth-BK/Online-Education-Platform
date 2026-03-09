# विद्या — Vidya Learning Platform

> A full-stack online education platform connecting students and tutors, built for **AllianceTechathon** by **Adolf Codellery**.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%2FLocal-brightgreen?logo=mongodb)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-4.x-black?logo=express)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-ISC-blue)](LICENSE)

---

## 📽️ Demo Video

🎬 [Watch the Demo on Google Drive](https://drive.google.com/file/d/1ttw_D3IvA6hZRwA_pIHEaLqydITogeAx/view?usp=sharing)

---

## 📸 Screenshots

### 🏠 Home Page
![Home Page](screenshots/home.png)

### 🔐 Login Page
![Login Page](screenshots/login.png)

### 📝 Register Page
![Register Page](screenshots/register.png)

### 🎓 Student Dashboard
![Student Dashboard](screenshots/student-dashboard.png)

### 📚 Course Detail Page
![Course Detail](screenshots/course-detail.png)

### 🎥 Video Player (Course View)
![Video Player](screenshots/video-player.png)

### 🧑‍🏫 Tutor Dashboard
![Tutor Dashboard](screenshots/tutor-dashboard.png)

---

## ✨ Features

### 👩‍🎓 For Students
- Browse and search all available courses
- Enroll in courses with one click
- Track learning progress per course (% completed)
- Resume lessons from where you left off
- View enrolled courses on personal dashboard
- Watch video lessons streamed from AWS S3 or local storage

### 🧑‍🏫 For Tutors
- Register with detailed profile (subjects, experience, education, bio)
- Create, edit and delete courses
- Upload video lessons (AWS S3 with local fallback)
- View student enrollment stats and ratings per course
- Real-time dashboard with total students and courses overview
- Recent activity feed (enrollments, ratings)

### 🛠️ Platform-wide
- JWT-based authentication (24h token)
- Role-based access control (student / tutor)
- Dark mode toggle with localStorage persistence
- Responsive design for desktop and mobile
- AWS S3 video hosting with automatic local fallback
- Full-text search indexing on courses

---

## 🗂️ Project Structure

```
Adolf_Codellery_AllianceTechathon-main/
│
├── backend/                    # Node.js + Express server
│   ├── config/
│   │   └── s3.js               # AWS S3 configuration
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication middleware
│   │   └── upload.js           # Multer file upload middleware
│   ├── models/
│   │   ├── User.js             # User schema (student & tutor)
│   │   ├── Course.js           # Course schema with materials & progress
│   │   ├── Review.js           # Course reviews
│   │   ├── Session.js          # Session tracking
│   │   └── StudentProgress.js  # Student progress model
│   ├── routes/
│   │   ├── auth.js             # /api/auth — register & login
│   │   ├── user.js             # /api/user — profile management
│   │   ├── courses.js          # /api/courses — CRUD & enrollment
│   │   ├── student.js          # /api/student — student-specific routes
│   │   ├── students.js         # /api/students — tutor views of students
│   │   ├── dashboard.js        # /api/dashboard — dashboard stats
│   │   ├── session.js          # /api/session — session management
│   │   └── uploads.js          # /api/uploads — video upload handling
│   ├── .env                    # Environment variables (see setup)
│   └── server.js               # Main entry point
│
├── frontend/                   # Static HTML/CSS/JS frontend
│   ├── css/
│   │   ├── style.css           # Global styles
│   │   └── dashboard.css       # Dashboard-specific styles
│   ├── js/
│   │   ├── script.js           # Shared UI behaviors (sidebar, dark mode)
│   │   ├── videoPlayer.js      # Video player logic
│   │   ├── videoUploader.js    # Video upload flow (S3/local)
│   │   └── dark-mode-helper.js # Dark mode persistence helper
│   ├── images/                 # Static image assets
│   ├── home.html               # Home page with course listings
│   ├── login.html              # Login page
│   ├── register.html           # Student registration
│   ├── tutor-register.html     # Tutor registration
│   ├── student-dashboard.html  # Student dashboard
│   ├── tutor-dashboard.html    # Tutor dashboard
│   ├── course-detail.html      # Course details & enrollment
│   ├── course-view.html        # Video player & lesson list
│   ├── course-form.html        # Create/edit course form
│   ├── courses.html            # Browse all courses
│   ├── teachers.html           # Browse tutors
│   ├── profile.html            # User profile page
│   └── contact.html            # Contact page
│
├── uploads/                    # Local video upload storage (fallback)
├── screenshots/                # Screenshots for this README
├── package.json                # Root package (runs backend/server.js)
└── .env                        # Root-level env (optional)
```

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Authentication** | JSON Web Tokens (JWT), bcryptjs |
| **File Storage** | AWS S3 (primary) + Local filesystem (fallback) |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Icons** | Font Awesome 6 |
| **Dev Tools** | Nodemon, dotenv |

---

## ⚙️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas URI
- (Optional) AWS S3 bucket for video hosting

### 1. Clone the Repository

```bash
git clone https://github.com/Roshan-Chourasia/Adolf_Codellery_AllianceTechathon.git
cd Adolf_Codellery_AllianceTechathon-main
```

### 2. Install Dependencies

```bash
npm install
cd backend && npm install
```

### 3. Configure Environment Variables

Create/edit `backend/.env`:

```env
# Server
PORT=5001

# MongoDB
MONGODB_URI=mongodb://127.0.0.1:27017/learning_platform

# JWT
JWT_SECRET=your_very_strong_secret_key_here

# AWS S3 (optional — app falls back to local storage if not set)
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=your_region
AWS_S3_BUCKET_NAME=your_bucket_name

# AWS CloudFront (optional)
AWS_CLOUDFRONT_DOMAIN=your_cloudfront_domain
```

> **Note:** If you don't have an AWS setup, the platform will automatically fall back to local file storage for video uploads.

### 4. Run the Application

```bash
# From the root directory
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

The server starts at **http://localhost:5001**

### 5. Open in Browser

Navigate to [http://localhost:5001](http://localhost:5001)

---

## 🔌 API Reference

### Authentication — `/api/auth`

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | `{ name, email, password, role, ...tutorFields }` | Register student or tutor |
| `POST` | `/api/auth/login` | `{ email, password, role }` | Login and receive JWT token |

### Courses — `/api/courses`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/courses` | Optional | Get all courses |
| `GET` | `/api/courses/:id` | Optional | Get course by ID |
| `GET` | `/api/courses/tutor` | ✅ Tutor | Get logged-in tutor's courses |
| `POST` | `/api/courses` | ✅ Tutor | Create new course |
| `PUT` | `/api/courses/:id` | ✅ Tutor | Update course |
| `DELETE` | `/api/courses/:id` | ✅ Tutor | Delete course |
| `POST` | `/api/courses/:id/enroll` | ✅ Student | Enroll in a course |
| `POST` | `/api/courses/:id/progress` | ✅ Student | Update lesson progress |

### User — `/api/user`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/user/profile` | ✅ | Get current user profile |
| `PUT` | `/api/user/profile` | ✅ | Update user profile |

### Student — `/api/student`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/student/dashboard` | ✅ Student | Get enrollment stats & in-progress courses |
| `GET` | `/api/student/courses` | ✅ Student | Get all enrolled courses |

### Dashboard — `/api/dashboard`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/dashboard/tutor` | ✅ Tutor | Tutor stats (students, courses, activity) |

### Uploads — `/api/uploads`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/uploads/video-upload-url` | ✅ | Get S3 pre-signed URL or local upload URL |
| `POST` | `/api/uploads/local-upload` | — | Upload video to local storage |
| `POST` | `/api/uploads/add-video-to-course` | ✅ | Attach uploaded video to a course |

---

## 🧑‍💻 User Roles

### Student
1. Register at `/register.html`
2. Log in with role `Student`
3. Browse courses at `Home` or `Courses`
4. Click **Enroll** on any course
5. Track progress via **Student Dashboard**

### Tutor
1. Register at `/tutor-register.html` (requires subjects, experience, education, bio)
2. Log in with role `Tutor`
3. Create courses via **Tutor Dashboard → Create New Course**
4. Upload video lessons to each course
5. Monitor students and ratings on the dashboard

---

## 👥 Team

**Adolf Codellery** — AllianceTechathon Submission

---

## 📄 License

This project is licensed under the **ISC License**.
