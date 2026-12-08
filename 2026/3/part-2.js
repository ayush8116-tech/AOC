import { checkForTrees, findDistance, parseMap } from "./part-1.js"

const checkForRightAngle = ({ firstCorner, secondCorner, thirdCorner }) => {

    // console.log(firstCorner, secondCorner, thirdCorner);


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

const isLastTree = (corner, offsets) => {
    const index = offsets.findIndex((offset) => offset.rowIndex === corner.rowIndex && offset.columnIndex === corner.columnIndex);
    return index === offsets.length - 1;
}

const checkForSidesEquality = (corners) => {
    const distance = findDistance(corners[0], corners[1]);
    let isEqual = false;

    corners.forEach((corner, index) => {
        if (index > 0) {
            if (index === corners.length - 1) {
                const refDist = findDistance(corner, corners[0]);

                isEqual = distance === refDist;
                return;
            }

            const refDist = findDistance(corner, corners[index + 1]);

            isEqual = distance === refDist
        }
    })

    console.log(corners, isEqual);

    return isEqual;
}

const isSquareCounted = (corners, squares) => {
    return squares.some((square) => {
        let equals = 0

        square.forEach((corner) => {
            corners.forEach((refCorner) => {
                const isEqual = corner.columnIndex === refCorner.columnIndex && corner.rowIndex === refCorner.rowIndex;
                equals = isEqual ? equals + 1 : equals
            })
        })

        return equals === 4;
    })
}

const findRotatedSquareBoundaries = (map) => {
    const treeOffsets = checkForTrees(map);
    const squares = [];

    treeOffsets.forEach((firstCorner) => {

        treeOffsets.forEach((secondCorner) => {
            const corners = [firstCorner, secondCorner];

            treeOffsets.forEach((thirdCorner) => {

                treeOffsets.forEach((fourthCorner) => {
                    if (corners.length < 4) {
                        if (checkForRightAngle({ firstCorner, secondCorner, thirdCorner }) && checkForRightAngle({ firstCorner: secondCorner, secondCorner: thirdCorner, thirdCorner: fourthCorner }) && checkForRightAngle({ firstCorner: thirdCorner, secondCorner: fourthCorner, thirdCorner: firstCorner }) && checkForRightAngle({ firstCorner: fourthCorner, secondCorner: firstCorner, thirdCorner: secondCorner })) {
                            corners.push(thirdCorner, fourthCorner);
                            const isSquare = corners.length === 4 && checkForSidesEquality(corners)

                            if (isSquare && isSquareCounted(corners, squares)) {
                                return;
                            }

                            if (isSquare) {
                                squares.push(corners);
                            }
                        }
                    }
                })
            })
        })
    })
    console.log(squares);

    return squares.length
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
