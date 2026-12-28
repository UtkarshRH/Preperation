/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
  // if(s.length !== t.length) return false;
  // s = s.split("").sort().join();
  // t = t.split("").sort().join();

  // if(s === t){
  //     return true;
  // }
  // return false;

  if (s.length !== t.length) return false;
  let map = new Map();
  for (let i = 0; i < s.length; i++) {
    if (map.has(s[i])) {
      map.set(s[i], map.get(s[i]) + 1);
    } else {
      map.set(s[i], 1);
    }
  }
  for (let i = 0; i < t.length; i++) {
    if (map.has(t[i])) {
      map.set(t[i], map.get(t[i]) - 1);
    } else {
      return false;
    }
  }

  for (let [key, value] of map) {
    if (value !== 0) {
      return false;
    }
  }
  return true;
};
