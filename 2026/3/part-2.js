import { checkForTrees, parseMap } from "./part-1.js"

const checkForRightAngle = ({ firstCorner, secondCorner, thirdCorner }) => {
    const angle1 = Math.atan2(firstCorner.rowIndex - secondCorner.rowIndex, firstCorner.columnIndex - secondCorner.columnIndex);
    const angle2 = Math.atan2(thirdCorner.rowIndex - secondCorner.rowIndex, thirdCorner.columnIndex - secondCorner.columnIndex);

    let angle = Math.abs(angle1 - angle2) * (180 / Math.PI);
    angle = angle > 180 ? 360 - angle : angle;

    return angle === 90;
}

const findRightAngledCorner = (corner1, corner2, currentIndex, offsets) => {
    const remainingOffsets = offsets.slice(currentIndex)

    const thirdCorner = remainingOffsets.find((thirdCorner) => {
        return checkForRightAngle({ firstCorner: corner1, secondCorner: corner2, thirdCorner })
    })

    return thirdCorner;
}

const findRotatedSquareBoundaries = (map) => {
    const treeOffsets = checkForTrees(map);
    let count = 0;

    treeOffsets.forEach((firstCorner, currentIndex) => {
        const secondCorner = treeOffsets[currentIndex + 1];

        const corners = [firstCorner, secondCorner];

        const thirdCorner = findRightAngledCorner(firstCorner, secondCorner, currentIndex + 2, treeOffsets);
        corners.push(thirdCorner);

        if (!thirdCorner) return;

        const fourthCorner = findRightAngledCorner(secondCorner, thirdCorner, 0, treeOffsets);

        if (checkForRightAngle({ firstCorner: thirdCorner, secondCorner: fourthCorner, thirdCorner: firstCorner })) {
            corners.push(fourthCorner);
        }

        console.log(corners);
        count = corners.length === 4 ? count + 1 : count;
    })

    return count
}

const main = (rawPuzzleMap) => {
    const map = parseMap(rawPuzzleMap);
    const totalRotatedSquareBoundaries = findRotatedSquareBoundaries(map);

    return totalRotatedSquareBoundaries;
}

const result = main(
    `
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`
);

// . # . . .
// . . . . #
// . . . . .
// # . . . .
// . . . # .


// # . . . .
// . . # . .
// . # . . .
// . . . # .
// .....

// . . # . .
// . . . . #
// . # . . .
// . . . # .
// . . . . .

// . . # . .
// . . . . .
// # . . . #
// . . . . .
// . . # . .

// ....#
// ..#..
// ...#.
// .#...
// .....

// .....
// .#..#
// .....
// .....
// .#..#

// .....
// ..#..
// #....
// ...#.
// .#...

console.log(result);
