import { entries } from "../input.js";

const productOfExpense = (expenseOne, expenseTwo, expenseThree) => {
    return expenseOne * expenseTwo * expenseThree;
}

const findThirdExpense = (expenseOne, expenseTwo) => 2020 - (expenseOne + expenseTwo);

let iterations = 0

const isThirdExpenseAvailable = (entries, thirdExpense, currentIndex, nextIndex) => {
    return entries.findLast((entry, i) => {
        iterations++
        if(i !== currentIndex && i !== nextIndex) {            
            return entry === thirdExpense;
        }
    })
}

const processEntries = (entries) => {
    let currentIndex = 0;

    for (const expense of entries) {
        let nextIndex = currentIndex + 1;
    
        for (let nextIndex = currentIndex + 1; nextIndex < entries.length; nextIndex++) {
            const thirdExpense = findThirdExpense(expense, entries[nextIndex]);
            
            if(isThirdExpenseAvailable(entries, thirdExpense, currentIndex, nextIndex) !== undefined) {
            console.log(iterations);

                return productOfExpense(expense, entries[nextIndex], thirdExpense);
            }
        }
    
        currentIndex++;
    }
}

const parseEntries = (rawEntries) => rawEntries.split("\n").map((entry) => parseInt(entry));

const main = (rawEntries) => {
    const entries = parseEntries(rawEntries);
    const result = processEntries(entries);

    return result;
}

const result = main(entries);
console.log(result);
