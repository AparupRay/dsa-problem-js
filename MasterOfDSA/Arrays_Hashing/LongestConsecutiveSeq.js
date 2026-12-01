const longestConsecutive = (nums) => {
  const numSet = new Set(nums); // Create a set from the input array to store unique numbers for O(1) lookups
  let longest = 0; // Initialize the longest consecutive sequence length to 0

  for (const num of numSet) {
    // Only start counting if the previous number is not in the set
    if (!numSet.has(num - 1)) {
      // This ensures we only start counting from the beginning of a sequence
      let currentNum = num; // Start counting from the current number
      let currentStreak = 1; // Initialize the current streak length

      // Count consecutive numbers
      while (numSet.has(currentNum + 1)) {
        // Check if the next consecutive number exists in the set
        currentNum++; // Move to the next number
        currentStreak++; // Increment the current streak length
      }

      longest = Math.max(longest, currentStreak); // Update the longest streak found so far
    }
  }

  return longest;
};

// Example usage:
const nums = [100, 4, 200, 1, 3, 2];
const output = longestConsecutive(nums);
console.log(output); // Output: 4 (The longest consecutive sequence is [1, 2, 3, 4])

//Time Complexity: O(n) - We traverse the array once to create the set and then potentially traverse each number in the set once during the counting of consecutive numbers.
//Space Complexity: O(n) - We use a set to store the unique numbers from the input array.

//Dry run of the code:
// 1. Create a set from the input array: numSet = {100, 4, 200, 1, 3, 2}
// 2. Initialize longest = 0
// 3. Iterate through each number in the set:
//    - For num = 100: previous number 99 is not in the set, currentStreak = 1, longest = 1
//    - For num = 4: previous number 3 is in the set, skip counting
//    - For num = 200: previous number 199 is not in the set, currentStreak = 1, longest = 1
//    - For num = 1: previous number 0 is not in the set, currentStreak = 1, check for 2, 3, 4, currentStreak = 4, longest = 4
//    - For num = 3: previous number 2 is in the set, skip counting
//    - For num = 2: previous number 1 is in the set, skip counting
// 4. Return longest = 4
// Key points and pattern to remember:
// 1. Use a set to store unique numbers for O(1) lookups.
// 2. Only start counting consecutive numbers if the previous number is not in the set to avoid redundant counting.
// 3. Keep track of the longest streak found during the iteration.
