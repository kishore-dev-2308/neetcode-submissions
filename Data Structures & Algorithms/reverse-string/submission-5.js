class Solution {
    /**
     * @param {character[]} s
     * @return {void} Do not return anything, modify s in-place instead.
     */
    reverseString(s) {
        let l = 0;
        let r = s.length -1;

        while(l<r)
        {
            // let temp = s[l];
            // s[l] = s[r];
            // s[r] = temp;

            [s[l],s[r]] = [s[r],s[l]];

            l++;
            r--;
        }

        return s;

    }
}
