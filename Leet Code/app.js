// 1. Two Sum

// Solution

/*

var twoSum = function (nums, target) {
    for (let i = 0; i < nums.length; i++) {
        let firstNum = nums[i];
        for (let j = i + 1; j < nums.length; j++) {
            let secondNum = nums[j];
            if (firstNum + secondNum == target) {
                return [i, j];
            }
        }
    }
};

twoSum([2, 7, 11, 15], 9);
*/