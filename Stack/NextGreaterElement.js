const nextGreaterElement = (nums1, nums2) => {
  const stack = [];
  const map = new Map();

  for (let i = nums2.length - 1; i >= 0; i--) {
    while (stack.length && stack[stack.length - 1] <= nums2[i]) {
      stack.pop();
    }

    map.set(nums2[i], stack.length ? stack[stack.length - 1] : -1);
    console.log("Map value: ", map);

    stack.push(nums2[i]);
    console.log("Stack: ", stack);
  }

  return nums1.map((num) => map.get(num));
};

console.log(nextGreaterElement([4, 1, 2], [1, 3, 4, 2]));

//Time complexity: O(n+m);
//Space complexity: O(n+m);

// Input: nums1 = [4,1,2], nums2 = [1,3,4,2]
// Output: [-1,3,-1]
// Explanation: The next greater element for each value of nums1 is as follows:
// - 4 is underlined in nums2 = [1,3,4,2]. There is no next greater element, so the answer is -1.
// - 1 is underlined in nums2 = [1,3,4,2]. The next greater element is 3.
// - 2 is underlined in nums2 = [1,3,4,2]. There is no next greater element, so the answer is -1.

// Dry Run

// Input

// nums1 = [4,1,2]
// nums2 = [1,3,4,2]

// Initial

// stack = []
// map = {}
// Iteration 1
// i = 3
// nums2[i] = 2
// while
// stack.length

// False

// Stack stays

// []
// map.set
// map.set(2,-1)

// because stack is empty.

// Map

// {
// 2 -> -1
// }
// push
// stack.push(2)

// Stack

// [2]
// Iteration 2
// i = 2
// nums2[i] = 4

// Stack

// [2]
// while

// Condition
// 2 <= 4
// True
// Pop
// stack=[]
// Again
// Stack empty
// Stop.

// map.set
// map.set(4,-1)

// Map
// {
// 2 -> -1
// 4 -> -1
// }
// push
// stack.push(4)

// Stack

// [4]
// Iteration 3
// i=1
// nums2[i]=3

// Stack

// [4]
// while
// 4 <= 3

// False

// No pop.

// map.set

// Top of stack

// 4
// map.set(3,4)

// Map

// {
// 2 -> -1
// 4 -> -1
// 3 -> 4
// }
// push
// stack.push(3)

// Stack

// [4,3]

// Notice the stack is decreasing from bottom to top.

// Iteration 4
// i=0
// nums2[i]=1

// Stack

// [4,3]
// while

// Top

// 3 <= 1

// False

// No pop.

// map.set

// Top

// 3
// map.set(1,3)

// Map

// {
// 2 -> -1
// 4 -> -1
// 3 -> 4
// 1 -> 3
// }
// push
// stack.push(1)

// Stack

// [4,3,1]
// for loop ends

// Final Map

// 1 -> 3
// 2 -> -1
// 3 -> 4
// 4 -> -1
// nums1

// Now

// return nums1.map(...)
// First
// 4

// Lookup

// map.get(4)

// Returns

// -1

// Result

// [-1]
// Second
// 1

// Lookup

// map.get(1)

// Returns

// 3

// Result

// [-1,3]
// Third
// 2

// Lookup

// map.get(2)

// Returns

// -1

// Result

// [-1,3,-1]
