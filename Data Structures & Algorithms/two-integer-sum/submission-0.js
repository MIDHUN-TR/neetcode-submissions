class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const hashSet = new Map()
        for(let i =0;i<nums.length;i++){
            const need =  target-nums[i]
            if(hashSet.has(need)){
                return [hashSet.get(need),i]
            }
            hashSet.set(nums[i],i)
        }

       
    }
}