
import Scoreboard from "./Scoreboard";

function Hero() {

    const demoResult = {
        overallScore: 85,
        totalMatched: 17,
        totalMissing: 3,
        matchedRequired: [
            "React",
            "JavaScript",
            "HTML"
        ],
        missingRequired: [
            "Node.js",
            "PostgreSQL"
        ],
        matchedPreferred: [
            "Git"
        ],
        missingPreferred: [
            "Docker"
        ]
    };

    return (
        <section className="hero-section">

            <div className="hero-content">

                <span className="hero-tag">
                    AI-POWERED CAREER ANALYSIS
                </span>

                <h1>
                    Find Your Perfect
                    <span> Career Match.</span>
                </h1>

                <p>
                    Analyze your resume, compare your skills
                    with job requirements and discover your
                    career opportunities using Artificial Intelligence.
                </p>

                <div className="hero-actions">

                    <a
                        href="#analyze"
                        className="primary-button"
                    >
                        Analyze My Resume →
                    </a>

                    <a
                        href="#how-it-works"
                        className="secondary-button"
                    >
                        How It Works
                    </a>

                </div>

                <div className="hero-stats">

                    <div>
                        <h3>AI Powered</h3>
                        <p>Resume Analysis</p>
                    </div>

                    <div>
                        <h3>Smart</h3>
                        <p>Skill Matching</p>
                    </div>

                    <div>
                        <h3>Instant</h3>
                        <p>Career Insights</p>
                    </div>

                </div>

            </div>

            <div className="hero-visual">

                <Scoreboard result={demoResult} />

            </div>

        </section>
    );
}

export default Hero;
