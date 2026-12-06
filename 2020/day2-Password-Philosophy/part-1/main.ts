import { passwordPolicies } from "../input.ts";

// 1-3 a: abcde
// 1-3 b: cdefg
// 2-9 c: ccccccccc

// input -> [
// { min: 1, max: 3, letter : a, password: "abcde" }, 
// { min: 1, max: 3, letter : b, password: "cdefg" },
// { min: 2, max: 9, letter : c, password: "ccccccccc" },
// ]

// output -> { "Total valid passwords" : 2 }

const parsePasswordRecords = (rawPasswordRecords) => {
    const passwordPolicy = rawPasswordRecords.split("\n");
    
    return passwordPolicy.map(policy => {
        const parsedPolicy = policy.split(":");
        const parsedRule = parsedPolicy[0].split(" ");
        const minMax = parsedRule[0].split("-");
        
        return {
            "min" : parseInt(minMax[0]),
            "max" : parseInt(minMax[1]),
            "letter" : parsedRule[1],
            "password" : parsedPolicy[1].trimStart()
        }
    })
}

const isPasswordValid = (record) => {
    const password = record.password.split("");
    const letterCount = password.filter((letter) => letter === record.letter).length;
    
    return record.min <= letterCount && record.max >= letterCount;
}

const findTotalValidPasswords = (passwordRecords) => passwordRecords.filter(isPasswordValid).length;

const main = (rawPasswordRecords) => {
    const passwordRecords = parsePasswordRecords(rawPasswordRecords);
    const result = findTotalValidPasswords(passwordRecords) 

    return result;
}

const result = main(passwordPolicies);
console.log(result);
