// let x = "Outer"
// function a() {console.log(x);}
// function b(){let x = "Inner"; a()}

// b();


/**
 * ============================================================================
 *  JavaScript Fundamentals: Execution Context, Call Stack, Lexical Environment,
 *  Scope, Hoisting and Temporal Dead Zone (TDZ)
 * ============================================================================
 *
 *  How to run:   node execution-context-and-scope.js
 *
 *  Sections
 *    1. Execution Context
 *    2. Call Stack
 *    3. Lexical Environment
 *    4. Scope (global, function, block)
 *    5. Hoisting
 *    6. Temporal Dead Zone (TDZ)
 *    7. Closures (bonus: they follow from lexical environments)
 *    8. Practice: output prediction (with answers and reasons)
 *
 *  Each section is wrapped in its own function so variable names never clash.
 *  The expected output is written next to each console.log as: // -> value
 *
 *  Note for Node.js: a file runs as a module, so a top-level `var` does NOT
 *  become a property of the global object (it does in a browser <script>).
 * ============================================================================
 */

function section(title) {
  console.log("\n==================== " + title + " ====================");
}

/* ----------------------------------------------------------------------------
 * 1. EXECUTION CONTEXT
 * ----------------------------------------------------------------------------
 * An execution context is the environment in which JavaScript code is
 * evaluated and run. There are two main kinds:
 *   - Global execution context: created once when the program starts.
 *   - Function execution context: created every time a function is CALLED.
 *
 * Each context runs in two phases:
 *   Phase 1: Creation (memory) phase
 *     - Scan the code and register declarations.
 *     - var            -> created, value is undefined
 *     - function decl. -> created with the full function body
 *     - let / const    -> created but NOT initialised (see TDZ)
 *     - Work out the outer environment link and the value of `this`.
 *   Phase 2: Execution phase
 *     - Run the code line by line and assign values.
 * -------------------------------------------------------------------------- */
function part1ExecutionContext() {
  section("1. Execution Context");

  function demo() {
    // Creation phase has already happened, so these lines work:
    console.log(typeof hoistedFn); // -> "function" (whole function registered)
    console.log(hoistedVar); //       -> undefined  (var registered, no value yet)

    var hoistedVar = "assigned in the execution phase";
    function hoistedFn() {}

    console.log(hoistedVar); //       -> "assigned in the execution phase"
  }
  demo();
}

/* ----------------------------------------------------------------------------
 * 2. CALL STACK
 * ----------------------------------------------------------------------------
 * The call stack is a LIFO (last in, first out) list of execution contexts.
 *   - Calling a function pushes a new context on top.
 *   - When the function returns, its context is popped off.
 *   - JavaScript runs whatever is on TOP of the stack (single-threaded).
 *   - Too many nested calls (e.g. endless recursion) -> stack overflow.
 *   - Callbacks like setTimeout only run when the stack is EMPTY.
 * -------------------------------------------------------------------------- */
function part2CallStack() {
  section("2. Call Stack");

  function third() {
    console.log("    third"); //        stack: [first, second, third]
  }
  function second() {
    console.log("  second start"); //  stack: [first, second]
    third();
    console.log("  second end"); //    stack: [first, second] again
  }
  function first() {
    console.log("first start"); //    stack: [first]
    second();
    console.log("first end"); //      stack: [first]
  }
  first();
  // -> first start, second start, third, second end, first end

  // Stack overflow demo
  function endless() {
    endless();
  }
  try {
    endless();
  } catch (e) {
    console.log(e.name); // -> "RangeError" (Maximum call stack size exceeded)
  }
}

/* ----------------------------------------------------------------------------
 * 3. LEXICAL ENVIRONMENT
 * ----------------------------------------------------------------------------
 * A lexical environment is a "box" that stores variables, plus a reference to
 * its OUTER box.
 *     Environment record  : the variables/functions declared in this scope
 *     Outer reference     : link to the surrounding lexical environment
 *
 * "Lexical" means decided by WHERE THE CODE IS WRITTEN, not where it is called.
 *
 * Variable lookup (the scope chain):
 *   current box -> outer box -> ... -> global box -> null (ReferenceError)
 * -------------------------------------------------------------------------- */
function part3LexicalEnvironment() {
  section("3. Lexical Environment");

  const city = "Pune"; // lives in part3's box

  function outer() {
    const person = "Ram"; // lives in outer's box

    function inner() {
      // inner's own box is empty, so it walks up: outer -> part3 box
      console.log(person, city); // -> Ram Pune
    }
    inner();
  }
  outer();

  // Lexical scoping: the outer box depends on where a function is WRITTEN.
  const who = "written-here";
  function showWho() {
    console.log(who);
  }
  function callShowWho() {
    const who = "called-here"; // does NOT affect showWho
    showWho(); //                 -> "written-here"
  }
  callShowWho();

  // Shadowing: an inner variable hides an outer one with the same name.
  const level = "outer";
  function shadow() {
    const level = "inner";
    console.log(level); //        -> "inner"
  }
  shadow();
  console.log(level); //          -> "outer" (untouched)
}

/* ----------------------------------------------------------------------------
 * 4. SCOPE: GLOBAL, FUNCTION, BLOCK
 * ----------------------------------------------------------------------------
 * Scope = the area of code where a variable can be accessed.
 *
 *   Global scope   : declared outside any function/block; visible everywhere.
 *   Function scope : declared inside a function; visible only in that function.
 *   Block scope    : declared inside { } with let / const (and class).
 *
 *   var                -> function scoped (ignores blocks)
 *   let / const        -> block scoped
 * -------------------------------------------------------------------------- */
function part4Scope() {
  section("4. Scope");

  // Function scope
  function fnScope() {
    var a = 1;
    let b = 2;
    console.log(a, b); // -> 1 2
  }
  fnScope();
  console.log(typeof a); // -> "undefined" (a is not visible out here)

  // Block scope
  {
    var viaVar = "var leaks out of the block";
    let viaLet = "let stays inside";
    const viaConst = "const stays inside";
    console.log(viaLet, "|", viaConst); // -> let stays inside | const stays inside
  }
  console.log(viaVar); //                -> "var leaks out of the block"
  console.log(typeof viaLet, typeof viaConst); // -> undefined undefined

  // Scope chain across all three levels
  const label = "outer-level";
  function test() {
    const label = "function-level";
    {
      const label = "block-level";
      console.log(label); // -> "block-level"
    }
    console.log(label); //   -> "function-level"
  }
  test();
  console.log(label); //     -> "outer-level"
}

/* ----------------------------------------------------------------------------
 * 5. HOISTING
 * ----------------------------------------------------------------------------
 * Hoisting is the result of the creation phase: declarations are registered
 * before any code runs. It does NOT physically move code.
 *
 *   Declaration             Before its line runs
 *   ---------------------   --------------------------------------------
 *   var x                   exists, value undefined
 *   function f() {}         exists, fully callable
 *   var f = function() {}   f is a var: undefined (calling it -> TypeError)
 *   let / const             exists but locked (TDZ) -> ReferenceError
 *   class                   exists but locked (TDZ) -> ReferenceError
 * -------------------------------------------------------------------------- */
function part5Hoisting() {
  section("5. Hoisting");

  console.log(a); //          -> undefined
  var a = 1;

  console.log(greet()); //    -> "hello" (function declarations are fully hoisted)
  function greet() {
    return "hello";
  }

  console.log(typeof sayHi); // -> "undefined" (the var is hoisted, not the function)
  try {
    notYet(); //               var notYet is undefined, calling undefined
  } catch (e) {
    console.log(e.name); //   -> "TypeError"
  }
  var notYet = function () {};
  var sayHi = function () {};

  try {
    arrow(); //                const is in the TDZ
  } catch (e) {
    console.log(e.name); //   -> "ReferenceError"
  }
  const arrow = () => "arrow";
}

/* ----------------------------------------------------------------------------
 * 6. TEMPORAL DEAD ZONE (TDZ)
 * ----------------------------------------------------------------------------
 * let, const and class ARE hoisted, but they are not initialised until their
 * declaration line runs. The time between entering the scope and that line is
 * the temporal dead zone. Touching the variable there throws ReferenceError.
 *
 * Why it exists: it catches bugs early instead of silently giving undefined.
 * -------------------------------------------------------------------------- */
function part6TDZ() {
  section("6. Temporal Dead Zone");

  // Basic TDZ
  try {
    console.log(b);
  } catch (e) {
    console.log(e.name + ": " + e.message);
    // -> ReferenceError: Cannot access 'b' before initialization
  }
  let b = 5;
  console.log(b); // -> 5

  // Even typeof is NOT safe in the TDZ
  try {
    typeof c;
  } catch (e) {
    console.log("typeof in TDZ:", e.name); // -> ReferenceError
  }
  const c = 1;

  // Proof that let IS hoisted: the inner x blocks the outer x
  let x = "outer";
  {
    try {
      console.log(x);
    } catch (e) {
      console.log("shadow TDZ:", e.name); // -> ReferenceError (not "outer")
    }
    let x = "inner";
    console.log(x); //                      -> "inner"
  }

  // Classes have a TDZ too
  try {
    new Foo();
  } catch (e) {
    console.log("class TDZ:", e.name); // -> ReferenceError
  }
  class Foo {}

  // Comparison: var gives undefined silently, let throws.
}

/* ----------------------------------------------------------------------------
 * 7. CLOSURES (bonus)
 * ----------------------------------------------------------------------------
 * A closure is a function bundled with the lexical environment it was created
 * in. The function keeps a LIVE LINK (not a copy) to that environment, so the
 * variables stay alive as long as the function is reachable.
 * -------------------------------------------------------------------------- */
function part7Closures() {
  section("7. Closures");

  function makeCounter() {
    let count = 0; // private; survives after makeCounter returns
    return () => ++count;
  }
  const c1 = makeCounter();
  const c2 = makeCounter(); // new call -> new environment -> separate count
  console.log(c1(), c1(), c2()); // -> 1 2 1

  // The classic loop problem (these print at the END, after sync code,
  // because setTimeout callbacks wait for the call stack to empty)
  for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var  loop:", i), 0); // 3, 3, 3 (one shared i)
  }
  for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let  loop:", j), 0); // 0, 1, 2 (new j per round)
  }
}

/* ----------------------------------------------------------------------------
 * 8. PRACTICE: OUTPUT PREDICTION
 * ----------------------------------------------------------------------------
 * Cover the answer, predict, then compare. Each question has a short "why".
 * -------------------------------------------------------------------------- */
function part8Practice() {
  section("8. Practice");

  // Q1: Hoisting (var and function declaration)
  console.log("--- Q1 ---");
  (function () {
    console.log(a); //        -> undefined
    console.log(greet()); //  -> hello
    var a = 10;
    function greet() {
      return "hello";
    }
  })();
  // Why: creation phase sets var a to undefined and stores greet fully.

  // Q2: Hoisting trap: local var shadows the outer variable
  console.log("--- Q2 ---");
  var v = "global";
  function f() {
    console.log(v); //        -> undefined
    var v = "local";
    console.log(v); //        -> local
  }
  f();
  // Why: var v is hoisted inside f, so the local v (undefined) hides the outer.

  // Q3: Temporal dead zone
  console.log("--- Q3 ---");
  (function () {
    try {
      console.log(b); //      (throws)
    } catch (e) {
      console.log(e.name); // -> ReferenceError
    }
    let b = 5;
    console.log(b); //        -> 5
  })();
  // Why: let b exists but is locked until its line (TDZ).

  // Q4: Global, function and block scope + lexical lookup
  console.log("--- Q4 ---");
  const name = "global";
  function show() {
    console.log(name); //     -> global
  }
  function test() {
    const name = "function";
    {
      const name = "block";
      console.log(name); //   -> block
      var leaked = "var in block";
    }
    console.log(name); //     -> function
    console.log(leaked); //   -> var in block
    show();
  }
  test();
  // Why: lookup goes inner -> outer. var ignores blocks. show() uses the scope
  // where it was WRITTEN (global), not where it was called.

  // Q5: Call stack and execution order
  console.log("--- Q5 ---");
  function first() {
    console.log("first start");
    second();
    console.log("first end");
  }
  function second() {
    console.log("second");
  }
  setTimeout(() => console.log("Q5 timeout"), 0); // prints at the very end
  first();
  console.log("done");
  // -> first start, second, first end, done, then (later) Q5 timeout
  // Why: the stack finishes all sync code first; callbacks wait for it to empty.

  // Q6: if(false) still hoists the var
  console.log("--- Q6 ---");
  (function () {
    var x = 1;
    function a() {
      console.log(x); //      -> undefined
      if (false) {
        var x = 2;
      }
    }
    a();
  })();
  // Why: var x is hoisted to function a, even though the block never runs.

  // Q7: Closures keep separate environments
  console.log("--- Q7 ---");
  (function () {
    function outer() {
      let count = 0;
      return () => ++count;
    }
    const c1 = outer();
    const c2 = outer();
    console.log(c1(), c1(), c2()); // -> 1 2 1
  })();
  // Why: each outer() call creates a new environment with its own count.

  // Q8: Same as Q6 but with let
  console.log("--- Q8 ---");
  (function () {
    let x = 1;
    function a() {
      try {
        console.log(x); //    (throws)
      } catch (e) {
        console.log(e.name); // -> ReferenceError
      }
      let x = 2;
    }
    a();
  })();
  // Why: let x inside a() is in the TDZ, so it hides the outer x AND is locked.

  // Q9: Function declaration vs function expression
  console.log("--- Q9 ---");
  (function () {
    function test() {
      console.log(typeof fn); //    -> function
      console.log(typeof sayHi); // -> undefined
      var sayHi = function () {};
      function fn() {}
    }
    test();
  })();
  // Why: the declaration is fully hoisted; the expression only hoists the var.
}

/* ---------------------------------------------------------------------------
 *  Run everything
 * ------------------------------------------------------------------------ */
part1ExecutionContext();
part2CallStack();
part3LexicalEnvironment();
part4Scope();
part5Hoisting();
part6TDZ();
part7Closures();
part8Practice();

/* ----------------------------------------------------------------------------
 *  QUICK SUMMARY
 * ----------------------------------------------------------------------------
 *  Execution context : the environment code runs in (creation + execution)
 *  Call stack        : LIFO stack of contexts; callbacks wait for it to empty
 *  Lexical env.      : variables + link to outer env; decided by code position
 *  Scope             : global / function (var) / block (let, const)
 *  Hoisting          : declarations registered before code runs
 *  TDZ               : let/const/class locked until their declaration line
 *  Closure           : function + the lexical environment it was created in
 * -------------------------------------------------------------------------- */
