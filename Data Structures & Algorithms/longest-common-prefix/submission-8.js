class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {

    //     let prefix = strs[0];
    //     for(let i=1;i<strs.length;i++)
    //     {
    //         let j=0;

    //         while(j<strs[i].length && j < prefix.length && prefix[j] === strs[i][j] ){

    //             j++
    //         }

            
    //             prefix = prefix.slice(0,j);
    //     }

    //     return prefix;


    let first = strs[0];
    let endindex = 0;

    for(let i=0; i<first.length;i++)
    {
        if(strs.every(str => str[i] === first[i]))
        {
            endindex ++;
        }
        else{
            break;
        }
    }

    return first.slice(0,endindex);
    }
}
