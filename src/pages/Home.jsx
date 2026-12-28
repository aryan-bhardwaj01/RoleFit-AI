
import Navbar from "../components/Navbar"
import AnalysisForm from "../components/AnalysisForm"
function Home() {
  return (
    <>
      <Navbar />

      <main id="home">
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-tag">
              AI-POWERED RESUME INTELLIGENCE
            </span>

            <h1>
              Your Resume.
              <br />
              Your Next <span>Opportunity.</span>
            </h1>

            <p>
              Discover how well your resume matches your dream job.
              Identify missing skills and get actionable AI-powered
              recommendations to improve your career opportunities.
            </p>

            <div className="hero-actions">
              <button className="primary-button">
                Analyze My Resume →
              </button>

              <button className="secondary-button">
                Explore Features
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <h3>Smart</h3>
                <p>Resume Analysis</p>
              </div>

              <div>
                <h3>Clear</h3>
                <p>Skill Gap Detection</p>
              </div>

              <div>
                <h3>AI</h3>
                <p>Career Insights</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="analysis-card">
              <div className="card-header">
                <div>
                  <span className="card-label">ANALYSIS PREVIEW</span>
                  <h3>Resume Match</h3>
                </div>

                <span className="status-dot"></span>
              </div>

              <div className="score-circle">
                <div>
                  <h2>85%</h2>
                  <span>Match Score</span>
                </div>
              </div>

              <div className="skill-section">
                <h4>Skill Compatibility</h4>

                <div className="skill-row">
                  <span>JavaScript</span>
                  <span className="matched">Matched</span>
                </div>

                <div className="skill-row">
                  <span>React</span>
                  <span className="matched">Matched</span>
                </div>

                <div className="skill-row">
                  <span>Node.js</span>
                  <span className="matched">Matched</span>
                </div>

                <div className="skill-row">
                  <span>Docker</span>
                  <span className="missing">Missing</span>
                </div>
              </div>

              <div className="recommendation">
                <span>✦ AI INSIGHT</span>
                <p>
                  Consider highlighting your backend development
                  experience to strengthen your profile.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <span className="section-tag">WHAT WE OFFER</span>

          <h2>Everything you need to understand your resume</h2>

          <div className="feature-grid">
            <article className="feature-card">
              <span>01</span>
              <h3>Resume Analysis</h3>
              <p>
                Extract and understand important information
                from your resume.
              </p>
            </article>

            <article className="feature-card">
              <span>02</span>
              <h3>Skill Matching</h3>
              <p>
                Compare your skills with the requirements
                of a job description.
              </p>
            </article>

            <article className="feature-card">
              <span>03</span>
              <h3>AI Recommendations</h3>
              <p>
                Receive practical suggestions to improve
                your resume without inventing experience.
              </p>
            </article>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <span className="section-tag">SIMPLE WORKFLOW</span>
          <h2>How RoleFit AI works</h2>

          <div className="steps-grid">
            <div>
              <span>01</span>
              <h3>Upload Resume</h3>
              <p>Upload your existing resume in PDF format.</p>
            </div>

            <div>
              <span>02</span>
              <h3>Add Job Description</h3>
              <p>Paste the job description you want to target.</p>
            </div>

            <div>
              <span>03</span>
              <h3>Analyze & Improve</h3>
              <p>Understand your compatibility and receive suggestions.</p>
            </div>
          </div>
        </section>
        <AnalysisForm />
      </main>

      <footer className="footer">
        <h3>RoleFit AI</h3>
        <p>Make your resume work smarter.</p>
        <span>© 2026 RoleFit AI. All rights reserved.</span>
      </footer>
    </>
  )
}

export default Home
