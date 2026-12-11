export function findMiddleLight(wiringInstructions: string): number {
  const graph = new Map<number, Set<number>>();

  for (const line of wiringInstructions.trim().split('\n')) {
    const [nodeStr, neighborsStr] = line.trim().split('-');
    const node = Number(nodeStr);
    const neighbors = neighborsStr.split(',').map(Number);

    if (!graph.has(node)) graph.set(node, new Set());
    for (const n of neighbors) {
      graph.get(node)!.add(n);
      if (!graph.has(n)) graph.set(n, new Set());
      graph.get(n)!.add(node);
    }
  }

  while (graph.size > 1) {
    // 1. Identify the entire current outer ring first
    const outerNodes: number[] = [];
    for (const [node, neighbors] of graph) {
      if (neighbors.size < 4) {
        outerNodes.push(node);
      }
    }

    // 2. Peel off the entire outer ring together
    for (const node of outerNodes) {
      for (const neighbor of graph.get(node)!) {
        graph.get(neighbor)?.delete(node);
      }
      graph.delete(node);
    }
  }

  return [...graph.keys()][0];
}


type Anchor = { id: number; x: number; y: number };

export function findLightCoordinates(
  wiringInstructions: string,
  anchors: [Anchor, Anchor, Anchor] = [
    { id: 1, x: 47, y: 30 },
    { id: 2, x: 29, y: 59 },
    { id: 3, x: 56, y: 35 },
  ],
  targetId: number = 2026
): string {
  const baseGrid = buildGrid(wiringInstructions);

  for (const orientedGrid of getAllOrientations(baseGrid)) {
    const pos1 = locateInGrid(orientedGrid, anchors[0].id);
    const pos2 = locateInGrid(orientedGrid, anchors[1].id);
    const pos3 = locateInGrid(orientedGrid, anchors[2].id);

    if (!pos1 || !pos2 || !pos3) continue;

    // Calculate the airfield offset (dx, dy) from Anchor 1
    const dx = anchors[0].x - pos1.x;
    const dy = anchors[0].y - pos1.y;

    // Check if the exact same offset places Anchors 2 and 3 at their target coordinates
    const matches2 = pos2.x + dx === anchors[1].x && pos2.y + dy === anchors[1].y;
    const matches3 = pos3.x + dx === anchors[2].x && pos3.y + dy === anchors[2].y;

    if (matches2 && matches3) {
      const targetPos = locateInGrid(orientedGrid, targetId);
      if (!targetPos) throw new Error(`Light ${targetId} not found in grid`);
      return `${targetPos.x + dx},${targetPos.y + dy}`;
    }
  }

  throw new Error('No valid orientation matched the given anchor lights');
}

function buildGrid(wiringInstructions: string): number[][] {
  const graph = new Map<number, Set<number>>();

  for (const line of wiringInstructions.trim().split('\n')) {
    const [nodeStr, neighborsStr] = line.trim().split('-');
    const node = Number(nodeStr);
    const neighbors = neighborsStr.split(',').map(Number);

    if (!graph.has(node)) graph.set(node, new Set());
    for (const n of neighbors) {
      graph.get(node)!.add(n);
      if (!graph.has(n)) graph.set(n, new Set());
      graph.get(n)!.add(node);
    }
  }

  const N = Math.sqrt(graph.size);
  const grid: number[][] = Array.from({ length: N }, () => Array(N).fill(-1));
  const placed = new Set<number>();

  // 1. Pick any corner (degree 2) as top-left (0, 0)
  const startCorner = [...graph.entries()].find(([, nbrs]) => nbrs.size === 2)![0];
  grid[0][0] = startCorner;
  placed.add(startCorner);

  // 2. Fill the top row (row 0) along the outer border
  const firstStep = [...graph.get(startCorner)!][0];
  grid[0][1] = firstStep;
  placed.add(firstStep);

  for (let col = 2; col < N; col++) {
    const prev = grid[0][col - 1];
    const nextEdgeNode = [...graph.get(prev)!].find(
      nbr => !placed.has(nbr) && graph.get(nbr)!.size < 4
    )!;
    grid[0][col] = nextEdgeNode;
    placed.add(nextEdgeNode);
  }

  // 3. Fill remaining rows top-to-bottom, left-to-right
  for (let row = 1; row < N; row++) {
    // Left edge (col 0): only unplaced neighbor of the cell directly above
    const aboveLeft = grid[row - 1][0];
    const leftEdgeNode = [...graph.get(aboveLeft)!].find(nbr => !placed.has(nbr))!;
    grid[row][0] = leftEdgeNode;
    placed.add(leftEdgeNode);

    // Interior & right edge: unplaced neighbor shared by cell above AND cell to the left
    for (let col = 1; col < N; col++) {
      const above = grid[row - 1][col];
      const left = grid[row][col - 1];
      const leftNeighbors = graph.get(left)!;

      const nextNode = [...graph.get(above)!].find(
        nbr => !placed.has(nbr) && leftNeighbors.has(nbr)
      )!;
      grid[row][col] = nextNode;
      placed.add(nextNode);
    }
  }

  return grid;
}

function rotate90(grid: number[][]): number[][] {
  const N = grid.length;
  const rotated: number[][] = Array.from({ length: N }, () => Array(N).fill(0));
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      rotated[c][N - 1 - r] = grid[r][c];
    }
  }
  return rotated;
}

function flipHorizontal(grid: number[][]): number[][] {
  return grid.map(row => [...row].reverse());
}

function getAllOrientations(grid: number[][]): number[][][] {
  const orientations: number[][][] = [];
  let current = grid;

  // 4 rotations of original
  for (let i = 0; i < 4; i++) {
    orientations.push(current);
    current = rotate90(current);
  }

  // 4 rotations of flipped
  current = flipHorizontal(grid);
  for (let i = 0; i < 4; i++) {
    orientations.push(current);
    current = rotate90(current);
  }

  return orientations;
}

function locateInGrid(grid: number[][], id: number): { x: number; y: number } | null {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === id) {
        return { x: col, y: row };
      }
    }
  }
  return null;
}
