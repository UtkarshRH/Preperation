/*
Scope: we have three ways to define the variable let, var and const 
Scope is basically the ruleset where to access which variable 

There are four type of scope 

1) Global Scope 
2) Function Scope 
3) Block Scope 
4) Module scope 

1) Global Scope : A variable declared ouside the function or block can be acces everywhere
2) Fucntion scope : Variables declared inside a function exist only inside that function, regardless of whether they used var, let, or const.
3) Block Scope : A block is anything inside { }: an if, for, while, switch, or a plain {}. let and const stay inside the block. var ignores blocks.
4) Module Scope : In ES modules (import/export, or <script type="module">), top-level variables are private to that file, not global. You must export them to share.
*/

// 1) Global Scope: 
const AppName = "SpaceX"

function rocket(){
    console.log(AppName)
}

rocket()
console.log(rocket()); // SpaceX

// 2) Function Scope

function space(){
    var moon = "Chand"
    let sun = "Sun"
    const jupiter = "jupi dada"
}

space()
console.log(moon); // RefrenceError: moon is not defined
console.log(sun); // RefrenceError: sun is not defined
console.log(jupiter); // RefrenceError: jupiter is not defined


// 3) Block scope :
if(true){
    let a = 1 
    var b = 2
    const c = 3
}

console.log(a); // RefrenceError
console.log(b); // 2 var leak out of the block
console.log(c); // RefrenceError

// 4) Module Scope 

// suppose this is the file math.js
const hiddenVar = "I am private";
export const add = (a , b)= a + b;

// suppose this is app.js file 
import add from "../Math.js";

console.log(add(1,2)); // 3
console.log(hiddenVar);

