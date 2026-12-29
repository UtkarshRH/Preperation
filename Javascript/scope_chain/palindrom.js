var isPalindrome = function (s) {
  // let res = s.toLowerCase().replace(/[^a-zA-Z0-9]/g,"");
  // let rev = res.split('').reverse().join('');
  // if(res === rev){
  //     return true;
  // }
  // return false;
  // s = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  // let i = 0;
  // let j = s.length - 1;
  // while(i < j){
  //     if(s[i] !== s[j]){
  //         return false;
  //     }
  //     i++;
  //     j--;
  // }
  // return true
  s = s.toLowerCase();
  let i = 0;
  let j = s.length - 1;
  while (i < j) {
    if (!/[a-zA-Z0-9]/.test(s[i])) {
      i++;
      continue;
    }
    if (!/[a-zA-Z0-9]/.test(s[j])) {
      j--;
      continue;
    }
    if (s[i] !== s[j]) {
      return false;
    }
    i++;
    j--;
  }
  return true;
};
