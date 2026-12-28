
function SkillComparison({ result }) {
    if (!result) return null;

    return (
        <section className="skill-comparison">

            <div className="skill-box">
                <h2>Matched Skills</h2>

                <p className="skill-description">
                    Skills found in your resume that match the job.
                </p>

                <div className="skill-list">
                    {[
                        ...result.matchedRequired,
                        ...result.matchedPreferred
                    ].map((skill, index) => (
                        <span
                            className="matched-skill"
                            key={index}
                        >
                            ✓ {skill}
                        </span>
                    ))}

                    {result.totalMatched === 0 && (
                        <p>No matching skills found.</p>
                    )}
                </div>
            </div>

            <div className="skill-box">
                <h2>Missing Skills</h2>

                <p className="skill-description">
                    Skills you should consider improving.
                </p>

                <div className="skill-list">
                    {[
                        ...result.missingRequired,
                        ...result.missingPreferred
                    ].map((skill, index) => (
                        <span
                            className="missing-skill"
                            key={index}
                        >
                            + {skill}
                        </span>
                    ))}

                    {result.totalMissing === 0 && (
                        <p>No missing skills found.</p>
                    )}
                </div>
            </div>

        </section>
    );
}

export default SkillComparison;
