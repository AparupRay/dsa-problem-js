const validSudoku = (board) => {
  const rows = new Array(9).fill(0).map(() => new Set()); // Initialize an array of sets for rows // Why Set ? - To efficiently check for duplicates.
  const cols = new Array(9).fill(0).map(() => new Set()); // Initialize an array of sets for columns
  const boxes = new Array(9).fill(0).map(() => new Set()); // Initialize an array of sets for 3x3 boxes

  for (let i = 0; i < 9; i++) {
    // Iterate through each row
    for (let j = 0; j < 9; j++) {
      // Iterate through each column

      const num = board[i][j]; // Get the current number in the cell
      if (num === ".") continue; // Skip empty cells

      const boxIndex = Math.floor(i / 3) * 3 + Math.floor(j / 3); // Calculate the index of the 3x3 box based on the current row and column. But why * 3 ? - Because each box contains 3 rows and 3 columns, so we multiply the row index by 3 to get the starting index of the box.
      if (rows[i].has(num) || cols[j].has(num) || boxes[boxIndex].has(num)) {
        // Check if the number already exists in the current row, column, or box
        return false;
      }
      rows[i].add(num); // Add the number to the current row's set
      cols[j].add(num); // Add the number to the current column's set
      boxes[boxIndex].add(num); // Add the number to the current box's set
    }
  }
  return true;
};

// Example usage:
const board = [
  ["5", "3", ".", ".", "7", ".", ".", ".", "."],
  ["6", ".", ".", "1", "9", "5", ".", ".", "."],
  [".", "9", "8", ".", ".", ".", ".", "6", "."],
  ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
  ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
  ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
  [".", "6", ".", ".", ".", ".", "2", "8", "."],
  [".", ".", ".", "4", "1", "9", ".", ".", "5"],
  [".", ".", ".", ".", "8", ".", ".", "7", "9"],
];
console.log(validSudoku(board)); // Output: true

// Dry run of the code:
// 1. Initialize rows, cols, and boxes as arrays of sets.
// 2. Iterate through each cell in the board:
//    - For each cell, if it contains a number, check if that number is already in the corresponding row, column, or box set.
//    - If it is, return false (the board is not valid).
//    - If it is not, add the number to the corresponding row, column, and box sets.
// 3. If all cells are processed without conflicts, return true (the board is valid).

// Time Complexity: O(1) - The board size is fixed (9x9), so the time complexity is constant.
// Space Complexity: O(1) - The space used for the sets is also constant since the board size is fixed.
