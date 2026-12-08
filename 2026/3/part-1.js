import { puzzleMap } from "./input.js";

export const checkForTrees = (map) => {
    const treeOffsets = [];
    map.forEach((row, rowIndex) => {
        row.forEach((column, columnIndex) => {
            if (column === "#") {
                treeOffsets.push({ rowIndex, columnIndex });
            }
        })
    });

    return treeOffsets
}

export const findDistance = (firstOffset, secondOffset) => Math.sqrt(((secondOffset.columnIndex - firstOffset.columnIndex) ** 2) + ((secondOffset.rowIndex - firstOffset.rowIndex) ** 2));

const checkForNextCorner = (sideLength, refOffset, treeOffsets) => {
    const nextOffset = { rowIndex: refOffset.rowIndex + sideLength, columnIndex: refOffset.columnIndex };
    const index = treeOffsets.findIndex((offset) => offset.rowIndex === nextOffset.rowIndex && offset.columnIndex === nextOffset.columnIndex);

    return index > 0;
}

const checkForSquareArea = (firstTreeCornerOffset, secondTreeCornerOffset, treeOffsets) => {
    const sideLength = findDistance(firstTreeCornerOffset, secondTreeCornerOffset);
    const isThirdCornerPresent = checkForNextCorner(sideLength, secondTreeCornerOffset, treeOffsets);

    return isThirdCornerPresent ? checkForNextCorner(sideLength, firstTreeCornerOffset, treeOffsets) : false;
}

export const findSquareBoundaries = (map) => {
    const treeOffsets = checkForTrees(map);
    let squareCount = 0

    treeOffsets.forEach((firstCorner, rowIndex) => {
        treeOffsets.forEach((secondCorner, columnIndex) => {
            if (rowIndex < columnIndex && firstCorner.rowIndex === secondCorner.rowIndex) {
                squareCount = checkForSquareArea(firstCorner, secondCorner, treeOffsets) ? squareCount + 1 : squareCount;
            }
        })
    })

    return squareCount;
}

export const parseMap = (rawPuzzleMap) => rawPuzzleMap.split("\n").map(row => row.split(""));

const main = (rawPuzzleMap) => {
    const map = parseMap(rawPuzzleMap)
    const totalSquareBoundaries = findSquareBoundaries(map)

    return totalSquareBoundaries
}

const result = main(puzzleMap);
// console.log(result);
