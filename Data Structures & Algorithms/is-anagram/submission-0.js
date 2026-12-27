class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false
        }
        const hashmap1 = new Map();
        const hashmap2 = new Map();
        for (const x of s) {
            if (hashmap1.has(x)) {
                hashmap1.set(x, hashmap1.get(x) + 1);
            }
            else {
                hashmap1.set(x, 1);
            }
        }
        for (const x of t) {
            if (hashmap2.has(x)) {
                hashmap2.set(x, hashmap2.get(x) + 1);
            }
            else {
                hashmap2.set(x, 1);
            }

        }
        for (const [key, count] of hashmap1) {

            if (count !== hashmap2.get(key)) {
                return false
                
            }
        }
        return true
    }
}