
const skillAliases = {
    html: ["html", "html5", "hypertext markup language"],
    css: ["css", "css3", "cascading style sheets"],

    "react.js": ["react", "react.js", "reactjs"],
    "node.js": ["node", "node.js", "nodejs"],
    "express.js": ["express", "express.js", "expressjs"],

    "rest api development": [
        "rest api development",
        "rest api",
        "rest apis",
        "restful api",
        "restful apis",
        "rest api design"
    ],

    sql: [
        "sql",
        "structured query language",
        "mysql",
        "postgresql",
        "postgres",
        "sqlite",
        "sql server",
        "mssql"
    ],

    postgresql: [
        "postgresql",
        "postgres",
        "postgresql database"
    ],

    mysql: ["mysql", "my sql"],

    sqlite: ["sqlite", "sqlite3"],

    "sql server": [
        "sql server",
        "microsoft sql server",
        "mssql"
    ],

    typescript: ["typescript", "type script"],
    git: ["git", "version control with git"],
    github: ["github", "git hub"],

    "database design": [
        "database design",
        "database schema design",
        "schema design"
    ],

    "cloud deployment": [
        "cloud deployment",
        "cloud hosting",
        "deployment to cloud"
    ],

    aws: ["aws", "amazon web services"],
    vercel: ["vercel"],

    "authentication and authorization": [
        "authentication and authorization",
        "authentication",
        "authorization",
        "auth",
        "auth and authorization"
    ],

    authentication: ["authentication", "auth"],
    authorization: ["authorization", "access control"],

    "ai integration": [
        "ai integration",
        "artificial intelligence integration",
        "integration of ai"
    ],

    "third-party apis": [
        "third-party apis",
        "third party apis",
        "external apis",
        "third-party api integration"
    ]
};

function normalize(skill) {
    return String(skill)
        .toLowerCase()
        .trim()
        .replace(/[._-]/g, " ")
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, " ");
}

const normalizedSkillAliases = Object.fromEntries(
    Object.entries(skillAliases).map(([key, aliases]) => [
        normalize(key),
        aliases.map(normalize)
    ])
);

function getAcceptedSkills(jobSkill) {
    const normalizedRequirement = normalize(jobSkill);

    // Check the exact requirement group first.
    if (normalizedSkillAliases[normalizedRequirement]) {
        return new Set(normalizedSkillAliases[normalizedRequirement]);
    }

    // Check whether the requirement matches a known alias.
    for (const aliases of Object.values(normalizedSkillAliases)) {
        if (aliases.includes(normalizedRequirement)) {
            return new Set(aliases);
        }
    }

    return new Set([normalizedRequirement]);
}

function hasMatchingSkill(jobSkill, resumeSkills) {
    const acceptedSkills = getAcceptedSkills(jobSkill);

    return resumeSkills.some(resumeSkill =>
        acceptedSkills.has(normalize(resumeSkill))
    );
}

export function calculateMatch(resumeAnalysis, jobAnalysis) {
    const resumeSkills = [
        ...(Array.isArray(resumeAnalysis?.technicalSkills)
            ? resumeAnalysis.technicalSkills
            : []),
        ...(Array.isArray(resumeAnalysis?.softSkills)
            ? resumeAnalysis.softSkills
            : [])
    ];

    const requiredSkills = Array.isArray(jobAnalysis?.requiredSkills)
        ? jobAnalysis.requiredSkills
        : [];

    const preferredSkills = Array.isArray(jobAnalysis?.preferredSkills)
        ? jobAnalysis.preferredSkills
        : [];

    const matchedRequired = requiredSkills.filter(skill =>
        hasMatchingSkill(skill, resumeSkills)
    );

    const missingRequired = requiredSkills.filter(skill =>
        !hasMatchingSkill(skill, resumeSkills)
    );

    const matchedPreferred = preferredSkills.filter(skill =>
        hasMatchingSkill(skill, resumeSkills)
    );

    const missingPreferred = preferredSkills.filter(skill =>
        !hasMatchingSkill(skill, resumeSkills)
    );

    const requiredWeight = requiredSkills.length ? 80 : 0;
    const preferredWeight = preferredSkills.length ? 20 : 0;

    const totalWeight = requiredWeight + preferredWeight;

    const requiredScore = requiredSkills.length
        ? (matchedRequired.length / requiredSkills.length) * requiredWeight
        : 0;

    const preferredScore = preferredSkills.length
        ? (matchedPreferred.length / preferredSkills.length) * preferredWeight
        : 0;

    const overallScore = totalWeight
        ? Math.round(
            ((requiredScore + preferredScore) / totalWeight) * 100
        )
        : 0;

    return {
        overallScore,
        matchedRequired,
        missingRequired,
        matchedPreferred,
        missingPreferred,
        totalMatched: matchedRequired.length + matchedPreferred.length,
        totalRequired: requiredSkills.length,
        totalPreferred: preferredSkills.length,
        totalMissing: missingRequired.length + missingPreferred.length
    };
}
