class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        const seen = {};
        for(let i = 0; i<nums.length;i++){
        seen[nums[i]] = (seen[nums[i]] || 0) + 1;
        }
        const arr = Object.entries(seen);
        arr.sort((a,b) => b[1] - a[1])

        return arr.slice(0, k).map(item => Number(item[0]))
    }
}
