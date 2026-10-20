
"use strict";

/*
==================================================
 JAVASCRIPT INTERVIEW NOTES
 CALL, APPLY, BIND, CURRYING & COMPOSITION
==================================================

CONTENTS
--------
1. call()
2. apply()
3. bind()
4. call vs apply vs bind
5. Method Borrowing
6. Practical Uses of bind()
7. bind() Is Permanent
8. Implement bind() Polyfill
9. Currying
10. Implement curry()
11. Currying vs Partial Application
12. Function Composition
13. compose() vs pipe()
14. Common Interview Traps
15. Interview Questions
16. Output-Based Practice
17. Final Revision Cheat Sheet

REVISION METHOD:
Concept -> Rule -> Example -> Output -> Trap

==================================================
*/


// ==================================================
// 1. call()
// ==================================================

/*
WHAT?

call() executes a function immediately
with a manually specified "this".

SYNTAX:
fn.call(thisArg, arg1, arg2)

REMEMBER:
call = Execute now + Comma-separated arguments
*/

{
  function greet(city) {
    return `${this.name} from ${city}`;
  }

  const user = { name: "Alex" };

  console.log(greet.call(user, "Delhi"));
  // Alex from Delhi
}

/*
WHY?

Normally, greet() is a standalone function.

call(user) tells JavaScript:

Inside greet, this = user.

INTERVIEW:
call() invokes the function immediately.
*/


// ==================================================
// 2. apply()
// ==================================================

/*
WHAT?

apply() works like call().

The difference is how arguments are passed.

call  -> Separate arguments
apply -> Array of arguments

SYNTAX:
fn.apply(thisArg, [arg1, arg2])
*/

{
  function greet(city, country) {
    return `${this.name} from ${city}, ${country}`;
  }

  const user = { name: "Alex" };

  console.log(
    greet.apply(user, ["Delhi", "India"])
  );

  // Alex from Delhi, India
}

/*
REMEMBER:

call(user, "Delhi", "India")

apply(user, ["Delhi", "India"])

Both execute immediately.
*/


// ==================================================
// 3. bind()
// ==================================================

/*
WHAT?

bind() creates a NEW function with a fixed "this".

It does NOT execute immediately.

SYNTAX:
const newFn = fn.bind(thisArg)

REMEMBER:
bind = Return function for later.
*/

{
  function greet() {
    return `Hello ${this.name}`;
  }

  const user = { name: "Alex" };

  const boundGreet = greet.bind(user);

  console.log(boundGreet());
  // Hello Alex
}

/*
HOW?

greet.bind(user)
-> Creates a new function.

boundGreet()
-> Executes with this = user.

IMPORTANT:
bind() does not modify the original function.
*/


// ==================================================
// 4. call vs apply vs bind
// ==================================================

/*
MOST IMPORTANT COMPARISON:

call:
- Executes immediately
- Arguments passed separately

apply:
- Executes immediately
- Arguments passed as an array

bind:
- Returns a new function
- Can pre-fill arguments

MEMORY TRICK:

CALL  -> COMMA
APPLY -> ARRAY
BIND  -> BAKE VALUES FOR LATER
*/

{
  function add(a, b) {
    return this.value + a + b;
  }

  const obj = { value: 10 };

  console.log(add.call(obj, 2, 3));
  // 15

  console.log(add.apply(obj, [2, 3]));
  // 15

  const boundAdd = add.bind(obj, 2);

  console.log(boundAdd(3));
  // 15
}

/*
INTERVIEW ONE-LINER:

call and apply invoke immediately.

bind returns a new function with
a fixed receiver and optional pre-filled args.
*/


// ==================================================
// 5. METHOD BORROWING
// ==================================================

/*
WHAT?

Using a method belonging to one object
with another object.

call() and apply() make this possible.
*/

{
  const user1 = {
    name: "Alex",

    greet() {
      return `Hello ${this.name}`;
    }
  };

  const user2 = {
    name: "John"
  };

  console.log(user1.greet.call(user2));
  // Hello John
}

/*
WHY?

The function is taken from user1.

But call(user2) makes:

this = user2.

This is called METHOD BORROWING.
*/


// Borrowing an Array method

{
  function convertToArray() {
    return Array.prototype.slice.call(arguments);
  }

  console.log(convertToArray(1, 2, 3));
  // [1, 2, 3]
}

/*
WHY?

arguments is array-like, but not an Array.

slice() is borrowed from Array.prototype.

MODERN ALTERNATIVE:

function convertToArray(...args) {
  return args;
}

Prefer rest parameters in new code.
*/


// ==================================================
// 6. PRACTICAL USES OF bind()
// ==================================================

/*
TWO COMMON USES:

1. Fixing lost "this"
2. Partial application
*/


// USE 1: Fixing lost this

{
  const user = {
    name: "Alex",

    greet() {
      return this.name;
    }
  };

  const fn = user.greet;

  try {
    fn();
  } catch (error) {
    console.log(error.name);
    // TypeError
  }

  const fixedFn = user.greet.bind(user);

  console.log(fixedFn());
  // Alex
}

/*
WHY?

const fn = user.greet

This removes the object receiver.

fn() is now a standalone call.

In strict mode:
this = undefined.

bind(user) fixes the receiver.
*/


// USE 2: Partial Application

{
  function multiply(a, b) {
    return a * b;
  }

  const double = multiply.bind(null, 2);

  console.log(double(5)); // 10
  console.log(double(8)); // 16
}

/*
HOW?

multiply.bind(null, 2)

Fixes the first argument:

a = 2

Later:

double(5)

Supplies:

b = 5

Result = 2 * 5 = 10.

REMEMBER:
bind() can fix both "this" and arguments.
*/


// ==================================================
// 7. bind() IS PERMANENT
// ==================================================

/*
Once a function is bound using bind(),
its bound "this" cannot be replaced
by another bind(), call(), or apply().
*/

{
  function show() {
    return this.name;
  }

  const first = show.bind({ name: "Alex" });

  const second = first.bind({ name: "John" });

  console.log(second());
  // Alex
}

/*
WHY?

first already has a bound receiver.

Binding again cannot replace it.

REMEMBER:
First bind wins for "this".

EXCEPTION:
A constructor call using new creates a new
receiver instead of using the bound object.
*/


// ==================================================
// 8. IMPLEMENT bind() POLYFILL
// ==================================================

/*
INTERVIEW QUESTION:

Implement your own bind().

CORE IDEA:

1. Save the original function.
2. Save the supplied thisArg.
3. Save pre-filled arguments.
4. Return a new function.
5. When called, execute the original function
   with combined arguments.

Start with this SIMPLE version.
*/

{
  Function.prototype.myBind = function (
    context,
    ...fixedArgs
  ) {
    const originalFn = this;

    return function (...laterArgs) {
      return originalFn.apply(
        context,
        [...fixedArgs, ...laterArgs]
      );
    };
  };

  function greet(city) {
    return `${this.name} from ${city}`;
  }

  const user = { name: "Alex" };

  const fn = greet.myBind(user, "Delhi");

  console.log(fn());
  // Alex from Delhi
}

/*
HOW IT WORKS:

greet.myBind(user, "Delhi")

Stores:
- originalFn = greet
- context = user
- fixedArgs = ["Delhi"]

Returns a function.

Calling fn() executes:

greet.apply(user, ["Delhi"])

WHY CLOSURE?

The returned function remembers:

originalFn
context
fixedArgs

IMPORTANT LIMITATION:

This is a BASIC educational polyfill.

It does not reproduce native bind()
constructor behavior with new.
*/


// Advanced: Constructor-aware bind()

/*
Only revise this after understanding
the simple polyfill.

When a bound function is called with new,
the bound receiver is ignored.

The pre-filled arguments are still used.
*/

{
  function myBind(fn, context, ...fixedArgs) {
    function bound(...laterArgs) {
      const args = [...fixedArgs, ...laterArgs];

      if (new.target) {
        return Reflect.construct(
          fn,
          args,
          new.target === bound ? fn : new.target
        );
      }

      return fn.apply(context, args);
    }

    return bound;
  }

  function Person(name, age) {
    this.name = name;
    this.age = age;
  }

  const BoundPerson = myBind(
    Person,
    { name: "Ignored" },
    "Alex"
  );

  const person = new BoundPerson(25);

  console.log(person.name); // Alex
  console.log(person.age);  // 25

  console.log(person instanceof Person);
  // true
}

/*
KEY IDEA:

new creates a new object.

The bound context is ignored.

This helper demonstrates the important
constructor behavior, but is not a complete
specification-level replacement for bind().
*/


// ==================================================
// 9. CURRYING
// ==================================================

/*
WHAT?

Currying converts a function with multiple
arguments into a chain of functions.

NORMAL:
add(1, 2, 3)

CURRIED:
add(1)(2)(3)

REMEMBER:
Currying = One argument at a time.
*/

{
  function add(a, b, c) {
    return a + b + c;
  }

  console.log(add(1, 2, 3));
  // 6

  const curriedAdd = a => b => c => a + b + c;

  console.log(curriedAdd(1)(2)(3));
  // 6
}

/*
HOW?

curriedAdd(1)
-> Returns function remembering a = 1.

curriedAdd(1)(2)
-> Returns function remembering b = 2.

curriedAdd(1)(2)(3)
-> Calculates 1 + 2 + 3.

Currying works using CLOSURES.
*/


// Practical example

{
  const multiply = a => b => a * b;

  const double = multiply(2);

  console.log(double(5)); // 10
  console.log(double(8)); // 16
}

/*
WHY USE CURRYING?

It helps create reusable functions
with preconfigured values.
*/


// ==================================================
// 10. IMPLEMENT curry()
// ==================================================

/*
INTERVIEW QUESTION:

Implement a generic curry().

GOAL:

sum(1, 2, 3)

Should support:

curried(1)(2)(3)
curried(1, 2)(3)
curried(1)(2, 3)
curried(1, 2, 3)

CORE IDEA:

Keep collecting arguments until we have
enough to call the original function.
*/

{
  function curry(fn) {
    return function curried(...args) {
      if (args.length >= fn.length) {
        return fn(...args);
      }

      return (...nextArgs) => {
        return curried(...args, ...nextArgs);
      };
    };
  }

  function sum(a, b, c) {
    return a + b + c;
  }

  const curriedSum = curry(sum);

  console.log(curriedSum(1)(2)(3));
  // 6

  console.log(curriedSum(1, 2)(3));
  // 6

  console.log(curriedSum(1)(2, 3));
  // 6

  console.log(curriedSum(1, 2, 3));
  // 6
}

/*
HOW IT WORKS:

fn.length = Number of expected parameters
(for ordinary parameters without defaults).

sum.length = 3

curriedSum(1)
-> 1 argument, need 3
-> Return another function.

curriedSum(1)(2)
-> 2 arguments, need 3
-> Return another function.

curriedSum(1)(2)(3)
-> 3 arguments
-> Execute sum(1, 2, 3).

IMPORTANT:

This is a simple arity-based curry helper.

fn.length can be misleading when functions
use default or rest parameters.

It also does not preserve a custom receiver
across all grouped calls.
*/


// ==================================================
// 11. CURRYING vs PARTIAL APPLICATION
// ==================================================

/*
They are related but different.

CURRYING:
Transforms a multi-argument function into
a chain of single-argument functions.

PARTIAL APPLICATION:
Fixes some arguments and returns a function
for the remaining arguments.
*/


// Currying

{
  const add = a => b => c => a + b + c;

  console.log(add(1)(2)(3));
  // 6
}


// Partial Application

{
  function add(a, b, c) {
    return a + b + c;
  }

  const add10 = add.bind(null, 10);

  console.log(add10(20, 30));
  // 60
}

/*
MEMORY TRICK:

Currying:
add(1)(2)(3)

Partial:
add10(20, 30)

Currying changes the calling structure.

Partial application fixes some arguments.

A flexible curry helper may accept
groups of arguments.
*/


// ==================================================
// 12. FUNCTION COMPOSITION
// ==================================================

/*
WHAT?

Function composition combines small
functions into one function.

The output of one function becomes
the input of another.

Example:

double(5) = 10
increment(10) = 11

Combined result = 11.

REMEMBER:
Composition = Connect functions.
*/

{
  const double = n => n * 2;
  const increment = n => n + 1;

  const result = increment(double(5));

  console.log(result);
  // 11
}

/*
WHY USE COMPOSITION?

Instead of writing one large function,
combine smaller reusable functions.
*/


// ==================================================
// 13. compose() vs pipe()
// ==================================================

/*
BOTH combine functions.

DIFFERENCE:

compose():
Executes RIGHT to LEFT.

pipe():
Executes LEFT to RIGHT.

MEMORY TRICK:

compose -> RIGHT to LEFT
pipe    -> LEFT to RIGHT
*/


// compose()

{
  const compose = (...functions) => value => {
    return functions.reduceRight(
      (result, fn) => fn(result),
      value
    );
  };

  const double = n => n * 2;
  const increment = n => n + 1;

  const calculate = compose(increment, double);

  console.log(calculate(5));
  // 11
}

/*
HOW?

compose(increment, double)(5)

Execution order:

1. double(5) = 10
2. increment(10) = 11

RIGHT TO LEFT.
*/


// pipe()

{
  const pipe = (...functions) => value => {
    return functions.reduce(
      (result, fn) => fn(result),
      value
    );
  };

  const double = n => n * 2;
  const increment = n => n + 1;

  const calculate = pipe(increment, double);

  console.log(calculate(5));
  // 12
}

/*
HOW?

pipe(increment, double)(5)

Execution order:

1. increment(5) = 6
2. double(6) = 12

LEFT TO RIGHT.
*/


/*
IMPORTANT INTERVIEW DIFFERENCE:

compose(increment, double)(5)
-> 11

pipe(increment, double)(5)
-> 12

Same functions.

Different execution order.
*/


// ==================================================
// 14. COMMON INTERVIEW TRAPS
// ==================================================

/*
TRAP 1:
call() and apply() execute immediately.

bind() returns a function.


TRAP 2:
call() accepts separate arguments.

apply() accepts an array or array-like
collection of arguments.


TRAP 3:
bind() can pre-fill arguments.

This is partial application.


TRAP 4:
Once "this" is bound using bind(),
another bind() cannot replace it.


TRAP 5:
new overrides the bound receiver
when constructing with a bound function.


TRAP 6:
Detaching a regular method loses
its implicit "this" binding.


TRAP 7:
Arrow functions have lexical "this".

call(), apply(), and bind() cannot
replace an arrow's "this".


TRAP 8:
Currying and partial application
are not exactly the same.


TRAP 9:
Currying uses closures to remember
previous arguments.


TRAP 10:
compose() executes right to left.

pipe() executes left to right.


TRAP 11:
A basic bind polyfill may fail
when used with new.


TRAP 12:
fn.length does not always represent
the total number of declared parameters.
*/


// ==================================================
// 15. COMMON INTERVIEW QUESTIONS
// ==================================================

/*
Q1. Difference between call, apply, bind?

A:
call:
Executes immediately with separate arguments.

apply:
Executes immediately with an array of arguments.

bind:
Returns a new bound function.


Q2. What is method borrowing?

A:
Using one object's method with another object
through call() or apply().


Q3. Why use bind()?

A:
To preserve "this" or pre-fill arguments.


Q4. Can bind() be overridden?

A:
Another call/apply/bind cannot replace
an already-bound receiver.

new is the constructor exception.


Q5. What is partial application?

A:
Fixing some function arguments in advance.


Q6. What is currying?

A:
Transforming a function into a sequence
of functions that accept one argument each.


Q7. How does currying work internally?

A:
Using closures to remember previously
supplied arguments.


Q8. What is function composition?

A:
Combining functions so the output of one
becomes the input of another.


Q9. Difference between compose and pipe?

A:
compose:
Right to left.

pipe:
Left to right.


Q10. What is the core logic of a bind polyfill?

A:
Return a function that executes the original
function using apply() with a stored receiver
and combined arguments.


Q11. What is the core logic of curry()?

A:
Keep collecting arguments until enough
arguments are available to execute fn.


Q12. What is the limitation of fn.length?

A:
Default and rest parameters affect the
reported parameter count.

A generic curry based on fn.length
may execute earlier than expected.
*/


// ==================================================
// 16. OUTPUT-BASED PRACTICE QUESTIONS
// ==================================================

/*
QUESTION 1
----------

function show() {
  return this.name;
}

const user = { name: "Alex" };

console.log(show.call(user));

ANSWER:
Alex


QUESTION 2
----------

function add(a, b) {
  return a + b;
}

console.log(add.apply(null, [2, 3]));

ANSWER:
5


QUESTION 3
----------

function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);

console.log(double(10));

ANSWER:
20


QUESTION 4
----------

function show() {
  return this.name;
}

const fn = show.bind({ name: "A" });

console.log(fn.call({ name: "B" }));

ANSWER:
A


QUESTION 5
----------

const add = a => b => a + b;

console.log(add(5)(10));

ANSWER:
15


QUESTION 6
----------

const double = n => n * 2;
const increment = n => n + 1;

console.log(increment(double(5)));

ANSWER:
11


QUESTION 7
----------

const compose = (...fns) => value =>
  fns.reduceRight((result, fn) => fn(result), value);

const addOne = n => n + 1;
const double = n => n * 2;

console.log(compose(addOne, double)(5));

ANSWER:
11


QUESTION 8
----------

const pipe = (...fns) => value =>
  fns.reduce((result, fn) => fn(result), value);

const addOne = n => n + 1;
const double = n => n * 2;

console.log(pipe(addOne, double)(5));

ANSWER:
12


QUESTION 9
----------

function add(a, b, c) {
  return a + b + c;
}

const add10 = add.bind(null, 10);

console.log(add10(20, 30));

ANSWER:
60


QUESTION 10
-----------

function Person(name) {
  this.name = name;
}

const Bound = Person.bind({ name: "Old" });

console.log(new Bound("New").name);

ANSWER:
New
*/


// ==================================================
// 17. FINAL REVISION CHEAT SHEET
// ==================================================

/*
==================================================
 2-MINUTE REVISION
==================================================

CALL
----
fn.call(obj, a, b)

Executes immediately.

Arguments separated by commas.


APPLY
-----
fn.apply(obj, [a, b])

Executes immediately.

Arguments passed as an array.


BIND
----
const newFn = fn.bind(obj, a)

Returns a function.

Fixes "this" and optionally arguments.


MEMORY TRICK
------------
CALL  -> COMMA
APPLY -> ARRAY
BIND  -> BAKE FOR LATER


METHOD BORROWING
----------------
obj1.method.call(obj2)

Uses obj1's method with obj2 as "this".


BIND USE CASES
--------------
1. Preserve "this".
2. Partial application.


BIND POLYFILL
-------------
Store original function, receiver, and args.

Return a function that calls original
using apply().


CURRYING
--------
add(1, 2, 3)

becomes:

add(1)(2)(3)


CURRY IMPLEMENTATION
--------------------
Keep collecting arguments.

When enough arguments exist:
Execute original function.


PARTIAL APPLICATION
-------------------
const double = multiply.bind(null, 2);

double(5) -> 10


COMPOSITION
-----------
Combine small functions.

Output of one becomes input of another.


COMPOSE
-------
RIGHT -> LEFT

compose(addOne, double)(5)

double first, then addOne.

Result: 11


PIPE
----
LEFT -> RIGHT

pipe(addOne, double)(5)

addOne first, then double.

Result: 12


MOST IMPORTANT INTERVIEW TOPICS
-------------------------------
1. call vs apply vs bind
2. Method borrowing
3. Lost "this" and bind()
4. Partial application
5. Basic bind polyfill
6. Constructor behavior of bind()
7. Currying
8. Implement curry()
9. Currying vs partial application
10. compose vs pipe


==================================================
 HOW TO REMEMBER EVERYTHING
==================================================

call  -> Execute now, commas.
apply -> Execute now, array.
bind  -> Execute later, fixed values.

curry -> One argument at a time.

partial -> Some arguments fixed.

compose -> Right to left.

pipe -> Left to right.

==================================================
 END OF NOTES
==================================================
*/
