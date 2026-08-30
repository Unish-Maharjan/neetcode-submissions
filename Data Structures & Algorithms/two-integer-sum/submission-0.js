class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map();
        for(let i=0; i<=nums.length ; i++){
            const next = target - nums[i];
            if(map.has(next)){
                return [i, map.get(next)]
            }
            else{
                map.set(nums[i], i)
            }
        }
    }
}
