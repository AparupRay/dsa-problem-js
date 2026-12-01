const maxConsecutiveOnes = (nums) => {
  let maxCount = 0;
  let currentCount = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      currentCount++;
      if (currentCount > maxCount) {
        maxCount = currentCount;
      }
    } else {
      currentCount = 0;
    }
  }
  return maxCount;
};

console.log("MaxConsecOnes: ", maxConsecutiveOnes([1, 1, 0, 1, 1, 1]));

// Time Complexity: O(n) - We iterate through the array once, where n is the length of the input array.
//Space Complexity: O(1) - We use a constant amount of space for the variables maxCount and currentCount, regardless of the input size.
