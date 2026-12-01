class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false;
        }

        const seen = {};
        for(let i = 0;i<s.length;i++){
            seen[s[i]] = (seen[s[i]]|| 0) + 1;
            seen[t[i]] = (seen[t[i]]||0) - 1;
        }
        for(let key in seen){
            if(seen[key] !== 0){
                return false;
            }

        }
                    return true;

    }

}
