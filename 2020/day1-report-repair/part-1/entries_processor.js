import { entries } from "../input.js";

const isSumCorrect = (expenseOne, expenseTwo) => {
    const comparator = 2020;
    return (expenseOne + expenseTwo) === comparator;
}

const productOfExpense = (expenseOne, expenseTwo) => {
    return expenseOne * expenseTwo;
}

const processEntries = (entries) => {
    let currentIndex = 0;
    
    for (const expense of entries) {
        let nextIndex = currentIndex + 1;
    
        for (let nextIndex = currentIndex + 1; nextIndex < entries.length; nextIndex++) {
            if( isSumCorrect(expense, entries[nextIndex])) {
                return productOfExpense(expense, entries[nextIndex]);
            }
        }
    
        currentIndex++;
    }
}

const parseEntries = (rawEntries) => {
    return rawEntries.split("\n").map((entry) => parseInt(entry));
}

const main = (rawEntries) => {
   const entries = parseEntries(rawEntries);
   const result = processEntries(entries)
   
   return result;
}

const result = main(entries);
console.log(result);

