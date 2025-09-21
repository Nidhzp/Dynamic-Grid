// Creates a new grid filled with zeros
//export const initializeGrid = (rows, cols) => {
//   return Array.from({ length: rows }, () =>
//     Array.from({ length: cols }, () => 0)
//   );
// };

// // Computes the next state of the grid
// export const computeNextGeneration = (prevGrid, rows, cols) => {
//   const nextGrid = prevGrid.map(row => [...row]);
  
//   // Find the brightest cell (the head of the trail)
//   let headPos = null;
//   let maxIntensity = 0;
//   for (let r = 0; r < rows; r++) {
//     for (let c = 0; c < cols; c++) {
//       if (nextGrid[r][c] > maxIntensity) {
//         maxIntensity = nextGrid[r][c];
//         headPos = { r, c };
//       }
//     }
//   }

//   // If no head exists, create one at a random starting point
//   if (!headPos) {
//     headPos = {
//       r: Math.floor(Math.random() * rows),
//       c: Math.floor(Math.random() * cols)
//     };
//     nextGrid[headPos.r][headPos.c] = 255;
//   } else {
//     // Dim all cells slightly to create the fade effect
//     for (let r = 0; r < rows; r++) {
//       for (let c = 0; c < cols; c++) {
//         if (nextGrid[r][c] > 0) {
//           nextGrid[r][c] = Math.max(0, nextGrid[r][c] - 25);
//         }
//       }
//     }

//     // Move the head to an adjacent cell
//     const directions = [
//       { dr: -1, dc: 0 }, // Up
//       { dr: 1, dc: 0 },  // Down
//       { dr: 0, dc: -1 }, // Left
//       { dr: 0, dc: 1 }   // Right
//     ];
    
//     // Choose a random direction
//     const direction = directions[Math.floor(Math.random() * directions.length)];
//     const newR = headPos.r + direction.dr;
//     const newC = headPos.c + direction.dc;

//     // Check if the new position is within bounds
//     if (newR >= 0 && newR < rows && newC >= 0 && newC < cols) {
//       nextGrid[newR][newC] = 255; // Set the new head to full brightness
//     }
//   }
  
//   return nextGrid;
// };

// Creates a new grid filled with zeros
export const initializeGrid = (rows, cols) => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => 0)
  );
};

// Computes the next state of the grid to create a snake/light trail effect
export const computeNextGeneration = (prevGrid, rows, cols) => {
  const nextGrid = prevGrid.map(row => [...row]);
  
  // Find the brightest cell (the head of the trail)
  let headPos = null;
  let maxIntensity = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Find the cell with the highest value
      if (nextGrid[r][c] > maxIntensity) {
        maxIntensity = nextGrid[r][c];
        headPos = { r, c };
      }
    }
  }

  // If there's no head (first run or it went off-screen), create a new one
  if (!headPos || nextGrid[headPos.r][headPos.c] === 0) {
    headPos = {
      r: Math.floor(Math.random() * rows),
      c: Math.floor(Math.random() * cols)
    };
    nextGrid[headPos.r][headPos.c] = 255; // Set the new head to full brightness
  } else {
    // 1. Dim all existing cells to create the fading effect
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (nextGrid[r][c] > 0) {
          // Reduce the intensity, but don't go below 0
          nextGrid[r][c] = Math.max(0, nextGrid[r][c] - 25);
        }
      }
    }

    // 2. Move the head to a new position
    const directions = [
      { dr: -1, dc: 0 }, // Up
      { dr: 1, dc: 0 },  // Down
      { dr: 0, dc: -1 }, // Left
      { dr: 0, dc: 1 }   // Right
    ];
    
    // Choose a random direction to move
    const direction = directions[Math.floor(Math.random() * directions.length)];
    const newR = headPos.r + direction.dr;
    const newC = headPos.c + direction.dc;

    // Check if the new position is within the grid boundaries
    if (newR >= 0 && newR < rows && newC >= 0 && newC < cols) {
      // Set the new head cell to maximum brightness
      nextGrid[newR][newC] = 255; 
    } else {
      // If the head is at the edge, create a new head at a random spot
      const newHeadR = Math.floor(Math.random() * rows);
      const newHeadC = Math.floor(Math.random() * cols);
      nextGrid[newHeadR][newHeadC] = 255;
    }
  }
  
  return nextGrid;
};