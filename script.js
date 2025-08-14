const semesterSubjects = {
    1: [
        { name: "Induction Programme", credit: 0.0 },
        { name: "Matrix and Calculus", credit: 4.0 },
        { name: "Physics for Information Science", credit: 3.0 },
        { name: "Problem Solving and C Programming", credit: 3.0 },
        { name: "Principals of Electrical Engineering", credit: 3.0 },
        { name: "English for Technical Communication", credit: 2.0 },
        { name: "Problem Solving and C Programming Laboratory", credit: 1.0 },
        { name: "Electrical Engineering Laboratory", credit: 1.0 },
        { name: "Physics Laboratory", credit: 1.0 },
        { name: "Heritage of Tamil", credit: 1.0 }
    ],
    2: [
        { name: "Biology for Engineers", credit: 0.0 },
        { name: "Applied Chemistry for Engineers", credit: 3.0 },
        { name: "Differential Equation, Fourier Series and Transforms", credit: 4.0 },
        { name: "Foundations of Data Science", credit: 3.0 },
        { name: "Digital Logic and Design", credit: 3.0 },
        { name: "Communication Skill for Professionals", credit: 1.5 },
        { name: "Data Science Using R Programming Laboratory", credit: 1.0 },
        { name: "Applied Chemistry Laboratory", credit: 1.0 },
        { name: "Tamil and Technology", credit: 1.0 }
    ],
    3: [
        { name: "Discrete Mathematics", credit: 4.0 },
        { name: "Database System Design Laboratory", credit: 1.0 },
        { name: "Data Structures Laboratory", credit: 1.0 },
        { name: "Environmental Science", credit: 0.0 },
        { name: "Object Oriented Programming using Python", credit: 4.0 },
        { name: "Database System Design", credit: 3.0 },
        { name: "Computer Organization", credit: 3.0 },
        { name: "Data Structures", credit: 3.0 },
        { name: "Principles of Operating System", credit: 3.0 }
    ],
    4:[ 
        { name: "Probability and Statistical Techniques", credit: 4.0 },
        { name: "Data Warehousing and Data Mining Laboratory", credit: 1.0 }, 
        { name: "Artificial Intelligence Laboratory", credit: 1.0 }, 
        { name: "Gender Equality", credit: 0.0 }, 
        { name: "Artificial Intelligence", credit: 3.0 }, 
        { name: "Data Warehousing and Data Mining", credit: 3.0 }, 
        { name: "Internet of Things and Sensors", credit: 3.0 }, 
        {name: "Computer Network and Security", credit: 3.0 }, 
        { name: "Algorithm Analysis", credit: 3.0 } 
    ], 
    5:[ 
        { name: "Digital Marketing", credit: 4 }, 
        { name: "Formal Languages and Computing", credit: 3 }, 
        { name: "Machine Learning Techniques", credit: 3 }, 
        { name: "Creative Thinking and Innovation", credit: 2 }, 
        { name: "Machine Learning Techniques Laboratory", credit: 4 }, 
        { name: "Working with Emotional Intelligence", credit: 3 }, 
        { name: "Open Elective", credit: 3 }, 
        { name: "Universal Human Values-||", credit: 2 }, 
        { name: "Reasoning and Aptitude", credit: 4 }, 
        { name: "Soft Skills Laboratory", credit: 4 }, 
        { name: "Linear Algebra", credit: 3 }, 
        { name: "Library/Placement/Mentor", credit: 3 } 
    ], 
    6:[ 

    ], 
    7:[ 

    ], 
    8:[ 
        
    ]
    // Add more semesters here...
};

const gradePoints = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6,
    "C": 5,
    "U": 0,
    "RA": 0,
    "AB": 0,
    "PASS": 5,
    "W": 0,
    "SA": 0
};

let totalGradePointsList = [];
let totalCreditHoursList = [];

function loadSubjects() {
    const sem = document.getElementById('semester').value;
    const container = document.getElementById('subjectList');
    container.innerHTML = "";
    document.getElementById('gpaResult').innerText = "";
    document.getElementById('cgpaResult').innerText = "";

    if (!sem || !semesterSubjects[sem]) return;

    semesterSubjects[sem].forEach((subject) => {
        const div = document.createElement('div');
        div.className = "subject";
        div.innerHTML = `
            <strong>${subject.name}</strong> (Credit: ${subject.credit})<br>
            Grade:
            <select class="grade" data-credit="${subject.credit}">
                <option value="O">O</option>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B+">B+</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="U">U</option>
                <option value="RA">RA</option>
                <option value="AB">AB</option>
                <option value="PASS">PASS</option>
                <option value="W">W</option>
                <option value="SA">SA</option>
            </select>
        `;
        container.appendChild(div);
    });
}

function calculateGPA() {
    const grades = document.querySelectorAll('.grade');
    let totalPoints = 0;
    let totalCredits = 0;

    grades.forEach(grade => {
        const gradeValue = grade.value;
        const gp = gradePoints[gradeValue] || 0; // Use mapped grade points or 0 if invalid
        const credit = parseFloat(grade.dataset.credit);
        totalPoints += gp * credit;
        totalCredits += credit;
    });

    if (totalCredits === 0) return;

    const gpa = (totalPoints / totalCredits).toFixed(2);
    document.getElementById('gpaResult').innerText = `Semester GPA: ${gpa}`;
    return { totalPoints, totalCredits };
}

function addToCGPA() {
    const result = calculateGPA();
    if (!result) return;
    totalGradePointsList.push(result.totalPoints);
    totalCreditHoursList.push(result.totalCredits);
    alert("Semester GPA added to CGPA calculation.");
}

function calculateCGPA() {
    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < totalGradePointsList.length; i++) {
        totalPoints += totalGradePointsList[i];
        totalCredits += totalCreditHoursList[i];
    }

    if (totalCredits === 0) {
        document.getElementById('cgpaResult').innerText = "No semesters added for CGPA.";
        return;
    }

    const cgpa = (totalPoints / totalCredits).toFixed(2);
    document.getElementById('cgpaResult').innerText = `Cumulative GPA (CGPA): ${cgpa}`;
}
