const OPEN_AREA = ".";
const TREE = "#";
const O = "O";
const X = "X";

const moveBySlope = (currentPosition) => {
    currentPosition.column = currentPosition.column + 3;
    currentPosition.row = currentPosition.row + 1;
}

const markThePosition = (currentPosition, map) => {
    const currentLocation = map[currentPosition.row][currentPosition.column];
    const location = currentLocation === OPEN_AREA ? O : X;

    map[currentPosition.row][currentPosition.column] = location;
}

const updateCount = (currentPosition, counts, map) => {
    const currentLocation = map[currentPosition.row][currentPosition.column];
    if (currentLocation === O) {
        counts.O++
        return;
    }

    counts.X++;
}

const areWeInBottom = (currentPosition, map) => {
    return currentPosition.row === map.length - 1;
}

const travelThroughMap = (map) => {
    const currentPosition = { row: 0, column: 0 };
    const counts = { "O": 0, "X": 0 };

    while (!areWeInBottom(currentPosition, map)) {
        moveBySlope(currentPosition);
        markThePosition(currentPosition, map)
        updateCount(currentPosition, counts, map);
    }

    return counts.X;
}

const main = (map) => {
    return travelThroughMap(map);
}

const map = [
    [".", ".", "#", "#", ".", ".", ".", ".", ".", ".", ".", ".", ".", "#", "#", ".", ".", ".", ".", ".", ".", ".", ".", ".", "#", "#", ".", ".", ".", ".", ".", ".", "."],
    ["#", ".", ".", ".", "#", ".", ".", ".", "#", ".", ".", "#", ".", ".", ".", "#", ".", ".", ".", "#", ".", ".", "#", ".", ".", ".", "#", ".", ".", ".", "#", ".", "."],
    [".", "#", ".", ".", ".", ".", "#", ".", ".", "#", ".", ".", "#", ".", ".", ".", ".", "#", ".", ".", "#", ".", ".", "#", ".", ".", ".", ".", "#", ".", ".", "#", "."],
    [".", ".", "#", ".", "#", ".", ".", ".", "#", ".", "#", ".", ".", "#", ".", "#", ".", ".", ".", "#", ".", "#", ".", ".", "#", ".", "#", ".", ".", ".", "#", ".", "#"],
    [".", "#", ".", ".", ".", "#", "#", ".", ".", "#", ".", ".", "#", ".", ".", ".", "#", "#", ".", ".", "#", ".", ".", "#", ".", ".", ".", "#", "#", ".", ".", "#", "."],
    [".", ".", "#", ".", "#", "#", ".", ".", ".", ".", ".", ".", ".", "#", ".", "#", "#", ".", ".", ".", ".", ".", ".", ".", "#", ".", "#", "#", ".", ".", ".", ".", "."],
    [".", "#", ".", "#", ".", "#", ".", ".", ".", ".", "#", ".", "#", ".", "#", ".", "#", ".", ".", ".", ".", "#", ".", "#", ".", "#", ".", "#", ".", ".", ".", ".", "#"],
    [".", "#", ".", ".", ".", ".", ".", ".", ".", ".", "#", ".", "#", ".", ".", ".", ".", ".", ".", ".", ".", "#", ".", "#", ".", ".", ".", ".", ".", ".", ".", ".", "#"],
    ["#", ".", "#", "#", ".", ".", ".", "#", ".", ".", ".", "#", ".", "#", "#", ".", ".", ".", "#", ".", ".", ".", "#", ".", "#", "#", ".", ".", ".", "#", ".", ".", "."],
    ["#", ".", ".", ".", "#", "#", ".", ".", ".", ".", "#", "#", ".", ".", ".", "#", "#", ".", ".", ".", ".", "#", "#", ".", ".", ".", "#", "#", ".", ".", ".", ".", "#"],
    [".", "#", ".", ".", "#", ".", ".", ".", "#", ".", "#", ".", "#", ".", ".", "#", ".", ".", ".", "#", ".", "#", ".", "#", ".", ".", "#", ".", ".", ".", "#", ".", "#"]
]

const result = main(map);
console.log(result);
