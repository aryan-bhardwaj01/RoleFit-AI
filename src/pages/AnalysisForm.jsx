
import { useState } from "react";

import { calculateMatch } from "../utils/calculateMatch";

import Scoreboard from "../components/Scoreboard";
import SkillComparison from "../components/SkillComparison";

// Recommendations for commonly requested skills.
const skillSuggestions = {
    postgresql: {
        learn: "Learn relational database concepts, PostgreSQL queries, joins, constraints, and indexing.",
        action: "Build a Node.js application connected to PostgreSQL. Create related tables and implement CRUD operations.",
        resume: "Designed and implemented a relational database using PostgreSQL, including table relationships, constraints, and SQL queries."
    },

    "database design": {
        learn: "Understand relational database design, normalization, primary keys, foreign keys, and relationships.",
        action: "Design the database schema for an e-commerce or student management application.",
        resume: "Designed a relational database schema with normalized tables, primary keys, foreign keys, and relationships."
    },

    typescript: {
        learn: "Learn TypeScript types, interfaces, type aliases, and generics.",
        action: "Convert an existing React JavaScript project into TypeScript.",
        resume: "Developed type-safe React components using TypeScript interfaces, types, and reusable structures."
    },

    docker: {
        learn: "Understand Docker images, containers, Dockerfiles, and environment configuration.",
        action: "Create a Dockerfile and containerize an existing React and Node.js application.",
        resume: "Containerized a full-stack application using Docker and configured its development environment."
    },

    "cloud deployment": {
        learn: "Understand hosting, environment variables, deployment configuration, and production builds.",
        action: "Deploy a full-stack application and configure its frontend and backend environments.",
        resume: "Deployed a full-stack web application with configured production environments and hosting."
    },

    aws: {
        learn: "Understand AWS fundamentals and services such as EC2, S3, and deployment services.",
        action: "Deploy a small application using an appropriate AWS service.",
        resume: "Implemented and deployed a web application using AWS services."
    },

    vercel: {
        learn: "Understand production builds, environment variables, and frontend deployment.",
        action: "Deploy a React application through Vercel and configure its production environment.",
        resume: "Deployed a React application using Vercel and configured its production environment."
    },

    "authentication and authorization": {
        learn: "Understand authentication, authorization, password hashing, tokens, and role-based access.",
        action: "Implement registration, login, protected routes, and role-based access in a full-stack project.",
        resume: "Implemented user authentication and role-based authorization to manage secure access to application resources."
    },

    authentication: {
        learn: "Learn login flows, password hashing, sessions, and token-based authentication.",
        action: "Implement registration and login functionality in a full-stack application.",
        resume: "Implemented user authentication with secure password handling and token-based login."
    },

    authorization: {
        learn: "Understand user roles, permissions, protected routes, and access control.",
        action: "Build role-based access control for different types of application users.",
        resume: "Implemented role-based authorization to control access to application features."
    },

    "ai integration": {
        learn: "Understand AI APIs, prompt construction, request handling, and response processing.",
        action: "Integrate an AI API into an application and handle errors and structured responses.",
        resume: "Integrated an AI API into a web application to process user inputs and generate structured responses."
    },

    "third party apis": {
        learn: "Learn API requests, JSON responses, HTTP status codes, and error handling.",
        action: "Integrate an external API into a project and handle loading states and failed requests.",
        resume: "Integrated third-party APIs into a web application with response processing and error handling."
    },

    "rest api development": {
        learn: "Understand REST principles, HTTP methods, status codes, middleware, and validation.",
        action: "Build an Express.js REST API with GET, POST, PUT, and DELETE endpoints.",
        resume: "Developed RESTful APIs using Express.js with request validation and error handling."
    },

    sql: {
        learn: "Learn SQL queries, joins, grouping, filtering, subqueries, and database operations.",
        action: "Build a database-driven application using SQL and demonstrate complex queries.",
        resume: "Developed SQL queries involving joins, filtering, aggregation, and relational data operations."
    },

    "react js": {
        learn: "Understand React components, props, state, hooks, and component reusability.",
        action: "Build a React application with reusable components and API integration.",
        resume: "Developed reusable React components using hooks, state management, and API integration."
    },

    "node js": {
        learn: "Understand Node.js, asynchronous JavaScript, modules, and server-side development.",
        action: "Build a backend application using Node.js and connect it to a database.",
        resume: "Developed server-side functionality using Node.js and integrated database operations."
    },

    "express js": {
        learn: "Learn Express routing, middleware, controllers, validation, and error handling.",
        action: "Build a REST API using Express.js with organized routes and middleware.",
        resume: "Developed backend APIs using Express.js with routing, middleware, and error handling."
    },

    git: {
        learn: "Understand commits, branches, merging, and version control workflows.",
        action: "Use Git to manage your projects with meaningful commits and branches.",
        resume: "Managed project development using Git, including version control and branch management."
    },

    github: {
        learn: "Learn repository management, README documentation, branches, and pull requests.",
        action: "Publish your projects with clear documentation and maintain a meaningful commit history.",
        resume: "Maintained project repositories on GitHub with documentation and version-controlled code."
    },

    html: {
        learn: "Understand semantic HTML, document structure, forms, and accessibility.",
        action: "Build accessible web pages with semantic HTML elements.",
        resume: "Developed structured web pages using semantic HTML elements and accessible forms."
    },

    css: {
        learn: "Understand responsive design, Flexbox, Grid, media queries, and CSS layouts.",
        action: "Build a responsive website that works across desktop, tablet, and mobile screens.",
        resume: "Developed responsive user interfaces using CSS Flexbox, Grid, and media queries."
    }
};

// Normalize skill names to improve matching with suggestion keys.
function normalizeSkill(skill) {
    return String(skill)
        .toLowerCase()
        .trim()
        .replace(/[._-]/g, " ")
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, " ");
}

// Generate improvement recommendations from missing skills.
function getResumeSuggestions(matchResult) {
    if (!matchResult) return [];

    const missingSkills = [
        ...(matchResult.missingRequired || []).map(skill => ({
            skill,
            priority: "Required"
        })),

        ...(matchResult.missingPreferred || []).map(skill => ({
            skill,
            priority: "Preferred"
        }))
    ];

    // Avoid duplicate suggestions.
    const seen = new Set();

    const uniqueSkills = missingSkills.filter(item => {
        const key = normalizeSkill(item.skill);

        if (seen.has(key)) return false;

        seen.add(key);
        return true;
    });

    return uniqueSkills.map(item => {
        const key = normalizeSkill(item.skill);

        const suggestion = skillSuggestions[key] || {
            learn: `Understand the fundamentals and practical applications of ${item.skill}.`,
            action: `Build a small project that demonstrates your ability to use ${item.skill}.`,
            resume: `Used ${item.skill} to implement relevant functionality in a practical project.`
        };

        return {
            ...item,
            ...suggestion
        };
    });
}

function AnalysisForm() {

    const [analysis, setAnalysis] = useState(null);
    const [jobAnalysis, setJobAnalysis] = useState(null);

    const [resume, setResume] = useState(null);
    const [jobDescription, setJobDescription] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const matchResult =
        analysis && jobAnalysis
            ? calculateMatch(analysis, jobAnalysis)
            : null;

    const resumeSuggestions = getResumeSuggestions(matchResult);

    // Handle resume upload.
    function handleFileChange(event) {

        const file = event.target.files[0];

        if (!file) return;

        if (file.type !== "application/pdf") {
            setError("Please upload a PDF file.");
            setResume(null);
            setAnalysis(null);
            setJobAnalysis(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("File size must be less than 5 MB.");
            setResume(null);
            setAnalysis(null);
            setJobAnalysis(null);
            return;
        }

        setError("");
        setAnalysis(null);
        setJobAnalysis(null);
        setResume(file);
    }

    // Submit resume and job description to backend.
    async function handleSubmit(event) {

        event.preventDefault();

        if (!resume) {
            setError("Please upload your resume.");
            return;
        }

        if (!jobDescription.trim()) {
            setError("Please enter a job description.");
            return;
        }

        setError("");
        setAnalysis(null);
        setJobAnalysis(null);
        setLoading(true);

        const formData = new FormData();

        formData.append("resume", resume);
        formData.append("jobDescription", jobDescription);

        try {

            const response = await fetch(
                "http://localhost:5000/api/analyze",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Something went wrong."
                );
            }

            if (!data.analysis || !data.jobAnalysis) {
                throw new Error(
                    "Incomplete analysis received from server."
                );
            }

            setAnalysis(data.analysis);
            setJobAnalysis(data.jobAnalysis);

            console.log("Backend response:", data);

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }
    }

    return (

        <section
            className="analysis-section"
            id="analyze"
        >

            <div className="analysis-heading">

                <span className="section-tag">
                    START YOUR ANALYSIS
                </span>

                <h2>Let's understand your career fit.</h2>

                <p>
                    Upload your resume and provide the job description
                    to discover your compatibility.
                </p>

            </div>

            {/* INPUT FORM */}

            <form
                className="analysis-form"
                onSubmit={handleSubmit}
            >

                <div className="form-group">

                    <label htmlFor="resume">
                        Upload your resume
                    </label>

                    <div className="upload-box">

                        <span className="upload-icon">↑</span>

                        <h3>
                            {resume
                                ? resume.name
                                : "Choose your resume"}
                        </h3>

                        <p>
                            PDF files only · Maximum size 5 MB
                        </p>

                        <input
                            type="file"
                            id="resume"
                            accept=".pdf,application/pdf"
                            onChange={handleFileChange}
                        />

                    </div>

                </div>

                <div className="form-group">

                    <label htmlFor="jobDescription">
                        Job Description
                    </label>

                    <textarea
                        id="jobDescription"
                        placeholder="Paste the complete job description here..."
                        value={jobDescription}
                        onChange={(event) =>
                            setJobDescription(event.target.value)
                        }
                        rows="9"
                    />

                    <span className="character-count">
                        {jobDescription.length} characters
                    </span>

                </div>

                {error && (
                    <p className="form-error">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className="primary-button submit-button"
                    disabled={loading}
                >

                    {loading
                        ? "Analyzing Resume..."
                        : "Analyze My Resume →"}

                </button>

            </form>

            {/* COMPATIBILITY RESULTS */}

            {matchResult && (

                <div className="matching-results">

                    <h2 className="results-title">
                        Your Job Compatibility Report
                    </h2>

                    <Scoreboard result={matchResult} />

                    <SkillComparison result={matchResult} />

                </div>

            )}

            {/* RESUME IMPROVEMENT SUGGESTIONS */}

            {matchResult && (

                <div className="suggestions-section">

                    <div className="suggestions-heading">

                        <span className="section-tag">
                            IMPROVE YOUR RESUME
                        </span>

                        <h2>Your Personal Resume Improvement Plan</h2>

                        <p>
                            Discover what to learn, which projects to build,
                            and how to present your experience more effectively.
                        </p>

                    </div>

                    {resumeSuggestions.length > 0 ? (

                        <div className="suggestions-list">

                            {resumeSuggestions.map((item, index) => (

                                <div
                                    className="suggestion-card"
                                    key={`${item.skill}-${index}`}
                                >

                                    <div className="suggestion-card-header">

                                        <h3>{item.skill}</h3>

                                        <span
                                            className={
                                                item.priority === "Required"
                                                    ? "priority-required"
                                                    : "priority-preferred"
                                            }
                                        >
                                            {item.priority}
                                        </span>

                                    </div>

                                    <div className="suggestion-detail">

                                        <h4>📚 What to Learn</h4>

                                        <p>{item.learn}</p>

                                    </div>

                                    <div className="suggestion-detail">

                                        <h4>🛠️ Practical Action</h4>

                                        <p>{item.action}</p>

                                    </div>

                                    <div className="resume-example">

                                        <h4>Resume Description Example</h4>

                                        <p>{item.resume}</p>

                                        <span>
                                            Example only — use after gaining
                                            the experience described.
                                        </span>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="suggestion-success">

                            <h3>Great job!</h3>

                            <p>
                                Your resume covers all the skills
                                identified in this job description.
                                Continue strengthening your projects
                                and practical experience.
                            </p>

                        </div>

                    )}

                    <p className="suggestions-note">
                        These recommendations are based on the skills
                        missing from your current resume. Never claim
                        skills or experience you do not have.
                    </p>

                </div>

            )}

            {/* RESUME ANALYSIS RESULTS */}

            {analysis && (

                <div className="analysis-results">

                    <h2>Resume Analysis Results</h2>

                    <div>

                        <h3>Technical Skills</h3>

                        <ul>
                            {(analysis.technicalSkills || []).map(
                                (skill, index) => (
                                    <li key={index}>{skill}</li>
                                )
                            )}
                        </ul>

                    </div>

                    <div>

                        <h3>Soft Skills</h3>

                        <ul>
                            {(analysis.softSkills || []).map(
                                (skill, index) => (
                                    <li key={index}>{skill}</li>
                                )
                            )}
                        </ul>

                    </div>

                    <div>

                        <h3>Education</h3>

                        {(analysis.education || []).map((item, index) => (

                            <div key={index}>

                                <h4>{item.degree}</h4>

                                <p>{item.institution}</p>

                                <p>Duration: {item.duration}</p>

                                <p>
                                    CGPA: {item.cgpa || "Not provided"}
                                </p>

                            </div>

                        ))}

                    </div>

                    <div>

                        <h3>Projects</h3>

                        {(analysis.projects || [])
                            .filter(item =>
                                item.title ||
                                (item.details || []).length > 0
                            )
                            .map((item, index) => (

                                <div key={index}>

                                    {item.title && (
                                        <h4>{item.title}</h4>
                                    )}

                                    <ul>

                                        {(item.details || []).map(
                                            (detail, detailIndex) => (

                                                <li key={detailIndex}>
                                                    {detail}
                                                </li>

                                            )
                                        )}

                                    </ul>

                                </div>

                            ))}

                    </div>

                    <div>

                        <h3>Experience</h3>

                        {(analysis.experience || []).map((item, index) => (

                            <div key={index}>

                                <h4>{item.role}</h4>

                                <p>{item.company}</p>

                                <p>Duration: {item.duration}</p>

                                <h5>Responsibilities</h5>

                                <ul>

                                    {(item.responsibilities || []).map(
                                        (responsibility, responsibilityIndex) => (

                                            <li key={responsibilityIndex}>
                                                {responsibility}
                                            </li>

                                        )
                                    )}

                                </ul>

                            </div>

                        ))}

                    </div>

                    <div>

                        <h3>Certifications</h3>

                        <ul>

                            {(analysis.certifications || []).map(
                                (item, index) => (
                                    <li key={index}>{item}</li>
                                )
                            )}

                        </ul>

                    </div>

                </div>

            )}

            {/* JOB DESCRIPTION ANALYSIS RESULTS */}

            {jobAnalysis && (

                <div className="analysis-results">

                    <h2>Job Description Analysis</h2>

                    <div>

                        <h3>Required Skills</h3>

                        <ul>

                            {(jobAnalysis.requiredSkills || []).map(
                                (skill, index) => (
                                    <li key={index}>{skill}</li>
                                )
                            )}

                        </ul>

                    </div>

                    <div>

                        <h3>Preferred Skills</h3>

                        <ul>

                            {(jobAnalysis.preferredSkills || []).map(
                                (skill, index) => (
                                    <li key={index}>{skill}</li>
                                )
                            )}

                        </ul>

                    </div>

                </div>

            )}

        </section>

    );
}

export default AnalysisForm;
