// Password Validator function (is ValidPassword)
//If the length of the input is greater than or equal to 8, return true
//If the length of the input is less than 8, return false
// If no input, return false
// If the input contains uppercase letters, return true
// If the input does not have uppercase letters, return false

export function isValidPassword(password) {
    if (!password) return false;
    if (password.length < 8) return false;
    if (!/[A-Z]/.test(password)) return false;
    return true;
};

export function gradeCalculate(prelim, midterm, final, lab) {
    const grades = [prelim, midterm, final, lab];

    // All inputs must be positive numbers
   for (const grade of grades) {
    if (typeof grade !== "number") {
        return "INC";
    }

    if (!Number.isFinite(grade)) {
        return "INC";
    }

    if (grade == 0) {
        return "Null";
    }

    if (grade < 0) {
        return "Error";
    }
}

    const total = prelim + midterm + final + lab;

    if (total > 100) {
        return "Overloaded";
    }

    if (total >= 97) return 1.00;
    if (total >= 94) return 1.25;
    if (total >= 91) return 1.50;
    if (total >= 88) return 1.75;
    if (total >= 85) return 2.00;
    if (total >= 82) return 2.25;
    if (total >= 79) return 2.50;
    if (total >= 76) return 2.75;
    if (total >= 75) return 3.00;

    return 5.00;
} 