import { entries } from "../input.js";

const isSumCorrect = (expenseOne, expenseTwo, expenseThree) => {
    const comparator = 2020;
    return (expenseOne + expenseTwo + expenseThree) === comparator;
}

const productOfExpense = (expenseOne, expenseTwo, expenseThree) => {
    return expenseOne * expenseTwo * expenseThree;
}

const findThirdExpense = (expenseOne, expenseTwo) => 2020 - (expenseOne + expenseTwo);

const isThirdExpenseAvailable = (entries, thirdExpense, currentIndex, nextIndex) => {
    return entries.findLast((entry, i) => {
        if(i !== currentIndex && i !== nextIndex) {            
            return entry === thirdExpense;
        }
    })
}

const processEntries = (entries) => {
    let firstIndex = 0;
    let iterations = 0

    for (const expense of entries) {
        for (let secondIndex = firstIndex + 1; secondIndex < entries.length; secondIndex++) {
            for (let thirdindex = secondIndex + 1; thirdindex < entries.length; thirdindex++) {    
                iterations++
                if( isSumCorrect(expense, entries[secondIndex], entries[thirdindex])) {
                    console.log("Total iterations - ", iterations);
                    return productOfExpense(expense, entries[secondIndex], entries[thirdindex]);
                }
            }   
        }
        
        firstIndex++;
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
