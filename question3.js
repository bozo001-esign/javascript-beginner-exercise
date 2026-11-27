// Question 3: Grading system

function grade(marks) {

    // Check if marks are invalid
    if (marks < 0 || marks > 100) {
        return "Invalid";
    }

    // Check for grade A
    else if (marks >= 80) {
        return "A";
    }

    // Check for grade B
    else if (marks >= 70) {
        return "B";
    }

    // Check for grade C
    else if (marks >= 60) {
        return "C";
    }

    // Check for grade D
    else if (marks >= 50) {
        return "D";
    }

    // Otherwise, grade E
    else {
        return "E";
    }
}

// Test the function
console.log(grade(95));
console.log(grade(80));
console.log(grade(79));
console.log(grade(65));
console.log(grade(50));
console.log(grade(49));
console.log(grade(101));
console.log(grade(-5));