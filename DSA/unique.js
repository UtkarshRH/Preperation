/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function (s) {
    // for (let i = 0; i < s.length; i++) {
    //     let count = 0
    //     for (let j = 0; j < s.length; j++) {
    //         if (s[i] === s[j]) {
    //             count++;
    //         }
    //     }
    //     if (count == 1) {
    //         return i
    //     }
    // }
    // return -1

    let map = new Map();
    for (let i = 0; i < s.length; i++) {
        if (!(map.has(s[i]))) {
            map.set(s[i],1)
        }else{
            map.set(s[i], (map.get(s[i]) || 0) + 1);
        }
    }
    for(let [key, value] of map){
        if(value === 1){
            return s.indexOf(key)
        }
    }
    return -1
};