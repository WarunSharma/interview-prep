
/*
============================================================
 TOPIC: CLOSURES IN DEPTH
============================================================

CONTENTS
--------
01. What Is a Closure?
02. Lexical Scope and Scope Chain
03. Closures Capture Bindings, Not Snapshots
04. Independent Closures
05. Shared Closure State
06. Data Privacy and Encapsulation
07. Function Factories
08. Memoization
09. Implement once()
10. Event Handlers and Closures
11. Implement debounce()
12. Implement throttle()
13. The var Loop Closure Bug
14. Fixing the Loop Closure Bug
15. Closures and Memory Management
16. Currying
17. Partial Application
18. Common Interview Traps
19. Interview Questions and Answers
20. Output-Based Practice Questions
21. Final Revision Cheat Sheet

Run:
node closures_in_depth_notes.js

IMPORTANT:
- Examples use separate blocks to avoid redeclaration.
- Timer examples run asynchronously.
- Try predicting outputs before running the code.

============================================================
*/


// ==========================================================
// 01. WHAT IS A CLOSURE?
// ==========================================================

/*
DEFINITION:

A closure is a function together with the lexical
environment in which that function was created.

In simple words:

A function remembers variables from its outer scope,
even after the outer function has finished executing.

IMPORTANT:

Closures capture variable bindings, not snapshots
of their values.

A closure can both READ and MODIFY captured variables.
*/

{
  function makeCounter() {
    let count = 0;

    return function increment() {
      count += 1;
      return count;
    };
  }

  const counter = makeCounter();

  console.log(counter()); // 1
  console.log(counter()); // 2
  console.log(counter()); // 3

  /*
  HOW DOES THIS WORK?

  STEP 1:
  makeCounter() executes.

  STEP 2:
  count = 0 is created.

  STEP 3:
  The inner increment function is created.

  STEP 4:
  increment closes over the count binding.

  STEP 5:
  makeCounter() returns the inner function.

  STEP 6:
  We call counter().

  STEP 7:
  The inner function still has access to count.

  WHY DOES count NOT RESET?

  Because we repeatedly call the SAME returned
  function, which accesses the SAME count binding.

  Only calling makeCounter() again creates a
  new independent environment.
  */
}


// ==========================================================
// 02. LEXICAL SCOPE AND SCOPE CHAIN
// ==========================================================

/*
LEXICAL SCOPE:

A function's access to variables is determined
by WHERE the function was defined.

NOT where the function is called.

JavaScript resolves variables through the
lexical scope chain.

Lookup order:

1. Current function scope
2. Enclosing function scope
3. Further outer scopes
4. Global scope

If a binding is not found, accessing it normally
causes a ReferenceError.
*/

{
  const globalValue = "Global";

  function outer() {
    const outerValue = "Outer";

    function inner() {
      const innerValue = "Inner";

      console.log(innerValue);  // Inner
      console.log(outerValue);  // Outer
      console.log(globalValue); // Global
    }

    return inner;
  }

  const fn = outer();

  fn();

  /*
  IMPORTANT:

  outer() has already returned.

  But fn() still accesses outerValue.

  This happens because inner was DEFINED
  inside outer.
  */
}


// ==========================================================
// 03. CLOSURES CAPTURE BINDINGS, NOT SNAPSHOTS
// ==========================================================

/*
VERY IMPORTANT INTERVIEW CONCEPT:

A closure does NOT copy the value of a variable
when the function is created.

It retains access to the variable binding.

If that binding changes, the closure sees
its updated value.
*/

{
  function createReader() {
    let value = 10;

    const read = () => value;

    value = 20;

    return read;
  }

  const reader = createReader();

  console.log(reader()); // 20

  /*
  WHY NOT 10?

  Because the closure captures the variable
  binding, not a snapshot of value = 10.
  */
}


// Another example: Mutating captured state

{
  function createState() {
    let value = 0;

    return {
      get() {
        return value;
      },

      set(newValue) {
        value = newValue;
      }
    };
  }

  const state = createState();

  console.log(state.get()); // 0

  state.set(100);

  console.log(state.get()); // 100

  /*
  Both get() and set() access the SAME variable.

  Updating it through set() changes what
  get() returns.
  */
}


// ==========================================================
// 04. INDEPENDENT CLOSURES
// ==========================================================

/*
Each call to an outer function creates a fresh
lexical environment.

Closures created by different calls do not
automatically share local state.
*/

{
  function makeCounter() {
    let count = 0;

    return () => ++count;
  }

  const a = makeCounter();
  const b = makeCounter();

  console.log(a()); // 1
  console.log(a()); // 2
  console.log(b()); // 1
  console.log(a()); // 3
  console.log(b()); // 2

  /*
  WHY?

  a has its own count.

  b has its own count.

  Each call to makeCounter() creates a
  separate environment.

  INTERVIEW TRAP:

  Same function definition does NOT mean
  the same captured local state.
  */
}


// ==========================================================
// 05. SHARED CLOSURE STATE
// ==========================================================

/*
Multiple functions created during the SAME
outer function call can share captured variables.

This is commonly used for controlled state.
*/

{
  function createCounter() {
    let count = 0;

    return {
      increment() {
        return ++count;
      },

      decrement() {
        return --count;
      },

      getValue() {
        return count;
      }
    };
  }

  const counter = createCounter();

  console.log(counter.increment()); // 1
  console.log(counter.increment()); // 2
  console.log(counter.decrement()); // 1
  console.log(counter.getValue());  // 1

  /*
  All three methods share the SAME count.

  KEY DIFFERENCE:

  Different createCounter() calls:
  Independent environments.

  Multiple methods returned from one call:
  Shared environment.
  */
}


// ==========================================================
// 06. DATA PRIVACY AND ENCAPSULATION
// ==========================================================

/*
Closures can provide private state.

Variables declared inside the outer function
cannot be accessed directly from outside.

Only returned functions can access them.

This is known as the module pattern.

Useful for:
- Counters
- Bank accounts
- Configuration
- Internal state
*/

{
  function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
      deposit(amount) {
        if (amount <= 0) {
          throw new Error("Invalid deposit amount");
        }

        balance += amount;
        return balance;
      },

      withdraw(amount) {
        if (amount <= 0) {
          throw new Error("Invalid withdrawal amount");
        }

        if (amount > balance) {
          throw new Error("Insufficient funds");
        }

        balance -= amount;
        return balance;
      },

      getBalance() {
        return balance;
      }
    };
  }

  const account = createBankAccount(100);

  console.log(account.deposit(50)); // 150
  console.log(account.withdraw(30)); // 120
  console.log(account.getBalance()); // 120

  console.log(account.balance); // undefined

  /*
  WHY IS account.balance UNDEFINED?

  balance is a local variable inside
  createBankAccount().

  It is NOT a property of the returned object.

  The returned methods access it through closures.

  IMPORTANT:

  Closures provide genuine encapsulation of
  local bindings.

  However, returning a mutable internal object
  directly can expose that object to mutation.
  */
}


// Private reference leak example

{
  function createStore() {
    const items = ["A", "B"];

    return {
      getUnsafe() {
        return items;
      },

      getSafe() {
        return [...items];
      }
    };
  }

  const store = createStore();

  const leaked = store.getUnsafe();

  leaked.push("C");

  console.log(store.getSafe());
  // ["A", "B", "C"]

  const safeCopy = store.getSafe();

  safeCopy.push("D");

  console.log(store.getSafe());
  // ["A", "B", "C"]

  /*
  getUnsafe() returns the actual internal array.

  External code can modify that array.

  getSafe() returns a shallow copy.

  NOTE:
  A shallow copy is sufficient here because
  the array contains only primitive strings.

  For nested mutable objects, a shallow copy
  would still share references.
  */
}


// ==========================================================
// 07. FUNCTION FACTORIES
// ==========================================================

/*
A function factory returns another function
configured using captured arguments.

Each returned function remembers the parameters
from its own creation call.
*/

{
  function multiplier(factor) {
    return function (number) {
      return number * factor;
    };
  }

  const double = multiplier(2);
  const triple = multiplier(3);

  console.log(double(5)); // 10
  console.log(triple(5)); // 15

  /*
  double captures factor = 2.

  triple captures factor = 3.

  Each function has its own environment.
  */
}


// Practical example: Role-based validation

{
  function hasMinimumAge(minimumAge) {
    return function (age) {
      return age >= minimumAge;
    };
  }

  const canVote = hasMinimumAge(18);

  console.log(canVote(20)); // true
  console.log(canVote(15)); // false

  /*
  Useful when we need multiple functions
  with different configurations.
  */
}


// ==========================================================
// 08. MEMOIZATION USING CLOSURES
// ==========================================================

/*
MEMOIZATION:

Caching the result of an expensive function.

If the same input is provided again,
return the cached result.

Closures are useful because the cache can
persist between calls without being global.
*/

{
  function memoize(fn) {
    const cache = new Map();

    return function (n) {
      if (cache.has(n)) {
        console.log("Cache hit");
        return cache.get(n);
      }

      console.log("Computing");

      const result = fn(n);

      cache.set(n, result);

      return result;
    };
  }

  function square(n) {
    return n * n;
  }

  const memoizedSquare = memoize(square);

  console.log(memoizedSquare(4));
  // Computing
  // 16

  console.log(memoizedSquare(4));
  // Cache hit
  // 16

  console.log(memoizedSquare(5));
  // Computing
  // 25

  /*
  HOW IT WORKS:

  memoize() executes once.

  cache is created.

  The returned function closes over cache.

  Every invocation accesses the same Map.

  WHY cache.has() INSTEAD OF cache.get()?

  Because a cached result could be:

  0
  false
  undefined

  cache.has() correctly detects whether
  the key exists.

  NOTE:

  This implementation handles one argument.

  For multiple arguments, we need an appropriate
  cache key strategy.

  Memoization is most suitable for functions
  whose results depend only on their inputs.
  */
}


// ==========================================================
// 09. IMPLEMENT once()
// ==========================================================

/*
INTERVIEW QUESTION:

Implement once(fn).

Requirements:

- Execute fn only on the first call.
- Remember its result.
- Return the same result on later calls.
- Preserve this and function arguments.

Closure variables:

called
result
*/

{
  function once(fn) {
    let called = false;
    let result;

    return function (...args) {
      if (!called) {
        called = true;
        result = fn.apply(this, args);
      }

      return result;
    };
  }

  const initialize = once(function () {
    console.log("Initialized");
    return 42;
  });

  console.log(initialize());
  // Initialized
  // 42

  console.log(initialize());
  // 42

  console.log(initialize());
  // 42

  /*
  fn executes only once.

  called and result remain accessible because
  the returned function closes over them.

  INTERVIEW DETAIL:

  fn.apply(this, args) preserves the caller's
  this value and forwards the arguments.

  This version marks the function as called
  before execution.

  If fn throws, later calls will not retry.
  */
}


// ==========================================================
// 10. EVENT HANDLERS AND CLOSURES
// ==========================================================

/*
Event handlers commonly use closures.

A handler can remember information from
the scope where it was created.

Example:

Each button handler can remember its item ID.

The following is browser code, so it is
commented out for Node.js compatibility.
*/

/*
function attachHandler(button, itemId) {
  button.addEventListener("click", function () {
    console.log("Clicked item:", itemId);
  });
}

const button = document.querySelector("#save");

attachHandler(button, 101);
*/

/*
WHY DOES THIS WORK?

The click callback closes over itemId.

Even after attachHandler() returns,
the callback can access itemId.

COMMON USES:

- Click handlers
- Form handlers
- API callbacks
- Timers
- Async operations
*/


// ==========================================================
// 11. IMPLEMENT debounce()
// ==========================================================

/*
DEBOUNCE:

Delay function execution until calls stop
for a specified duration.

Each new call resets the timer.

Example:

User types:

a
ab
abc

Instead of making three API calls,
execute only after typing stops.

Closure stores the timer ID.
*/

{
  function debounce(fn, delay) {
    let timer;

    return function (...args) {
      clearTimeout(timer);

      const context = this;

      timer = setTimeout(function () {
        fn.apply(context, args);
      }, delay);
    };
  }

  const search = debounce(function (query) {
    console.log("Searching:", query);
  }, 100);

  search("a");
  search("ab");
  search("abc");

  // After approximately 100 ms:
  // Searching: abc

  /*
  HOW IT WORKS:

  1. debounce() creates timer variable.

  2. Returned function closes over timer.

  3. Each call clears the previous timeout.

  4. A new timeout is scheduled.

  5. Only the last call runs if no further
     call occurs during the delay.

  USE CASES:

  - Search autocomplete
  - Input validation
  - Window resize handling
  - Auto-save after typing stops

  INTERVIEW QUESTION:

  Why use a closure here?

  Because timer must persist between calls
  without being a global variable.
  */
}


// ==========================================================
// 12. IMPLEMENT throttle()
// ==========================================================

/*
THROTTLE:

Allow a function to execute at most once
per specified time interval.

Unlike debounce, throttle does not wait
until all calls stop.

It limits execution frequency.

Common use cases:

- Scroll events
- Mouse movement
- Resize events
- Frequent button actions

The following is a simple leading-edge throttle.
*/

{
  function throttle(fn, delay) {
    let lastExecution = -Infinity;

    return function (...args) {
      const now = Date.now();

      if (now - lastExecution >= delay) {
        lastExecution = now;

        return fn.apply(this, args);
      }
    };
  }

  const logScroll = throttle(function () {
    console.log("Scroll handler executed");
  }, 1000);

  logScroll(); // Executes

  logScroll(); // Ignored if within 1 second

  /*
  HOW IT WORKS:

  lastExecution is stored in the closure.

  Each call checks the time elapsed since
  the previous execution.

  If enough time passed:
  Execute fn.

  Otherwise:
  Ignore the call.

  NOTE:

  This version does not schedule a trailing call.
  It simply drops calls made too soon.
  */
}


/*
DEBOUNCE vs THROTTLE

DEBOUNCE:
Wait until events stop.

THROTTLE:
Limit how frequently events execute.

EXAMPLE:

Search input:
Usually debounce.

Scroll position updates:
Often throttle.
*/


// ==========================================================
// 13. THE var LOOP CLOSURE BUG
// ==========================================================

/*
ONE OF THE MOST ASKED JAVASCRIPT INTERVIEW TRAPS.

var is function-scoped, not block-scoped.

Closures created inside a var loop share
the same i binding.

When callbacks execute later, they read
the final value of i.
*/

{
  const functions = [];

  for (var i = 0; i < 3; i++) {
    functions.push(() => i);
  }

  console.log(functions.map(fn => fn()));

  // [3, 3, 3]

  /*
  WHY?

  The loop executes:

  i = 0
  i = 1
  i = 2
  i = 3 -> loop ends

  All returned functions reference the SAME i.

  When called after the loop, i is 3.

  Closures capture bindings, not snapshots.
  */
}


// Classic setTimeout example

{
  for (var i = 0; i < 3; i++) {
    setTimeout(() => {
      console.log("var:", i);
    }, 0);
  }

  // var: 3
  // var: 3
  // var: 3

  /*
  setTimeout callbacks execute asynchronously.

  The synchronous loop finishes first.

  By the time callbacks run, i is 3.
  */
}


// ==========================================================
// 14. FIXING THE LOOP CLOSURE BUG
// ==========================================================

/*
FIX 1: Use let.

let is block-scoped.

In a for loop, JavaScript creates a fresh
binding for each iteration.
*/

{
  const functions = [];

  for (let i = 0; i < 3; i++) {
    functions.push(() => i);
  }

  console.log(functions.map(fn => fn()));

  // [0, 1, 2]
}


// Fix 2: IIFE (Immediately Invoked Function Expression)

{
  const functions = [];

  for (var i = 0; i < 3; i++) {
    (function (j) {
      functions.push(() => j);
    })(i);
  }

  console.log(functions.map(fn => fn()));

  // [0, 1, 2]

  /*
  HOW DOES IIFE FIX IT?

  Every iteration invokes a new function.

  Its parameter j receives the current i value.

  Each invocation creates a fresh j binding.

  Each closure captures a different j.
  */
}


// Fix 3: Function factory

{
  function createFunction(value) {
    return () => value;
  }

  const functions = [];

  for (var i = 0; i < 3; i++) {
    functions.push(createFunction(i));
  }

  console.log(functions.map(fn => fn()));

  // [0, 1, 2]
}


// Fix 4: bind()

{
  const functions = [];

  function getValue(value) {
    return value;
  }

  for (var i = 0; i < 3; i++) {
    functions.push(getValue.bind(null, i));
  }

  console.log(functions.map(fn => fn()));

  // [0, 1, 2]

  /*
  bind() fixes the argument at binding time.

  SUMMARY:

  var:
  Shared binding.

  let:
  Fresh binding per iteration.

  IIFE:
  Fresh function scope.

  Function factory:
  Fresh environment per call.

  bind:
  Preconfigured argument.
  */
}


// ==========================================================
// 15. CLOSURES AND MEMORY MANAGEMENT
// ==========================================================

/*
Closures can keep captured data alive.

Even after the outer function returns,
bindings needed by a reachable closure
remain available.

The engine can optimize away unused bindings.

Do not assume every variable in an outer scope
will always remain in memory.

Potential memory problems occur when long-lived
closures retain large objects or DOM references.
*/

{
  function createProcessor() {
    const largeData = new Array(1000).fill("data");

    return function process(index) {
      return largeData[index];
    };
  }

  let processor = createProcessor();

  console.log(processor(0)); // data

  /*
  The returned function needs largeData.

  Therefore, largeData must remain accessible
  while the closure is reachable.
  */

  processor = null;

  /*
  Once no references to the closure or its
  captured data remain, they may become
  eligible for garbage collection.

  Garbage collection timing is controlled
  by the JavaScript engine.
  */
}


/*
COMMON MEMORY LEAK SCENARIO:

A long-lived event listener closes over
a large object or DOM node.

If the listener remains registered,
the captured data may remain reachable.

Browser example:

const handler = () => {
  console.log(largeObject);
};

element.addEventListener("click", handler);

// Later:
element.removeEventListener("click", handler);

IMPORTANT:

- Remove listeners when no longer needed.
- Clear unnecessary intervals.
- Release long-lived references.
- Avoid capturing large data unnecessarily.

Closures themselves are not memory leaks.

Unnecessary retention of reachable data
is the actual problem.
*/


// ==========================================================
// 16. CURRYING
// ==========================================================

/*
CURRYING:

Transform a function taking multiple arguments
into a sequence of functions, each taking
one argument.

Example:

f(a, b, c)

becomes:

f(a)(b)(c)

Closures remember previously supplied arguments.
*/

{
  const add = a => b => c => a + b + c;

  console.log(add(1)(2)(3)); // 6

  /*
  HOW IT WORKS:

  add(1)
  Returns a function capturing a = 1.

  add(1)(2)
  Returns another function capturing b = 2.

  add(1)(2)(3)
  Calculates 1 + 2 + 3.
  */


  const addOne = add(1);

  const addOneAndTwo = addOne(2);

  console.log(addOneAndTwo(10)); // 13
}


// Practical currying example

{
  const calculateTax = rate => amount => {
    return amount * rate;
  };

  const calculateGST = calculateTax(0.18);

  console.log(calculateGST(1000)); // 180

  /*
  calculateGST remembers rate = 0.18.

  Useful for creating reusable configured
  functions.
  */
}


// ==========================================================
// 17. PARTIAL APPLICATION
// ==========================================================

/*
PARTIAL APPLICATION:

Fix some arguments of a function in advance.

The resulting function accepts the remaining
arguments.

Difference:

Currying:
Transforms into a chain of unary functions.

Partial application:
Pre-fills some arguments but does not require
a chain of single-argument calls.
*/

{
  function add(a, b, c) {
    return a + b + c;
  }

  const add10 = add.bind(null, 10);

  console.log(add10(20, 30)); // 60

  /*
  add10 has the first argument fixed to 10.

  The remaining arguments are provided later.

  bind() creates a new function with
  preconfigured arguments.
  */
}


// Partial application using closures

{
  function partialAdd(a) {
    return function (b, c) {
      return a + b + c;
    };
  }

  const addFive = partialAdd(5);

  console.log(addFive(10, 20)); // 35
}


// ==========================================================
// 18. COMMON INTERVIEW TRAPS
// ==========================================================

/*
TRAP 1:
Closures capture bindings, not value snapshots.

A closure sees the current value of a captured
variable when it executes.


TRAP 2:
var inside loops shares one binding.

Callbacks called after the loop often read
the final loop variable value.


TRAP 3:
let creates a fresh binding per iteration
in a standard for loop.


TRAP 4:
Two closures from the SAME outer invocation
can share state.


TRAP 5:
Closures from DIFFERENT outer invocations
have independent local environments.


TRAP 6:
Private variables can still expose mutable
objects if returned directly.


TRAP 7:
Closures may retain large referenced objects.

Long-lived listeners and timers can cause
unnecessary memory retention.


TRAP 8:
Closures do not automatically cause leaks.

Unreachable closures and their captured
data can be garbage collected.


TRAP 9:
Debounce and throttle are different.

Debounce waits until activity stops.

Throttle limits execution frequency.


TRAP 10:
A closure does not require returning a function.

Callbacks and event handlers can also
form closures.


TRAP 11:
Lexical scope depends on definition location,
not invocation location.


TRAP 12:
Calling the outer function again creates
a new local environment.


TRAP 13:
A function factory can produce independently
configured functions.


TRAP 14:
Memoization uses closure state to preserve
a cache between calls.
*/


// ==========================================================
// 19. COMMON INTERVIEW QUESTIONS AND ANSWERS
// ==========================================================

/*
Q1. What is a closure?

A:
A closure is a function together with its
lexical environment.

It retains access to bindings from its
definition scope, even after an enclosing
function returns.


Q2. Why does a closure remember variables?

A:
Because the function retains access to
the lexical environment in which it
was created.


Q3. Does a closure capture a value or binding?

A:
It captures a variable binding.

The current value can change over time.


Q4. Why does a counter not reset?

A:
Repeated calls to the same returned function
access the same captured count variable.


Q5. Why do separate counters not share state?

A:
Each outer function invocation creates
a fresh lexical environment.


Q6. How can closures provide private state?

A:
Keep variables inside an outer function and
expose controlled methods that access them.


Q7. What is the var loop closure bug?

A:
All callbacks share one function-scoped
var binding.

When called after the loop, they read
the final value.


Q8. How can we fix the var loop bug?

A:
Use let, an IIFE, a function factory,
or bound arguments.


Q9. How does memoization use closures?

A:
The returned function retains a private
cache across calls.


Q10. How does debounce use closures?

A:
The returned function retains a timer ID.

New calls clear the previous timer and
schedule a new one.


Q11. How does throttle use closures?

A:
The returned function retains timing state
to restrict execution frequency.


Q12. Can closures cause memory leaks?

A:
Closures can keep referenced data alive.

Long-lived closures can unintentionally
retain large objects.

Unused, unreachable closures can be
garbage collected.


Q13. What is currying?

A:
Transforming a multi-argument function
into a sequence of single-argument functions.


Q14. What is partial application?

A:
Creating a new function with some arguments
already supplied.


Q15. What is the difference between lexical
scope and dynamic scope?

A:
Lexical scope resolves variables based on
where functions are defined.

Dynamic scope would resolve them based on
the calling context.

JavaScript uses lexical scope.


Q16. Do closures work with async callbacks?

A:
Yes.

Callbacks scheduled with setTimeout,
event handlers, and other asynchronous APIs
can access captured lexical variables.
*/


// ==========================================================
// 20. OUTPUT-BASED PRACTICE QUESTIONS
// ==========================================================

/*
Try predicting each output before reading
the answer.

------------------------------------------------------------
QUESTION 1: Independent Counters
------------------------------------------------------------

function makeCounter() {
  let count = 0;

  return () => ++count;
}

const a = makeCounter();
const b = makeCounter();

console.log(a(), a(), b(), a());

ANSWER:

1 2 1 3

EXPLANATION:

a and b have separate captured count variables.


------------------------------------------------------------
QUESTION 2: var Loop
------------------------------------------------------------

const fns = [];

for (var i = 0; i < 3; i++) {
  fns.push(() => i);
}

console.log(fns.map(fn => fn()));

ANSWER:

[3, 3, 3]

EXPLANATION:

All callbacks share the same var binding.


------------------------------------------------------------
QUESTION 3: let Loop
------------------------------------------------------------

const fns = [];

for (let i = 0; i < 3; i++) {
  fns.push(() => i);
}

console.log(fns.map(fn => fn()));

ANSWER:

[0, 1, 2]

EXPLANATION:

Each iteration gets a fresh i binding.


------------------------------------------------------------
QUESTION 4: Shared State
------------------------------------------------------------

function make() {
  let n = 0;

  return {
    a: () => ++n,
    b: () => ++n
  };
}

const obj = make();

console.log(obj.a());
console.log(obj.b());
console.log(obj.a());

ANSWER:

1
2
3

EXPLANATION:

Both methods share the same n.


------------------------------------------------------------
QUESTION 5: Captured Binding
------------------------------------------------------------

function outer() {
  let x = 10;

  const inner = () => x;

  x = 50;

  return inner;
}

console.log(outer()());

ANSWER:

50

EXPLANATION:

The closure captures the variable binding,
not the initial value.


------------------------------------------------------------
QUESTION 6: Function Factory
------------------------------------------------------------

function multiply(a) {
  return b => a * b;
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5), triple(5));

ANSWER:

10 15


------------------------------------------------------------
QUESTION 7: Private State
------------------------------------------------------------

function create() {
  let count = 0;

  return {
    increment() {
      return ++count;
    }
  };
}

const obj = create();

console.log(obj.increment());
console.log(obj.count);

ANSWER:

1
undefined

EXPLANATION:

count is a local variable, not an object property.


------------------------------------------------------------
QUESTION 8: Currying
------------------------------------------------------------

const add = a => b => c => a + b + c;

console.log(add(2)(3)(4));

ANSWER:

9


------------------------------------------------------------
QUESTION 9: Closure with Mutable Object
------------------------------------------------------------

function outer() {
  const user = {
    name: "Alex"
  };

  return {
    getUser: () => user
  };
}

const obj = outer();

obj.getUser().name = "John";

console.log(obj.getUser().name);

ANSWER:

John

EXPLANATION:

The returned method exposes the same
mutable object reference.


------------------------------------------------------------
QUESTION 10: Shared vs Independent Environments
------------------------------------------------------------

function create() {
  let x = 0;

  return {
    inc: () => ++x,
    get: () => x
  };
}

const a = create();
const b = create();

a.inc();
a.inc();
b.inc();

console.log(a.get(), b.get());

ANSWER:

2 1

EXPLANATION:

Methods within one object share state.

Separate create() calls have separate state.


------------------------------------------------------------
QUESTION 11: Lexical Scope
------------------------------------------------------------

let value = "global";

function outer() {
  let value = "outer";

  return function inner() {
    console.log(value);
  };
}

function execute(fn) {
  let value = "execute";
  fn();
}

execute(outer());

ANSWER:

outer

EXPLANATION:

Lexical scope depends on where inner
was defined, not where it was called.


------------------------------------------------------------
QUESTION 12: once()
------------------------------------------------------------

function once(fn) {
  let called = false;
  let result;

  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }

    return result;
  };
}

const add = once((a, b) => a + b);

console.log(add(2, 3));
console.log(add(10, 20));

ANSWER:

5
5

EXPLANATION:

The function executes only on the first call.

Later calls return the stored result.
*/


// ==========================================================
// 21. FINAL REVISION CHEAT SHEET
// ==========================================================

/*
============================================================
 CLOSURES - QUICK REVISION
============================================================

DEFINITION
----------
Closure = Function + Lexical Environment


CORE IDEA
---------
A function retains access to variables
from the scope where it was defined.


VARIABLE CAPTURE
----------------
Captures bindings, not snapshots.


LEXICAL SCOPE
-------------
Based on definition location,
not invocation location.


INDEPENDENT STATE
-----------------
Different outer function calls create
different environments.


SHARED STATE
------------
Functions from the same outer invocation
can share captured variables.


PRIVATE STATE
-------------
Keep variables inside the outer function.

Expose controlled methods.


FUNCTION FACTORY
----------------
Return functions configured with
captured arguments.


MEMOIZATION
-----------
Closure stores a cache.

Avoid repeated computations.


once()
------
Closure stores:
- called
- result


DEBOUNCE
--------
Closure stores a timer.

Execute after calls stop.


THROTTLE
--------
Closure stores timing state.

Limit execution frequency.


var LOOP
--------
One shared binding.

Output:
[3, 3, 3]


let LOOP
--------
Fresh binding per iteration.

Output:
[0, 1, 2]


IIFE
----
Creates a fresh scope immediately.


MEMORY
------
Reachable closures may keep captured
data alive.

Remove unnecessary listeners and timers.


CURRYING
--------
f(a, b, c)
becomes
f(a)(b)(c)


PARTIAL APPLICATION
-------------------
Fix some arguments in advance.


MOST IMPORTANT INTERVIEW TOPICS
-------------------------------
1. Precise definition of closure
2. Lexical scope and scope chain
3. Captured bindings vs values
4. Independent vs shared closure state
5. Private counter implementation
6. var vs let in loops
7. Implement once()
8. Implement memoize()
9. Implement debounce()
10. Implement throttle()
11. Currying and partial application
12. Closures and memory retention


INTERVIEW ONE-LINER
-------------------
A closure is a function that retains access
to its lexical environment, allowing it to
read and modify captured variables even
after the enclosing function returns.

============================================================
 END OF NOTES
============================================================
*/
