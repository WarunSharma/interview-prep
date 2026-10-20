
"use strict";

/*
==================================================
 JAVASCRIPT INTERVIEW NOTES
 HIGHER-ORDER FUNCTIONS & FUNCTIONAL PATTERNS
==================================================

CONTENTS
--------
01. First-Class Functions
02. Higher-Order Functions (HOF)
03. Callback Functions
04. Returning Functions and once()
05. map()
06. filter()
07. reduce()
08. Implement map() Polyfill
09. Implement filter() Polyfill
10. Implement reduce() Polyfill
11. Practical Uses of reduce()
12. Pure vs Impure Functions
13. Immutability and React
14. Shallow Copy and Nested Updates
15. compose() and pipe()
16. Point-Free Style
17. Common Interview Traps
18. Interview Questions
19. Output-Based Practice
20. Final Revision Cheat Sheet

REVISION METHOD:
Concept -> Rule -> Example -> Output -> Trap

==================================================
*/


// ==================================================
// 01. FIRST-CLASS FUNCTIONS
// ==================================================

/*
WHAT?

JavaScript treats functions like values.

We can:

1. Store a function in a variable.
2. Pass a function as an argument.
3. Return a function from another function.

REMEMBER:
Functions are values.
*/

{
  const greet = () => "Hello";

  const fn = greet;

  console.log(fn()); // Hello
}


// Passing a function

{
  function execute(fn) {
    return fn();
  }

  console.log(execute(() => "Hello"));
  // Hello
}


// Returning a function

{
  function outer() {
    return function inner() {
      return "Hello";
    };
  }

  const fn = outer();

  console.log(fn()); // Hello
}

/*
INTERVIEW:

First-class functions mean functions can
be used like other values.
*/


// ==================================================
// 02. HIGHER-ORDER FUNCTIONS (HOF)
// ==================================================

/*
WHAT?

A Higher-Order Function is a function that:

1. Takes another function as an argument.
OR
2. Returns another function.

It may do both.

REMEMBER:
HOF = Function working with functions.

Examples:

map()
filter()
reduce()
setTimeout()
once()
*/

{
  function doubleResult(fn, value) {
    return fn(value) * 2;
  }

  const square = n => n * n;

  console.log(doubleResult(square, 3));
  // 18
}

/*
HOW?

square(3) = 9

9 * 2 = 18

doubleResult is a HOF because
it accepts a function.
*/


// ==================================================
// 03. CALLBACK FUNCTIONS
// ==================================================

/*
WHAT?

A callback is a function passed to
another function to be executed.

Callbacks can execute:

1. Immediately (synchronously)
2. Later (asynchronously)
*/


// Synchronous callback

{
  function calculate(a, b, callback) {
    return callback(a, b);
  }

  console.log(
    calculate(2, 3, (a, b) => a + b)
  );

  // 5
}


// Asynchronous callback

{
  setTimeout(() => {
    console.log("Timer finished");
  }, 0);

  /*
  The callback runs after the current
  synchronous execution finishes.

  IMPORTANT:

  Callback does NOT automatically mean
  asynchronous.
  */
}


// ==================================================
// 04. RETURNING FUNCTIONS AND once()
// ==================================================

/*
WHAT?

A HOF can return a function.

The returned function may use a closure
to remember variables from the outer function.

Example: once()

GOAL:
Execute a function only once.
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

  const initialize = once(() => {
    console.log("Initializing");
    return 42;
  });

  console.log(initialize());
  // Initializing
  // 42

  console.log(initialize());
  // 42
}

/*
HOW?

called and result are stored in a closure.

First call:
Execute fn and store result.

Later calls:
Return stored result.

REMEMBER:
HOF + Closure = Persistent private state.
*/


// ==================================================
// 05. map()
// ==================================================

/*
WHAT?

map() transforms every existing array element.

Returns a NEW array.

The original array is not directly modified.

SYNTAX:
arr.map((value, index, array) => ...)

REMEMBER:
map = TRANSFORM
*/

{
  const numbers = [1, 2, 3];

  const doubled = numbers.map(n => n * 2);

  console.log(doubled);
  // [2, 4, 6]

  console.log(numbers);
  // [1, 2, 3]
}

/*
KEY POINTS:

- Returns a new array.
- Result has the same length as source.
- Callback receives value, index, array.
- Skips missing elements in sparse arrays.
- Preserves holes in corresponding positions.

IMPORTANT:

map() does not mutate the source array itself.

But a callback CAN mutate objects
referenced by the source array.
*/


// ==================================================
// 06. filter()
// ==================================================

/*
WHAT?

filter() keeps elements that pass a condition.

Returns a NEW array.

REMEMBER:
filter = SELECT
*/

{
  const numbers = [1, 2, 3, 4];

  const even = numbers.filter(n => n % 2 === 0);

  console.log(even);
  // [2, 4]
}

/*
HOW?

1 -> false -> Skip
2 -> true  -> Keep
3 -> false -> Skip
4 -> true  -> Keep

KEY POINTS:

- Returns a new array.
- Result length can be smaller.
- Keeps values whose callback is truthy.
- Skips holes in sparse arrays.
*/


// ==================================================
// 07. reduce()
// ==================================================

/*
WHAT?

reduce() combines array elements
into one accumulated result.

That result can be:

Number
String
Array
Object
Any other value

SYNTAX:

arr.reduce((acc, current) => {
  return updatedAcc;
}, initialValue);

REMEMBER:
reduce = ACCUMULATE
*/

{
  const numbers = [1, 2, 3, 4];

  const sum = numbers.reduce(
    (acc, n) => acc + n,
    0
  );

  console.log(sum);
  // 10
}

/*
HOW?

Initial acc = 0

Step 1: 0 + 1 = 1
Step 2: 1 + 2 = 3
Step 3: 3 + 3 = 6
Step 4: 6 + 4 = 10

Final result = 10
*/


// reduce() without initial value

{
  const numbers = [1, 2, 3];

  const sum = numbers.reduce(
    (acc, n) => acc + n
  );

  console.log(sum);
  // 6
}

/*
WITHOUT INITIAL VALUE:

First present element becomes accumulator.

Callback starts with the next present element.

For [1, 2, 3]:

acc = 1

1 + 2 = 3
3 + 3 = 6

IMPORTANT TRAP:

[].reduce((a, b) => a + b)

Throws TypeError.

No initial value and no element.
*/



"use strict";

// ==================================================
// 08. IMPLEMENT map() POLYFILL
// ==================================================

/*
INTERVIEW QUESTION:
Implement Array.prototype.map().

SYNTAX:
arr.myMap(callback, thisArg?)

CORE IDEA:

1. Access the original array using "this".
2. Create a new array of the same length.
3. Loop through existing elements.
4. Call callback(value, index, array).
5. Store transformed values.
6. Return the new array.

REMEMBER:
map = TRANSFORM

WHY "this"?
Because arr.myMap() is a method call.
Inside myMap, this refers to arr.
*/

{
  Array.prototype.myMap = function (callback, thisArg) {
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    const arr = this;
    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        result[i] = callback.call(
          thisArg,
          arr[i],
          i,
          arr
        );
      }
    }

    return result;
  };

  const numbers = [1, 2, 3];

  const doubled = numbers.myMap(n => n * 2);

  console.log(doubled);
  // [2, 4, 6]

  console.log(numbers);
  // [1, 2, 3]
}

/*
HOW?

numbers.myMap(callback)

Inside myMap:

this = numbers

i = 0 -> callback(1) -> 2
i = 1 -> callback(2) -> 4
i = 2 -> callback(3) -> 6

result = [2, 4, 6]


WHY "i in arr"?

Sparse arrays can contain missing elements.

map() skips missing elements and preserves
the holes in the returned array.


WHY callback.call(thisArg, ...)?

Native map supports an optional thisArg.

It controls "this" inside a regular callback.

Arrow callbacks ignore thisArg because
they capture "this" lexically.
*/


// Example: thisArg

{
  const numbers = [1, 2, 3];

  const config = {
    multiplier: 10
  };

  const result = numbers.myMap(
    function (n) {
      return n * this.multiplier;
    },
    config
  );

  console.log(result);
  // [10, 20, 30]
}

/*
REMEMBER:

map polyfill:

this -> Loop -> Transform -> Store -> Return

TIME:  O(n)
SPACE: O(n)
*/


// ==================================================
// 09. IMPLEMENT filter() POLYFILL
// ==================================================

/*
INTERVIEW QUESTION:
Implement Array.prototype.filter().

SYNTAX:
arr.myFilter(callback, thisArg?)

CORE IDEA:

1. Access the original array using "this".
2. Create an empty result array.
3. Loop through existing elements.
4. Check callback(value, index, array).
5. Push values when callback is truthy.
6. Return the result.

REMEMBER:
filter = SELECT
*/

{
  Array.prototype.myFilter = function (callback, thisArg) {
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    const arr = this;
    const result = [];

    for (let i = 0; i < arr.length; i++) {
      if (
        i in arr &&
        callback.call(thisArg, arr[i], i, arr)
      ) {
        result.push(arr[i]);
      }
    }

    return result;
  };

  const numbers = [1, 2, 3, 4];

  const even = numbers.myFilter(
    n => n % 2 === 0
  );

  console.log(even);
  // [2, 4]

  console.log(numbers);
  // [1, 2, 3, 4]
}

/*
HOW?

numbers.myFilter(callback)

Inside myFilter:

this = numbers

1 -> false -> Skip
2 -> true  -> Push
3 -> false -> Skip
4 -> true  -> Push

result = [2, 4]


DIFFERENCE FROM map:

map:
Transforms values.
Result has same length.

filter:
Selects values.
Result can have fewer elements.


WHY result.push()?

filter creates a dense array of
the selected values.

Unlike map, it does not preserve
the original indexes.
*/


// Example: thisArg

{
  const numbers = [5, 10, 15, 20];

  const config = {
    minimum: 10
  };

  const result = numbers.myFilter(
    function (n) {
      return n > this.minimum;
    },
    config
  );

  console.log(result);
  // [15, 20]
}

/*
REMEMBER:

filter polyfill:

this -> Loop -> Check -> Push -> Return

TIME:  O(n)
SPACE: O(n) worst case
*/


// ==================================================
// 10. IMPLEMENT reduce() POLYFILL
// ==================================================

/*
INTERVIEW QUESTION:
Implement Array.prototype.reduce().

SYNTAX:
arr.myReduce(callback, initialValue?)

CORE IDEA:

1. Access original array using "this".
2. Decide initial accumulator.
3. Loop through existing elements.
4. Update accumulator using callback.
5. Return final accumulator.

REMEMBER:
reduce = ACCUMULATE


IMPORTANT:

With initialValue:
Start accumulator with initialValue.
Process elements from index 0.

Without initialValue:
Use first present element as accumulator.
Process elements after it.

Empty array without initialValue:
Throw TypeError.
*/

{
  Array.prototype.myReduce = function (
    callback,
    initialValue
  ) {
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    const arr = this;

    let index = 0;
    let acc;

    // Was initialValue actually provided?
    if (arguments.length >= 2) {
      acc = initialValue;
    } else {
      // Find first existing element.
      while (
        index < arr.length &&
        !(index in arr)
      ) {
        index++;
      }

      if (index >= arr.length) {
        throw new TypeError(
          "Reduce of empty array with no initial value"
        );
      }

      acc = arr[index];
      index++;
    }

    // Accumulate remaining values.
    for (; index < arr.length; index++) {
      if (index in arr) {
        acc = callback(
          acc,
          arr[index],
          index,
          arr
        );
      }
    }

    return acc;
  };

  const numbers = [1, 2, 3, 4];

  console.log(
    numbers.myReduce((a, b) => a + b, 0)
  );
  // 10

  console.log(
    numbers.myReduce((a, b) => a + b)
  );
  // 10
}

/*
HOW WITH INITIAL VALUE?

[1, 2, 3, 4].myReduce(callback, 0)

acc = 0

0 + 1 = 1
1 + 2 = 3
3 + 3 = 6
6 + 4 = 10

Result = 10


HOW WITHOUT INITIAL VALUE?

[1, 2, 3, 4].myReduce(callback)

acc = 1 (first element)

1 + 2 = 3
3 + 3 = 6
6 + 4 = 10

Result = 10


WHY arguments.length >= 2?

Because these are DIFFERENT:

arr.myReduce(callback)

arr.myReduce(callback, undefined)

First:
No initial value provided.

Second:
initialValue is explicitly undefined.

Since myReduce receives callback and
initialValue as its two parameters,
arguments.length >= 2 detects whether
the second argument was provided.
*/


// Edge Case 1: Empty array with initial value

{
  console.log(
    [].myReduce((a, b) => a + b, 0)
  );

  // 0
}


// Edge Case 2: Empty array without initial value

{
  try {
    [].myReduce((a, b) => a + b);
  } catch (error) {
    console.log(error.name);
    // TypeError
  }
}


// Edge Case 3: Single element without initial value

{
  let calls = 0;

  const result = [42].myReduce((a, b) => {
    calls++;
    return a + b;
  });

  console.log(result);
  // 42

  console.log(calls);
  // 0
}

/*
WHY calls = 0?

Without initialValue:

42 becomes the accumulator.

There are no remaining elements.

Therefore, callback never executes.
*/


// Edge Case 4: Sparse array

{
  const numbers = [, , 5, 10];

  const sum = numbers.myReduce(
    (a, b) => a + b
  );

  console.log(sum);
  // 15
}

/*
WHY?

The first two indexes are holes.

reduce skips them.

First present element = 5.

Next present element = 10.

5 + 10 = 15.
*/


/*
REMEMBER:

reduce polyfill:

this -> Initialize -> Loop -> Accumulate -> Return

TIME:  O(n)
SPACE: O(1) auxiliary space


IMPORTANT:

reduce() does not support a separate thisArg.

The callback receives:

(accumulator, currentValue, index, array)

For regular callbacks, "this" is undefined
in strict mode unless separately bound.
*/


// ==================================================
// 11. FINAL REVISION CHEAT SHEET
// ==================================================

/*
==================================================
 ARRAY POLYFILLS - QUICK REVISION
==================================================

WHY Array.prototype?
--------------------
Native map/filter/reduce are array methods.

arr.myMap(callback)

The original array is available through "this".


MAP
---
arr.myMap(callback, thisArg?)

Transform values.

Create result = new Array(arr.length).

Loop through present elements.

result[i] = callback(value, index, arr)

Returns same-length array.


FILTER
------
arr.myFilter(callback, thisArg?)

Select values.

Create result = [].

Loop through present elements.

If callback returns truthy:
  result.push(value)

Returns array of matching elements.


REDUCE
------
arr.myReduce(callback, initialValue?)

Accumulate values.

With initialValue:
  acc = initialValue
  start at index 0

Without initialValue:
  acc = first present element
  start after that element

Loop:
  acc = callback(acc, value, index, arr)

Return acc.


MAIN DIFFERENCE
---------------
map    -> TRANSFORM
filter -> SELECT
reduce -> ACCUMULATE


CALLBACK ARGUMENTS
------------------
map:
(value, index, array)

filter:
(value, index, array)

reduce:
(accumulator, value, index, array)


thisArg
-------
map    -> Supports optional thisArg
filter -> Supports optional thisArg
reduce -> No thisArg


SPARSE ARRAYS
-------------
map:
Skips holes, preserves their positions.

filter:
Skips holes, returns selected values densely.

reduce:
Skips holes.


IMPORTANT EDGE CASES
--------------------
1. Invalid callback -> TypeError.
2. Empty reduce without seed -> TypeError.
3. Empty reduce with seed -> Returns seed.
4. Single-element reduce without seed ->
   Callback is not called.
5. Explicit undefined seed counts as provided.
6. Use regular functions on Array.prototype,
   not arrow functions.


TIME COMPLEXITY
---------------
map:    O(n)
filter: O(n)
reduce: O(n)


SPACE COMPLEXITY
----------------
map:    O(n)
filter: O(n) worst case
reduce: O(1) auxiliary space


==================================================
 INTERVIEW MEMORY TRICK
==================================================

map:
Create array -> Transform -> Store

filter:
Create array -> Check -> Push

reduce:
Initialize accumulator -> Update -> Return

==================================================
 END OF NOTES
==================================================

  
// ==================================================
// 11. PRACTICAL USES OF reduce()
// ==================================================

/*
reduce() is not limited to finding sums.

It can create:

- Numbers
- Arrays
- Objects
- Grouped data
*/


// Example 1: Sum

{
  const numbers = [1, 2, 3];

  const sum = numbers.reduce(
    (acc, n) => acc + n,
    0
  );

  console.log(sum); // 6
}


// Example 2: Flatten an array by one level

{
  const numbers = [[1, 2], [3, 4]];

  const flat = numbers.reduce(
    (acc, arr) => acc.concat(arr),
    []
  );

  console.log(flat);
  // [1, 2, 3, 4]
}


// Example 3: Group by department

{
  const employees = [
    { name: "Alex", dept: "IT" },
    { name: "John", dept: "HR" },
    { name: "Sam", dept: "IT" }
  ];

  const grouped = employees.reduce((acc, emp) => {
    if (!acc[emp.dept]) {
      acc[emp.dept] = [];
    }

    acc[emp.dept].push(emp.name);

    return acc;
  }, {});

  console.log(grouped);

  // {
  //   IT: ["Alex", "Sam"],
  //   HR: ["John"]
  // }
}


// Example 4: Implement map using reduce

{
  const numbers = [1, 2, 3];

  const doubled = numbers.reduce((acc, n) => {
    acc.push(n * 2);
    return acc;
  }, []);

  console.log(doubled);
  // [2, 4, 6]
}


// Example 5: Implement filter using reduce

{
  const numbers = [1, 2, 3, 4];

  const even = numbers.reduce((acc, n) => {
    if (n % 2 === 0) {
      acc.push(n);
    }

    return acc;
  }, []);

  console.log(even);
  // [2, 4]
}

/*
INTERVIEW:

reduce() is a general-purpose accumulator.

map() and filter() can be expressed
using reduce().

But prefer map/filter when they make
the intention clearer.
*/


// ==================================================
// 12. PURE vs IMPURE FUNCTIONS
// ==================================================

/*
PURE FUNCTION:

1. Same inputs -> Same output.
2. No externally observable side effects.

It should not:

- Mutate external state.
- Modify input objects.
- Perform I/O.
- Depend on changing external values.

REMEMBER:
Pure = Predictable + No side effects.
*/


// Pure function

{
  function add(a, b) {
    return a + b;
  }

  console.log(add(2, 3)); // 5
  console.log(add(2, 3)); // 5
}


// Impure function

{
  let count = 0;

  function increment() {
    count++;
    return count;
  }

  console.log(increment()); // 1
  console.log(increment()); // 2
}

/*
WHY IMPURE?

increment() modifies external count.

Calling it repeatedly produces
different results even with no arguments.
*/


// Mutation example

{
  function addItemImpure(cart, item) {
    cart.push(item);
    return cart;
  }

  const cart = ["book"];

  addItemImpure(cart, "pen");

  console.log(cart);
  // ["book", "pen"]
}


// Immutable alternative

{
  function addItemPure(cart, item) {
    return [...cart, item];
  }

  const cart = ["book"];

  const updated = addItemPure(cart, "pen");

  console.log(cart);
  // ["book"]

  console.log(updated);
  // ["book", "pen"]
}

/*
WHY PURE FUNCTIONS?

- Easier to test.
- Easier to reason about.
- Easier to memoize.
- Easier to compose.
*/


// ==================================================
// 13. IMMUTABILITY AND REACT
// ==================================================

/*
WHAT?

Immutability means not changing existing
state directly.

Instead, create a new object or array
with the updated values.

WHY IMPORTANT IN REACT?

React state updates commonly rely on
new references to identify changes.

Mutating an existing object can preserve
the same reference and cause missed updates.

REMEMBER:
Don't mutate old state.
Create new state.
*/

{
  const state = {
    count: 1
  };

  // Wrong approach:
  // state.count = 2;

  // Correct approach:
  const nextState = {
    ...state,
    count: 2
  };

  console.log(state.count);
  // 1

  console.log(nextState.count);
  // 2

  console.log(state === nextState);
  // false
}

/*
REACT EXAMPLE:

setUser(prev => ({
  ...prev,
  name: "Alex"
}));

Avoid:

user.name = "Alex";
setUser(user);

The second example reuses the same reference.
*/


// ==================================================
// 14. SHALLOW COPY AND NESTED UPDATES
// ==================================================

/*
IMPORTANT:

Spread syntax creates a SHALLOW copy.

Nested objects still share references.

To update nested state immutably,
copy each changed level.
*/

{
  const state = {
    user: {
      name: "Alex",
      age: 25
    },

    tags: ["JavaScript"]
  };

  const nextState = {
    ...state,

    user: {
      ...state.user,
      age: 26
    }
  };

  console.log(state.user.age);
  // 25

  console.log(nextState.user.age);
  // 26

  console.log(state.user === nextState.user);
  // false

  console.log(state.tags === nextState.tags);
  // true
}

/*
WHY?

state.user changed:
We created a new user object.

state.tags did not change:
We reused the existing tags reference.

This is called STRUCTURAL SHARING.

Useful for efficient immutable updates.
*/


// Common trap: map() with object mutation

{
  const items = [
    { count: 1 },
    { count: 2 }
  ];

  const updated = items.map(item => {
    item.count *= 10;
    return item;
  });

  console.log(items[0].count);
  // 10

  console.log(updated[0] === items[0]);
  // true
}

/*
WHY?

map() created a new array.

But the callback mutated the original
object inside the array.

A new array does not automatically mean
nested objects are copied.
*/


// Correct immutable update

{
  const items = [
    { count: 1 },
    { count: 2 }
  ];

  const updated = items.map(item => ({
    ...item,
    count: item.count * 10
  }));

  console.log(items[0].count);
  // 1

  console.log(updated[0].count);
  // 10

  console.log(updated[0] === items[0]);
  // false
}

/*
REMEMBER:

map() + mutation -> Still mutates objects.

map() + spread -> Creates new objects
at the copied level.
*/


// ==================================================
// 15. COMPOSITION: compose() AND pipe()
// ==================================================

/*
WHAT?

Composition connects functions.

The output of one function becomes
the input of another.

compose:
RIGHT to LEFT.

pipe:
LEFT to RIGHT.
*/

{
  const double = n => n * 2;
  const increment = n => n + 1;

  const compose = (...fns) => value =>
    fns.reduceRight((acc, fn) => fn(acc), value);

  const pipe = (...fns) => value =>
    fns.reduce((acc, fn) => fn(acc), value);

  console.log(compose(increment, double)(5));
  // 11

  console.log(pipe(increment, double)(5));
  // 12
}

/*
COMPOSE:

compose(increment, double)(5)

1. double(5) = 10
2. increment(10) = 11

RIGHT TO LEFT.


PIPE:

pipe(increment, double)(5)

1. increment(5) = 6
2. double(6) = 12

LEFT TO RIGHT.
*/


// Practical example

{
  const trim = str => str.trim();

  const lowercase = str => str.toLowerCase();

  const pipe = (...fns) => value =>
    fns.reduce((acc, fn) => fn(acc), value);

  const cleanInput = pipe(trim, lowercase);

  console.log(cleanInput("  JAVASCRIPT  "));
  // javascript
}

/*
REMEMBER:

compose -> Right to left.
pipe    -> Left to right.

Both are easier to reason about when
functions accept and return one value.
*/


// ==================================================
// 16. POINT-FREE STYLE
// ==================================================

/*
WHAT?

Point-free style means passing an existing
function directly without naming the
argument in a wrapper.

Use it only when it improves readability.
*/

{
  const words = ["A", "AB", "ABC"];

  // Normal style

  const lengths1 = words.map(word => word.length);

  // Point-free style

  const getLength = word => word.length;

  const lengths2 = words.map(getLength);

  console.log(lengths1);
  // [1, 2, 3]

  console.log(lengths2);
  // [1, 2, 3]
}

/*
REMEMBER:

Instead of:

arr.map(x => fn(x))

We can often write:

arr.map(fn)

BUT:

Be careful when fn accepts additional
arguments, because map passes:

(value, index, array)

Example:
map(parseInt) is a famous trap.
*/


// ==================================================
// 17. COMMON INTERVIEW TRAPS
// ==================================================

/*
TRAP 1:
Callback does not always mean asynchronous.


TRAP 2:
map() transforms elements.

filter() selects elements.

reduce() accumulates results.


TRAP 3:
map() returns a new array but can still
mutate referenced objects through its callback.


TRAP 4:
reduce() without an initial value uses
the first present element as accumulator.


TRAP 5:
reduce() on an empty array without
initial value throws TypeError.


TRAP 6:
A one-element array without a seed
does not invoke the reduce callback.


TRAP 7:
map(), filter(), and reduce() skip
holes in sparse arrays.


TRAP 8:
map() preserves holes.

filter() returns a dense result array
of selected elements.


TRAP 9:
Pure functions should not mutate
external state or input objects.


TRAP 10:
Spread syntax creates a shallow copy.


TRAP 11:
React state should be updated immutably.


TRAP 12:
compose() executes right to left.

pipe() executes left to right.


TRAP 13:
map(parseInt) produces unexpected results
because map passes the index as argument two.


TRAP 14:
Using + with strings can concatenate
instead of performing numeric addition.
*/


// ==================================================
// 18. COMMON INTERVIEW QUESTIONS
// ==================================================

/*
Q1. What is a higher-order function?

A:
A function that takes another function
as an argument or returns a function.


Q2. What is a callback?

A:
A function passed to another function
to be executed by it.


Q3. Difference between map and filter?

A:
map transforms values.

filter selects values based on a condition.


Q4. Difference between map and forEach?

A:
map returns a new transformed array.

forEach returns undefined and is commonly
used for side effects.


Q5. What does reduce do?

A:
It combines elements into an accumulator
and returns the final result.


Q6. What happens if reduce has no seed?

A:
The first present element becomes
the accumulator.

An empty or all-hole array throws.


Q7. How do you implement map?

A:
Create a result array, loop through present
elements, apply callback, store results.


Q8. How do you implement filter?

A:
Create an empty array, loop through present
elements, push values passing the condition.


Q9. How do you implement reduce?

A:
Initialize accumulator, loop through
present elements, update and return it.


Q10. What is a pure function?

A:
A function that gives the same output
for the same inputs and has no side effects.


Q11. Why is immutability important in React?

A:
New references help React identify
state changes and support predictable updates.


Q12. What is structural sharing?

A:
Copy changed parts of a data structure
while reusing unchanged references.


Q13. Difference between compose and pipe?

A:
compose:
Right to left.

pipe:
Left to right.


Q14. What is point-free style?

A:
Passing functions directly instead of
creating unnecessary argument wrappers.
*/


// ==================================================
// 19. OUTPUT-BASED PRACTICE QUESTIONS
// ==================================================

/*
QUESTION 1
----------

const numbers = [1, 2, 3];

console.log(numbers.map(n => n * 2));

ANSWER:
[2, 4, 6]


QUESTION 2
----------

const numbers = [1, 2, 3, 4];

console.log(numbers.filter(n => n > 2));

ANSWER:
[3, 4]


QUESTION 3
----------

const numbers = [1, 2, 3];

console.log(numbers.reduce((a, b) => a + b, 0));

ANSWER:
6


QUESTION 4
----------

console.log(
  ["1", "2", "3"].reduce((a, b) => a + b, 0)
);

ANSWER:
"0123"

WHY?
0 + "1" becomes "01".
Then strings concatenate.


QUESTION 5
----------

console.log(
  ["1", "2", "3"].reduce(
    (sum, n) => sum + Number(n),
    0
  )
);

ANSWER:
6


QUESTION 6
----------

console.log(["1", "2", "3"].map(parseInt));

ANSWER:
[1, NaN, NaN]

WHY?

map passes (value, index).

parseInt receives (string, radix).

parseInt("1", 0) -> 1
parseInt("2", 1) -> NaN
parseInt("3", 2) -> NaN


QUESTION 7
----------

console.log(["1", "2", "3"].map(Number));

ANSWER:
[1, 2, 3]


QUESTION 8
----------

console.log([42].reduce((a, b) => a + b));

ANSWER:
42

WHY?

The only element becomes accumulator.

Callback is never called.


QUESTION 9
----------

console.log([].reduce((a, b) => a + b));

ANSWER:
TypeError


QUESTION 10
-----------

const items = [{ count: 1 }];

const updated = items.map(item => {
  item.count = 10;
  return item;
});

console.log(items[0].count);

ANSWER:
10

WHY?

The callback mutated the original object.


QUESTION 11
-----------

const items = [{ count: 1 }];

const updated = items.map(item => ({
  ...item,
  count: 10
}));

console.log(items[0].count);
console.log(updated[0].count);

ANSWER:
1
10


QUESTION 12
-----------

const addOne = n => n + 1;
const double = n => n * 2;

const compose = (...fns) => value =>
  fns.reduceRight((acc, fn) => fn(acc), value);

console.log(compose(addOne, double)(5));

ANSWER:
11


QUESTION 13
-----------

const addOne = n => n + 1;
const double = n => n * 2;

const pipe = (...fns) => value =>
  fns.reduce((acc, fn) => fn(acc), value);

console.log(pipe(addOne, double)(5));

ANSWER:
12
*/


// ==================================================
// 20. FINAL REVISION CHEAT SHEET
// ==================================================

/*
==================================================
 HIGHER-ORDER FUNCTIONS - 2 MINUTE REVISION
==================================================

FIRST-CLASS FUNCTIONS
---------------------
Functions can be stored, passed, and returned.


HIGHER-ORDER FUNCTION
---------------------
Takes a function OR returns a function.


CALLBACK
--------
Function passed to another function.

Can be synchronous or asynchronous.


MAP
---
Transform every present element.

Returns new array.

Same length as source.


FILTER
------
Keep elements passing a condition.

Returns new array.

Length may be smaller.


REDUCE
------
Combine values into accumulator.

Returns one final result.


MAP POLYFILL
------------
Loop -> Transform -> Store -> Return


FILTER POLYFILL
---------------
Loop -> Check -> Push -> Return


REDUCE POLYFILL
---------------
Initialize -> Loop -> Accumulate -> Return


REDUCE WITHOUT SEED
-------------------
First present element becomes accumulator.

Empty/all-hole array -> TypeError.


PURE FUNCTION
-------------
Same input -> Same output.

No side effects.


IMPURE FUNCTION
---------------
Mutates external state or depends on
changing external values.


IMMUTABILITY
------------
Don't change old state.

Create new objects/arrays.


REACT STATE
-----------
Use new references for changed state.


SHALLOW COPY
------------
Spread copies only the top level.

Nested objects remain shared.


STRUCTURAL SHARING
------------------
Copy changed branches.

Reuse unchanged branches.


COMPOSE
-------
RIGHT TO LEFT.

compose(addOne, double)(5) -> 11


PIPE
----
LEFT TO RIGHT.

pipe(addOne, double)(5) -> 12


POINT-FREE STYLE
----------------
Pass existing functions directly
when it improves readability.


IMPORTANT TRAPS
---------------
1. map(parseInt) -> [1, NaN, NaN]
2. reduce([]) without seed -> TypeError
3. [42].reduce() callback not called
4. String + number can concatenate
5. map() can mutate nested objects
6. Spread creates shallow copies
7. compose and pipe have opposite order


==================================================
 HOW TO REMEMBER EVERYTHING
==================================================

HOF    -> Function working with functions.

map    -> TRANSFORM.
filter -> SELECT.
reduce -> ACCUMULATE.

pure   -> PREDICTABLE.
immutable -> COPY, DON'T MUTATE.

compose -> RIGHT TO LEFT.
pipe    -> LEFT TO RIGHT.

==================================================
 END OF NOTES
==================================================
*/
