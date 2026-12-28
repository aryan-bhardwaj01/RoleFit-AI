
function Scoreboard({ result }) {
    if (!result) return null;

    const {
        overallScore,
        totalMatched,
        totalMissing,
        matchedRequired,
        missingRequired,
        matchedPreferred
    } = result;

    return (
        <section className="scoreboard">

            <div className="scoreboard-heading">
                <div>
                    <span className="section-tag">
                        YOUR MATCH RESULTS
                    </span>
                    <h2>Compatibility Score</h2>
                </div>

                <span className="score-status">
                    Analysis Complete
                </span>
            </div>

            <div className="score-circle"
                style={{
                    background: `conic-gradient(#315efb ${overallScore}%, #e9edf7 0)`
                }}
            >
                <div>
                    <h2>{overallScore}%</h2>
                    <span>Overall Match</span>
                </div>
            </div>

            <div className="score-stats">

                <div className="score-stat-card">
                    <h3>{totalMatched}</h3>
                    <p>Matched Skills</p>
                </div>

                <div className="score-stat-card">
                    <h3>{totalMissing}</h3>
                    <p>Missing Skills</p>
                </div>

                <div className="score-stat-card">
                    <h3>{matchedRequired.length}</h3>
                    <p>Required Matched</p>
                </div>

                <div className="score-stat-card">
                    <h3>{matchedPreferred.length}</h3>
                    <p>Preferred Matched</p>
                </div>

            </div>

            <div className="score-summary">
                <p>
                    You matched {matchedRequired.length} out of{" "}
                    {matchedRequired.length + missingRequired.length}{" "}
                    required skills.
                </p>
            </div>

        </section>
    );
}

export default Scoreboard;
