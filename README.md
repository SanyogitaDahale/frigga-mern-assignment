# 📘 Interview Prep Journal

\<p align="center">   \<strong>Your Job Search. Your Preparation. All in One Place.\</strong> \</p>

\<p align="center">   A full-stack interview preparation and job application tracking platform designed to help you stay organized, practice smarter, and track your career journey. \</p>

---

## ✨ Overview

**Interview Prep Journal** is a full-stack web application that helps job seekers organize their job search and prepare effectively for interviews.

Track target companies, manage application progress, save interview questions, record answer notes, evaluate your preparation, and never miss an important follow-up.

## 🚀 Key Features

### 🔐 Authentication & Security

- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API routes.
- Private user-specific journal data.

### 🏢 Company & Job Tracking

- Add, edit, and delete company records.
- Track company names, job roles, and application details.
- Manage application statuses:
  - Researching
  - Applied
  - Interviewing
  - Offer
  - Rejected
  - Archived
- Record interview dates and follow-up reminders.
- Add notes for each company.
- Search and filter company records.

### 📝 Interview Practice Journal

- Save interview questions and talking points.
- Organize questions into categories:
  - Behavioral
  - Coding
  - System Design
  - Culture
  - Other
- Link practice questions to specific companies.
- Record practice dates.
- Self-evaluate answers using a score from 1 to 5.
- Edit and delete practice entries.

### 📊 Dashboard & Insights

- View total companies and practice questions.
- Track average practice scores.
- Monitor application pipeline status.
- Identify weaker interview preparation categories.
- Review upcoming follow-ups.
- Access recently practiced questions.

## 🛠️ Technology Stack

| Category          | Technologies                  |
| ----------------- | ----------------------------- |
| Frontend          | React 18, Vite, React Router  |
| Styling           | Tailwind CSS                  |
| Backend           | Node.js, Express.js           |
| Database          | MongoDB, Mongoose             |
| Authentication    | JWT, bcryptjs                 |
| Development Tools | npm, Vite Proxy, concurrently |

## 🏗️ Application Architecture

The application follows a client-server architecture with two independent applications:

- **Frontend:** React single-page application powered by Vite.
- **Backend:** Express.js REST API.
- **Database:** MongoDB for storing user accounts, companies, and interview questions.

### Architecture Diagram

```text
       Browser
   React + Vite (:5173)
           |
           | /api requests
           | (Vite Proxy)
           ▼
    Express API (:5000)
           |
     ┌─────┼──────┐
     │     │      │
    Auth Companies Questions
     │     │      │
     └─────┼──────┘
           |
           ▼
        MongoDB
```

## 📂 Project Structure

```text
Interview-Prep-Journal/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── assets/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── tests/
│   └── package.json
│
├── package.json
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js 20 or later
- npm
- MongoDB (local installation or MongoDB Atlas account)

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd Interview-Prep-Journal
```

### 3. Install Dependencies

Install the root dependencies:

```bash
npm install
```

Install frontend and backend dependencies:

```bash
npm run install:all
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/interview-prep-journal
JWT_SECRET=your_secure_random_secret
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

**Important:** Replace the sample JWT secret with a secure random value. Never commit environment files or expose database credentials.

For MongoDB Atlas, use your Atlas connection string as the `MONGODB_URI` value.

### 5. Run the Application

From the project root, execute:

```bash
npm run dev
```

The frontend and backend will start together.

Open the application:

**Frontend:** [http://localhost:5173](http://localhost:5173)

**Backend Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

Create an account or sign in to start using the application.

### 6. Run Frontend and Backend Separately (Optional)

Start the backend:

```bash
npm run dev --prefix server
```

Start the frontend in another terminal:

```bash
npm run dev --prefix client
```

### 7. Build for Production

```bash
npm run build --prefix client
```

## 📸 Screenshots

Screenshots of the application can be added here to showcase its interface and functionality.

Suggested screenshots:

- Dashboard overview
- Company tracking page
- Interview practice journal
- Authentication pages

To add screenshots, place your images inside `docs/images/` and use Markdown:

```markdown
![Dashboard](docs/images/dashboard.png)
![Company Tracking](docs/images/companies.png)
![Practice Journal](docs/images/practice.png)
```

## 🎯 Application Walkthrough

1. Register an account or sign in.
2. Add companies and job roles to your job search tracker.
3. Update application statuses as you progress through the hiring pipeline.
4. Save interview questions and organize them by category.
5. Add answer notes and evaluate your preparation using self-scores.
6. Review the dashboard to monitor progress and upcoming follow-ups.

## 🤖 AI-Assisted Development – Code0

Code0 was used as an AI development assistant during the development of Interview Prep Journal.

It helped accelerate implementation, improve component organization, and refine the application while maintaining the existing React, Express, and MongoDB architecture.

Key areas where Code0 assisted:

1. Building the company tracking workflow, including forms, status options, dates, and notes.
2. Implementing the interview practice journal with question categories, answer notes, and self-scoring.
3. Developing dashboard summaries for application progress, practice scores, and upcoming follow-ups.
4. Implementing registration, login, and protected API access.
5. Organizing React routes, reusable UI components, and frontend-backend communication.

## 🔮 Future Enhancements

- Calendar integration for interview scheduling.
- Email and follow-up reminders.
- Advanced interview preparation analytics.
- Export interview preparation notes.
- More detailed application tracking and reporting.

## 👨‍💻 Author

Developed as a full-stack technical project.

---

\<p align="center">
&#x20; \<strong>Interview Prep Journal\</strong>
&#x20; \<br/>
&#x20; Stay Prepared. Stay Organized. Get Hired. 🚀
\</p>
