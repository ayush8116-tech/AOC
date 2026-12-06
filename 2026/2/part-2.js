import { instructions } from "./input.js";
import { parseInstructions, travelTheWaypoint, WAYPOINTS } from "./part-1.js";

const calculateDistance = (instruction) => {
    const currentPosition = WAYPOINTS.indexOf("r");
    const nextPosition = WAYPOINTS.indexOf(instruction);

    return currentPosition === nextPosition ? WAYPOINTS.length : nextPosition - currentPosition;
}

const arrangeInstructions = (record) => {
    const sortedRecord = Object.entries(record).sort((a, b) => b[1].distance - a[1].distance);
    return sortedRecord.reduce((instructions, record) => {
        for (let i = 0; i < record[1].count; i++) {
            instructions.push(record[0])
        }

        return instructions;
    }, [])
}

const rearrangeInstructions = (instructions) => {
    const distanceRecord = instructions.reduce((record, instruction) => {
        if (!record[instruction]) {
            const distance = calculateDistance(instruction);
            record[instruction] = {}
            record[instruction].distance = distance;
            record[instruction].count = 1;

            return record
        }

        record[instruction].count++;
        return record
    }, {})

    return arrangeInstructions(distanceRecord);
}

const main = (rawInstructions) => {
    const parsedInstructions = parseInstructions(rawInstructions);
    const instructions = rearrangeInstructions(parsedInstructions);
    const travelledDistance = travelTheWaypoint(instructions);

    return travelledDistance;
}

const result = main(instructions)
console.log(result);
