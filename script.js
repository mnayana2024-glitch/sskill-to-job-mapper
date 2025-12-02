// Predefined Job-Skill Dataset
const job_skills = {
    "Web Developer": ["HTML", "CSS", "JavaScript", "React", "Git"],
    "Data Analyst": ["Python", "Excel", "SQL", "Statistics", "Data Visualization"],
    "Cyber Security Specialist": ["Networking", "Linux", "Firewalls", "Ethical Hacking", "Python"],
    "Android Developer": ["Java", "Kotlin", "Android Studio", "XML"],
    "AI/ML Engineer": ["Python", "Machine Learning", "Deep Learning", "Numpy", "Pandas"]
};

// Skill Learning Resources
const skill_resources = {
    "HTML": "W3Schools HTML Tutorial",
    "CSS": "W3Schools CSS Tutorial",
    "JavaScript": "freeCodeCamp JavaScript Course",
    "React": "Codecademy React Course",
    "Git": "LinkedIn Learning Git Course",
    "Python": "Python for Beginners - YouTube",
    "Excel": "Microsoft Excel Beginner Tutorials",
    "SQL": "Khan Academy SQL Course",
    "Statistics": "Crash Course Statistics",
    "Data Visualization": "Tableau Public Training",
    "Networking": "Cisco Networking Basics",
    "Linux": "Linux Basics - edX",
    "Firewalls": "Network Security Basics",
    "Ethical Hacking": "Cybrary Ethical Hacking Course",
    "Java": "Java Tutorial for Beginners",
    "Kotlin": "Android Developers Kotlin Course",
    "Android Studio": "Android Development - Google",
    "XML": "W3Schools XML Tutorial",
    "Machine Learning": "Coursera ML by Andrew Ng",
    "Deep Learning": "DeepLearning.AI Course",
    "Numpy": "NumPy Tutorial",
    "Pandas": "Pandas Data Analysis Tutorial"
};

// Matching Logic
function matchSkills() {
    let userInput = document.getElementById("skillsInput").value;
    let userSkills = userInput.split(",").map(s => s.trim());

    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "<h3>Best Job Matches:</h3>";

    let results = [];

    for (let job in job_skills) {
        let requiredSkills = job_skills[job];
        let matched = userSkills.filter(skill => requiredSkills.includes(skill));
        let missing = requiredSkills.filter(skill => !userSkills.includes(skill));
        let score = (matched.length / requiredSkills.length) * 100;

        results.push({ job, score, matched, missing });
    }

    results.sort((a, b) => b.score - a.score);

    results.slice(0, 3).forEach(result => {
        resultsDiv.innerHTML += `
            <p><strong>${result.job}</strong> - Match: ${result.score.toFixed(1)}%</p>
            <p>✔ Matched: ${result.matched.join(", ") || "None"}</p>
            <p>❌ Missing: ${result.missing.join(", ") || "None"}</p>
            <p>📌 Suggestions:</p>
            <ul>
                ${result.missing.slice(0, 3).map(skill => `
                    <li>${skill} → ${skill_resources[skill]}</li>
                `).join("")}
            </ul>
            <hr>
        `;
    });
}