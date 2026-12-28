
function Features() {
    return (
        <>
            {/* FEATURES SECTION */}
            <section className="features-section" id="features">

                <div className="section-heading">
                    <span className="section-tag">
                        WHAT ROLEFIT AI OFFERS
                    </span>

                    <h2>Everything You Need to Improve Your Resume</h2>

                    <p>
                        Understand your resume, identify skill gaps,
                        and prepare for your next career opportunity.
                    </p>
                </div>

                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon">📄</div>
                        <h3>AI Resume Analysis</h3>
                        <p>
                            Extract important information from your resume,
                            including technical skills, education, projects,
                            experience, and certifications.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <h3>Job Skill Matching</h3>
                        <p>
                            Compare your resume skills with the required
                            and preferred skills mentioned in a job description.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h3>Compatibility Score</h3>
                        <p>
                            Understand how closely your current skills
                            match the requirements of a particular job.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">💡</div>
                        <h3>Resume Improvement</h3>
                        <p>
                            Receive practical suggestions to improve
                            missing skills and strengthen your resume.
                        </p>
                    </div>

                </div>

            </section>


            {/* HOW IT WORKS SECTION */}
            <section className="how-it-works-section" id="how-it-works">

                <div className="section-heading">
                    <span className="section-tag">
                        SIMPLE PROCESS
                    </span>

                    <h2>How RoleFit AI Works</h2>

                    <p>
                        Get your job compatibility report in four
                        straightforward steps.
                    </p>
                </div>

                <div className="steps-grid">

                    <div className="step-card">
                        <span className="step-number">01</span>
                        <h3>Upload Your Resume</h3>
                        <p>
                            Upload your existing resume in PDF format.
                        </p>
                    </div>

                    <div className="step-card">
                        <span className="step-number">02</span>
                        <h3>Enter Job Description</h3>
                        <p>
                            Paste the job description you want to compare
                            your resume against.
                        </p>
                    </div>

                    <div className="step-card">
                        <span className="step-number">03</span>
                        <h3>AI Analysis</h3>
                        <p>
                            AI extracts resume information and identifies
                            the skills required for the job.
                        </p>
                    </div>

                    <div className="step-card">
                        <span className="step-number">04</span>
                        <h3>Get Your Results</h3>
                        <p>
                            View your compatibility score, missing skills,
                            and resume improvement suggestions.
                        </p>
                    </div>

                </div>

            </section>
        </>
    );
}

export default Features;
