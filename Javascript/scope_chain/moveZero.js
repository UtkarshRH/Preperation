var moveZeroes = function (nums) {
  // let count = 0
  // let nonZero = []
  // for (let i = 0; i < nums.length; i++) {
  //     if (nums[i] !== 0) {
  //         nonZero.push(nums[i])
  //     } else {
  //         count++
  //     }
  // }
  // while (count > 0) {
  //     count--
  //     nonZero.push(0)
  // }
  // nums.splice(0, nums.length, ...nonZero);
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[i], nums[j]] = [nums[j], nums[i]];
      j++;
    }
  }
};
