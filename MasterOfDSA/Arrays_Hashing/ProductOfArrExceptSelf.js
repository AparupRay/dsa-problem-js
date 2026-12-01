const productExceptSelf = (nums) => {
  const n = nums.length;
  const result = new Array(n).fill(1); // Initialize the result array with 1s

  let leftProduct = 1; // Initialize left product
  for (let i = 0; i < n; i++) {
    // Calculate the left product for each index
    result[i] *= leftProduct; // Update the result with the left product.
    leftProduct *= nums[i]; // Update the left product for the next index
  }

  let rightProduct = 1; // Initialize right product
  for (let i = n - 1; i >= 0; i--) {
    // Calculate the right product for each index
    result[i] *= rightProduct; // Update the result with the right product.
    rightProduct *= nums[i]; // Update the right product for the next index
  }

  return result;
};

// Example usage:
const nums = [1, 2, 3, 4];
const output = productExceptSelf(nums);
console.log(output); // Output: [24, 12, 8, 6]

//Can we use prefix and suffix products to solve this problem? Yes, we can use prefix and suffix products to solve this problem.
//The idea is to calculate the product of all elements to the left of each index (prefix product) and the product of all elements to the right of each index (suffix product).
//Then, for each index, we multiply the prefix product and suffix product to get the final result.

// Explanation:
// For the input array [1, 2, 3, 4]:
// - The product of all elements except self for index 0 is 2 * 3 * 4 = 24
// - The product of all elements except self for index 1 is 1 * 3 * 4 = 12
// - The product of all elements except self for index 2 is 1 * 2 * 4 = 8
// - The product of all elements except self for index 3 is 1 * 2 * 3 = 6
// Thus, the final output is [24, 12, 8, 6].

// Dry run of the code:
// 1. Initialize result array with 1s: result = [1, 1, 1, 1]
// 2. Calculate left products:
//    - i = 0: result[0] = 1 * 1 = 1, leftProduct = 1 * 1 = 1
//    - i = 1: result[1] = 1 * 1 = 1, leftProduct = 1 * 2 = 2
//    - i = 2: result[2] = 1 * 2 = 2, leftProduct = 2 * 3 = 6
//    - i = 3: result[3] = 1 * 6 = 6, leftProduct = 6 * 4 = 24
// 3. Calculate right products:
//    - i = 3: result[3] = 6 * 1 = 6, rightProduct = 1 * 4 = 4
//    - i = 2: result[2] = 2 * 4 = 8, rightProduct = 4 * 3 = 12
//    - i = 1: result[1] = 1 * 12 = 12, rightProduct = 12 * 2 = 24
//    - i = 0: result[0] = 1 * 24 = 24, rightProduct = 24 * 1 = 24
// Final result: [24, 12, 8, 6]

//Time Complexity: O(n) - We traverse the array twice, once for left products and once for right products.
//Space Complexity: O(1) - We use a constant amount of extra space for the left and right products, and the result array is not counted towards extra space as it is the output.

// Key points and pattern to remember:
// 1. Use prefix and suffix products to calculate the product of all elements except self.
// 2. Initialize the result array with 1s to handle multiplication correctly.
// 3. Traverse the array twice, once for left products and once for right products.
// 4. Update the result array in place to achieve O(1) extra space complexity.

// Pattern for other problems:
// 1. When asked to calculate a product or sum of elements except self, consider using prefix and suffix arrays.
// 2. Initialize the result array with a neutral element (1 for multiplication, 0 for addition).
