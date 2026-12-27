nums = [1, 2, 3, 4, 1];

var containsDuplicate = function (nums) {
  nums = nums.sort();
  for (let i = 0; i < nums.length; i++) {
    let j = i + 1;
    if (nums[i] === nums[j]) {
      return true;
    }
  }
  return false;
};

console.log(containsDuplicate(nums));

// time complexity : O(n log n) and Space Complexity O(1)

// best approch 

var containsDuplicate = function (nums) {
  let duplicate = new Set();
  for (let i = 0; i < nums.length; i++) {
    if (duplicate.has(nums[i])) {
      return true;
    }
    duplicate.add(nums[i]);
  }
  return false;
};

// space and time complexity is below
// SC : O(n)
// TC : O(n)
