import {test, expect, it, describe} from 'vitest';
import {isValidPassword, gradeCalculate} from '../src/main';

describe("PasswordValidator", () => {
    it("Should return true if the input of the password is greater than or equal to 8", () => {
        const num = isValidPassword("12345678");
        expect(num).toBe(false);
    });

    it("Should return false if the input  is less than or equal to 8", () => {
        const num = isValidPassword("noilee");
        expect(num).toBe(false);
    });

    it("Should return false, if no input", () => {
        const num = isValidPassword("");
        expect(num).toBe(false);
    });

    it("Should return true, if the input contains uppercase letters", () => {
        const num = isValidPassword("Password123");
        expect(num).toBe(true);
    });

    it("Should return false, if the input does not have uppercase letters", () => {
        const num = isValidPassword("password123");
        expect(num).toBe(false);
    });
});

describe("grades calculator", () => {
    it("if the input is empty, return INC", () => {
        const prelim = 0;
        const midterm = 56;
        const final = 12;
        const lab =12;
        const result = gradeCalculate(prelim, midterm, final, lab);
        expect(result).toBe("Null");
    });

    it("if the input is greater or equal to 94, return 1.25", () => {
        const prelim = 15;
        const midterm = 10;
        const final = 50;
        const lab = 20;
        const result = gradeCalculate(prelim, midterm, final, lab);
        expect(result).toBe(1.25);
    });

    it("if the input is negative, return failure", () => {
        const prelim = -15;
        const midterm = 10;
        const final = 50;
        const lab = 20;
        const result = gradeCalculate(prelim, midterm, final, lab);
        expect(result).toBe("Error");
    })

    it("if the result is a total of greater than one hundred, return overloaded", () => {
        const prelim = 100;
        const midterm = 10;
        const final = 50;
        const lab = 20;
        const result = gradeCalculate(prelim, midterm, final, lab);
        expect(result).toBe("Overloaded");
    })
})

