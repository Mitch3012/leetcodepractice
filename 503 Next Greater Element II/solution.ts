/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function (nums: number[]): number[] {
  const n = nums.length;
  if (n === 0) return [];

  const result = new Array(n).fill(-1);
  const stack: number[] = [];

  for (let i = 0; i < n * 2; i++) {
    const index = i % n;
    while (stack.length > 0 && nums[index] > nums[stack[stack.length - 1]]) {
      const resolvedIndex = stack.pop() as number;
      result[resolvedIndex] = nums[index];
    }
    if (i < n) {
      stack.push(index);
    }
  }
  return result;
};
