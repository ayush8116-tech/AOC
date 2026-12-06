import { instructions } from "./input.js";

export const WAYPOINTS = ["r", "o", "y", "g", "b", "v"];

const move = (currentInstruction, previousInstruction) => {
    const currentPosition = WAYPOINTS.indexOf(previousInstruction);
    const nextPosition = WAYPOINTS.indexOf(currentInstruction);

    if (nextPosition > currentPosition) {
        return nextPosition - currentPosition;
    }

    if (currentPosition === nextPosition) {
        return WAYPOINTS.length;
    }

    return (WAYPOINTS.length - (currentPosition + 1)) + (nextPosition + 1);
}

export const travelTheWaypoint = (instructions) => {
    let count = 0

    instructions.forEach((currentInstruction, i) => {
        const previousInstruction = i === 0 ? "r" : instructions[i - 1];
        const stepsMoved = move(currentInstruction, previousInstruction);
        count = count + stepsMoved;
    });

    return count;
}

export const parseInstructions = (rawInstructions) => rawInstructions.split("");

const main = (rawInstructions) => {
    const instructions = parseInstructions(rawInstructions);
    const travelledDistance = travelTheWaypoint(instructions);

    return travelledDistance;
}

const result = main(instructions);
// console.log(result);

// read the instruction
// move to the point
// update the count of steps
