import { multiplyIds, prepareRecord } from "./first-part.js";
import { input } from "./input.js"

const findLeastThree = (record) => {
    const sortedRecord = Object.entries(record).sort((a, b) => a[1] - b[1]).slice(0, 3);
    const leastThree = sortedRecord.map((singleRecord) => parseInt(singleRecord[0]));

    return leastThree;
}

const analyseRecords = (ids) => {
    const record = prepareRecord(ids);
    const leastThree = findLeastThree(record);
    const analysis = multiplyIds(leastThree);

    return analysis;
}

const main = (ids) => {
    const analysis = analyseRecords(ids)
    return analysis
}

const result = main(input);
console.log(result);
