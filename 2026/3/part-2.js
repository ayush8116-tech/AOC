import { checkForTrees, findSquareBoundaries, parseMap } from "./part-1.js"

const findGridGap = (firstCorner, secondCorner) => {
    const rowGap = firstCorner.rowIndex - secondCorner.rowIndex;
    const columnGap = firstCorner.columnIndex - secondCorner.columnIndex;

    return {
        rowGap,
        columnGap
    }
}

const checkForSameSide = (thirdCorner, fourthCorner, gridGap) => {
    const secondSideGridGap = findGridGap(thirdCorner, fourthCorner);

    return gridGap.columnGap === secondSideGridGap.columnGap && gridGap.rowGap === secondSideGridGap.rowGap;
}


const compareSides = (distBetweenSides, firstSideGridGap) => Math.abs(distBetweenSides.columnGap) === Math.abs(firstSideGridGap.rowGap) && Math.abs(distBetweenSides.rowGap) === Math.abs(firstSideGridGap.columnGap)

const arrangeCorners = (corners) => {

}

const checkForRightAngle = (corners) => {
    const arrangedCorners = arrangeCorners()
}

const findRotatedSquareBoundaries = (map) => {
    const treeOffsets = checkForTrees(map);
    let count = 0;

    treeOffsets.forEach((firstCorner, firstIndex) => {
        treeOffsets.forEach((secondCorner, secondIndex) => {
            if (secondIndex > firstIndex) {
                const firstSideGridGap = findGridGap(firstCorner, secondCorner);

                treeOffsets.forEach((thirdCorner, thirdIndex) => {
                    if (thirdIndex > secondIndex) {
                        treeOffsets.forEach((fourthCorner, fourthIndex) => {
                            if (fourthIndex > thirdIndex) {
                                const isSameSidePresent = checkForSameSide(thirdCorner, fourthCorner, firstSideGridGap);

                                if (isSameSidePresent && ((Math.abs(secondCorner.rowIndex - fourthCorner.rowIndex) > 1 || Math.abs(secondCorner.rowIndex - thirdCorner.rowIndex) > 1) && (Math.abs(firstCorner.rowIndex - fourthCorner.rowIndex) > 1 || Math.abs(firstCorner.rowIndex - thirdCorner.rowIndex) > 1))) {

                                    console.log(firstCorner, secondCorner);
                                    console.log(fourthCorner, thirdCorner);

                                    const distBetweenSides = findGridGap(firstCorner, thirdCorner);

                                    if (compareSides(distBetweenSides, firstSideGridGap) && checkForRightAngle([firstCorner, secondCorner, thirdCorner, fourthCorner])) {
                                        console.log(true);
                                        count++;
                                    }

                                }
                            }

                        })
                    }
                })
            }

        })
    })

    return count;
}

const main = (rawPuzzleMap) => {
    const map = parseMap(rawPuzzleMap);
    const totalRotatedSquareBoundaries = findRotatedSquareBoundaries(map);

    return totalRotatedSquareBoundaries;
}

const result = main(
    `
#.###
.##.#
##.##
.#.#.
.##.#`
);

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
