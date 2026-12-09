export function squareCounter(forestPlot :string, includeTilted :boolean) :number {

    //start with making the grid from the string
    const forestGrid: string[][] = forestPlot
        .trim()
        .split('\n')
        .map(row => [...row.trim()]);

    //save a set of the tree coordinates
    const treeCoordinates :Set<string> = new Set<string>();

    for(let i :number = 0; i < forestGrid.length; i++) {
        for(let j :number = 0; j < [...forestGrid[i]].length; j++) {
            if (forestGrid[i][j] === '#') {
                treeCoordinates.add(`${i},${j}`);
            }
        }
    }

 // 3. Turn the set into an array of [row, col] numbers so we can pair trees up
    const trees = Array.from(treeCoordinates, coord => coord.split(',').map(Number));

      let squaresFound = 0;

    for (let a = 0; a < trees.length; a++) {
        for (let b = 0; b < trees.length; b++) {
            if (a === b) continue;

            const [r1, c1] = trees[a];
            const [r2, c2] = trees[b];

            const dr = r2 - r1;
            const dc = c2 - c1;

            // For Part 1, skip any edges that aren't flat (horizontal or vertical)
            if (!includeTilted && dr !== 0) continue;

            const hasCorner3 = treeCoordinates.has(`${r2 - dc},${c2 + dr}`);
            const hasCorner4 = treeCoordinates.has(`${r1 - dc},${c1 + dr}`);

            if (hasCorner3 && hasCorner4) {
                squaresFound++;
            }
        }
    }

    // Divide by 4 in Part 2 (all 4 sides are checked); divide by 2 in Part 1 (only top & bottom horizontal sides have dr === 0)
    return includeTilted ? squaresFound / 4 : squaresFound / 2;

}