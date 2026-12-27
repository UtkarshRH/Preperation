let nums = [1, 2, 3, 4, 5];
target = 9;

// Brute force 

function findTarget(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return `Numbers are ${nums[i]} INDEX ${i} and ${nums[j]} INDEX ${j}`;
      }
    }
  }
  return "Target not found";
}

console.log(findTarget(nums, target));

// TC: O(n^2) and SC O(1)

// Optimize approch 

function findTarget(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    let j = i + 1;
    let sum = nums[i] + nums[j];
    if (sum === target) {
      return `Numbers are ${nums[i]} INDEX ${i} and ${nums[j]} INDEX ${j}`;
    }
  }
  return "Target not found";
}

console.log(findTarget(nums, target));

// space complexity and time complexity:

// Time complexity O(n)
// Space complexity O(1)
