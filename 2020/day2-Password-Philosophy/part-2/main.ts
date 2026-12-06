import { passwordPolicies } from "../input.ts";

// 1-3 a: abcde
// 1-3 b: cdefg
// 2-9 c: ccccccccc

// input -> [
// { firstIndex: 1, secondIndex: 3, letter : a, password: "abcde" }, 
// { firstIndex: 1, secondIndex: 3, letter : b, password: "cdefg" },
// { firstIndex: 2, secondIndex: 9, letter : c, password: "ccccccccc" },
// ]

// output -> { "Total valid passwords" : 1 }

const parsePasswordRecords = (rawPasswordRecords) => {
    const passwordPolicy = rawPasswordRecords.split("\n");
    
    return passwordPolicy.map(policy => {
        const parsedPolicy = policy.split(":");
        const parsedRule = parsedPolicy[0].split(" ");
        const minMax = parsedRule[0].split("-");
        
        return {
            "firstIndex" : parseInt(minMax[0]),
            "secondIndex" : parseInt(minMax[1]),
            "letter" : parsedRule[1],
            "password" : parsedPolicy[1].trimStart()
        }
    })
}

const isPasswordValid = (policy) => {
    const password = policy.password.split("");
    const indexedLetters = [password[policy.firstIndex - 1], password[policy.secondIndex - 1]];

    const matchedLettersCount = indexedLetters.filter(letter => letter === policy.letter).length;

    return matchedLettersCount === 1;
}

const findTotalValidPasswords = (passwordRecords) => passwordRecords.filter(isPasswordValid).length;

const main = (rawPasswordRecords) => {
    const passwordRecords = parsePasswordRecords(rawPasswordRecords)
    const result = findTotalValidPasswords(passwordRecords) 

    return result;
}

const result = main(passwordPolicies);
console.log(result);
