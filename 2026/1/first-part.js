import { input } from "./input.js";

export const prepareRecord = (ids) => {
    const record = ids.reduce((record, id) => {
        if (record[id]) {
            record[id] = record[id] + 1;
            return record
        }

        record[id] = 1;
        return record
    }, {})

    return record;
}

const findTopThree = (record) => {
    const sortedRecord = Object.entries(record).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const topThree = sortedRecord.map((singleRecord) => parseInt(singleRecord[0]));

    return topThree;
}

export const multiplyIds = (topThree) => {
    return topThree.reduce((multiplier, id) => id * multiplier, 1);
}

const analyseRecords = (ids) => {
    const record = prepareRecord(ids);
    const topThree = findTopThree(record);
    const analysis = multiplyIds(topThree);

    return analysis;
}

const main = (ids) => {
    const analysis = analyseRecords(ids)
    return analysis
}

const result = main(input);
console.log(result)