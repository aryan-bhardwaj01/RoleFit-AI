# RoleFit AI – AI-Powered Resume Analysis & Job Matching System

RoleFit AI is an AI-powered web application designed to help job seekers evaluate how well their resumes match a particular job description.

The application analyzes an uploaded PDF resume and a user-provided job description to identify relevant skills, evaluate job compatibility, highlight skill gaps, and provide actionable resume improvement suggestions.

Instead of manually comparing a resume against job requirements, RoleFit AI automates the analysis process and presents the results through an interactive dashboard.

## Features

### 1. AI-Powered Resume Analysis
- Upload resumes in PDF format.
- Extract text from uploaded PDF documents using `pdf-parse`.
- Analyze extracted resume content using the Google Gemini API.
- Identify and organize important resume information into structured categories:
  - Technical Skills
  - Soft Skills
  - Education
  - Projects
  - Work Experience
  - Certifications
- Extract relevant details such as degree, institution, project descriptions, job roles, and responsibilities when available in the resume.

### 2. Job Description Analysis
- Accept job descriptions through a text input field.
- Analyze job requirements using the Google Gemini API.
- Extract technical skills from the provided job description.
- Categorize skills into:
  - **Required Skills:** Skills explicitly identified as essential or necessary for the position.
  - **Preferred Skills:** Additional skills mentioned as desirable or advantageous.
- Organize extracted skills into structured data for further comparison.

### 3. Resume-to-Job Compatibility Score
- Compare the skills extracted from the resume with the skills identified in the job description.
- Calculate an overall compatibility score.
- Give greater importance to required skills than preferred skills.
- Present the calculated score through a visual scoreboard.

The scoring system uses the following weighting:

- Required Skills: 80%
- Preferred Skills: 20%

The weights are applied to the available skill categories when calculating the overall score.

### 4. Matched and Missing Skills
- Identify skills that are present in both the resume and job requirements.
- Highlight missing required skills.
- Identify matched and missing preferred skills separately.
- Use skill normalization and predefined aliases to recognize common variations of certain technologies and skill names.

### 5. Resume Improvement Suggestions
- Identify skill gaps based on the job description analysis.
- Display suggestions related to missing job requirements.
- Help candidates understand which areas they should improve.
- Present suggestions in an organized format to make resume improvement easier.

### 6. Interactive Dashboard
- Display the overall compatibility score.
- Present matched and missing skills.
- Show extracted resume information.
- Display required and preferred job skills.
- Organize resume improvement suggestions into dedicated sections.

### 7. PDF Upload and Validation
- Accept PDF resume uploads.
- Validate the uploaded file before processing.
- Apply a maximum upload size of 5 MB.
- Handle missing files, unsupported file types, and empty job descriptions.

---

## Screenshots

The following screenshots demonstrate the actual interface and analysis workflow of RoleFit AI.

### 1. Home Page

The landing page introduces RoleFit AI and provides navigation to the main features and resume analysis section.

![Hero Section](screenshots/heroSection.png)

### 2. Features Section

Displays the main capabilities of the application, including resume analysis, job skill matching, compatibility scoring, and resume improvement.

![Features](screenshots/features.png)

### 3. How It Works

Explains the main steps involved in analyzing a resume against a job description.

![How It Works](screenshots/howItWorks.png)

### 4. Resume Analysis Section

The user can upload a PDF resume and provide the target job description to begin the analysis.

![Analysis Section](screenshots/analysSection.png)

### 5. Job Description Input

Shows the job description provided by the user for extracting required and preferred skills.

![Job Description](screenshots/jobDescription.png)

### 6. Resume Analysis Results

The application extracts and organizes information from the uploaded resume.

**Extracted information includes:**
- Technical Skills
- Soft Skills
- Education
- Projects
- Experience
- Certifications

![Resume Results](screenshots/resumeResult.png)

![Resume Results - Education and Skills](screenshots/resumeResult1.png)

![Resume Results - Additional Details](screenshots/resumeResult2.png)

### 7. Job Compatibility Score

Displays the calculated compatibility score based on the comparison between the resume skills and job requirements.

![Job Compatibility Score](screenshots/yourJob.png)

### 8. Matched and Missing Skills

Provides a comparison of the skills available in the resume against the skills required and preferred in the job description.

![Matched and Missing Skills](screenshots/matchedAndMissingSkill.png)

### 9. Resume Improvement Suggestions

Displays suggestions to help candidates identify skill gaps and improve their resumes according to the target job requirements.

![Resume Improvement](screenshots/improveResume.png)

![Resume Improvement 1](screenshots/improveResume1.png)

![Resume Improvement 2](screenshots/improveResume2.png)

![Resume Improvement 3](screenshots/improveResume3.png)

![Resume Improvement 4](screenshots/improveResume4.png)

![Resume Improvement 5](screenshots/improveResume5.png)

---

## Technology Stack

### Frontend
- **React.js:** Building reusable UI components and managing application state.
- **JavaScript:** Application logic and frontend functionality.
- **HTML5:** Structuring application content.
- **CSS3:** Styling and responsive interface design.
- **Vite:** Frontend development server and build tool.

### Backend
- **Node.js:** Server-side JavaScript runtime.
- **Express.js:** Creating backend APIs and handling HTTP requests.
- **Multer:** Handling PDF file uploads using memory storage.
- **CORS:** Managing cross-origin requests between frontend and backend.
- **dotenv:** Managing environment variables securely.

### AI Integration
- **Google Gemini API:** Analyzing resume content and extracting job requirements through structured AI-generated responses.

### PDF Processing
- **pdf-parse:** Extracting text from uploaded PDF resumes.

---

## System Architecture

RoleFit AI follows a frontend-backend architecture.

```text
                USER
                  |
                  v
          REACT FRONTEND
                  |
          Resume PDF + Job
             Description
                  |
                  v
          EXPRESS BACKEND
                  |
          +-------+-------+
          |               |
          v               v
      PDF TEXT         JOB DESCRIPTION
      EXTRACTION          ANALYSIS
          |               |
          v               v
     RESUME TEXT      GEMINI API
          |               |
          v               v
      GEMINI API      REQUIRED AND
          |           PREFERRED SKILLS
          v               |
     STRUCTURED           |
     RESUME DATA          |
          |               |
          +-------+-------+
                  |
                  v
          SKILL COMPARISON
                  |
                  v
          COMPATIBILITY SCORE
                  |
                  v
          RESUME IMPROVEMENT
              SUGGESTIONS
                  |
                  v
          REACT DASHBOARD
                  |
                  v
             USER RESULTS
```

## How the Application Works

### Step 1: Resume Upload

The user uploads a resume in PDF format through the React frontend.

The frontend sends the resume and job description to the Express backend using `FormData`.

### Step 2: Backend Request Handling

The Express backend receives the request through the `/api/analyze` endpoint.

Multer handles the uploaded PDF file using memory storage and validates the upload size.

### Step 3: PDF Text Extraction

The backend uses `pdf-parse` to extract readable text from the uploaded PDF.

This extracted text is passed to the resume analysis service.

### Step 4: AI Resume Analysis

The resume analysis service sends the extracted resume text to the Google Gemini API.

Gemini identifies relevant information and returns structured JSON containing technical skills, soft skills, education, projects, experience, and certifications.

### Step 5: AI Job Description Analysis

The job analysis service sends the provided job description to Gemini.

It identifies technical skills and separates them into required and preferred categories.

### Step 6: Skill Matching

The application compares the extracted resume skills against the job requirements using the `calculateMatch` utility.

The matching logic:
- Normalizes skill names.
- Handles common skill aliases and naming variations.
- Identifies matched required skills.
- Identifies missing required skills.
- Identifies matched preferred skills.
- Identifies missing preferred skills.

### Step 7: Compatibility Score Calculation

The application calculates an overall compatibility score using the matched skills and the weighted importance of required and preferred skills.

### Step 8: Results and Improvement Suggestions

The frontend displays the analysis results through the dashboard.

Users can review their compatibility score, extracted resume information, matched and missing skills, and improvement suggestions.

---

## Project Structure

```text
RoleFit-AI/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── Scoreboard.jsx
│   │   └── SkillComparison.jsx
│   │
│   ├── pages/
│   │   └── AnalysisForm.jsx
│   │
│   ├── utils/
│   │   └── calculateMatch.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── services/
│   │   │   ├── resumeAnalyzer.js
│   │   │   ├── jobAnalyzer.js
│   │   │   └── geminiRequest.js
│   │   │
│   │   ├── utils/
│   │   │   └── pdfExtractor.js
│   │   │
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── screenshots/
│
├── public/
├── index.html
├── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:
- Node.js and npm
- Git
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd RoleFit-AI
```

### 2. Install Frontend Dependencies

Run the following command from the project root:

```bash
npm install
```

### 3. Install Backend Dependencies

Navigate to the server directory:

```bash
cd server
```

Install the backend dependencies:

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following variables:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5000
```

Replace `your_gemini_api_key` with your own Gemini API key.

**Security:** Never commit your `.env` file or expose your API key publicly. Keep it in `.gitignore`.

### 5. Start the Backend Server

From the `server` directory, run:

```bash
npm run dev
```

The backend server will run at:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open a second terminal in the project root directory.

Run:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser to use RoleFit AI.

---

## Future Improvements

Some possible improvements for future versions include:

- More advanced semantic skill matching.
- Support for DOCX and additional resume formats.
- More detailed resume improvement recommendations.
- Resume analysis history.
- User authentication and personalized dashboards.
- Saving and comparing multiple resume analyses.
- Exporting analysis results as a downloadable report.

## Author

Developed as an AI-powered resume analysis and job matching system.

---

**RoleFit AI – Understand Your Skills. Identify Your Gaps. Improve Your Career Opportunities.**
