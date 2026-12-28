function outer(){
    let count = 10;
    function inner(){
        console.log(count);
    }
    return inner
}
let result = outer();

result();