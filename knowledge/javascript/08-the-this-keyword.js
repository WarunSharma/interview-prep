
/*
==================================================
 JAVASCRIPT NOTES: THIS KEYWORD
==================================================

WHAT IS "this"?
---------------
"this" refers to the object associated with
the current function call.

For regular functions:
"this" depends on HOW the function is called.

For arrow functions:
"this" comes from the surrounding lexical scope.

REMEMBER:
Regular function -> HOW it is called.
Arrow function   -> WHERE it is created.

==================================================
*/


"use strict";


// ==================================================
// 1. FOUR RULES OF "this"
// ==================================================

/*
PRIORITY ORDER:

1. new                  -> New object
2. call / apply / bind  -> Explicit object
3. object.method()      -> Object before dot
4. function()           -> undefined (strict mode)

MEMORY TRICK:

NEW -> EXPLICIT -> OBJECT -> DEFAULT

The first applicable rule wins.

Note: Arrow functions don't follow these rules.
*/


// ==================================================
// 2. DEFAULT BINDING
// ==================================================

/*
When a regular function is called alone,
"this" is undefined in strict mode.
*/

{
  function show() {
    console.log(this);
  }

  show(); // undefined
}

/*
REMEMBER:

fn() -> undefined in strict mode.

In a non-strict ordinary script,
default "this" is generally globalThis.
*/


// ==================================================
// 3. IMPLICIT BINDING
// ==================================================

/*
When a function is called using an object,
"this" refers to that object.

LOOK LEFT OF THE DOT.
*/

{
  const user = {
    name: "Alex",

    greet() {
      console.log(this.name);
    }
  };

  user.greet(); // Alex
}

/*
REMEMBER:

user.greet()

this = user

INTERVIEW RULE:
The object used to call the method decides "this".
*/


// ==================================================
// 4. EXPLICIT BINDING: call, apply, bind
// ==================================================

/*
We can manually set "this".

call()  -> Executes immediately, arguments separately.
apply() -> Executes immediately, arguments as array.
bind()  -> Returns a new function with fixed "this".
*/

{
  function greet(city) {
    console.log(this.name, city);
  }

  const user = { name: "Alex" };

  greet.call(user, "Delhi");
  // Alex Delhi

  greet.apply(user, ["Mumbai"]);
  // Alex Mumbai

  const boundGreet = greet.bind(user);

  boundGreet("Pune");
  // Alex Pune
}

/*
REMEMBER:

call  -> Execute now
apply -> Execute now with array
bind  -> Return function for later

All three can specify "this" for
regular functions.
*/


// ==================================================
// 5. NEW BINDING
// ==================================================

/*
When a function is called using "new",
this refers to the newly created object.
*/

{
  function Person(name) {
    this.name = name;
  }

  const user = new Person("Alex");

  console.log(user.name); // Alex
}

/*
REMEMBER:

new Person()

this = newly created object

Constructor calls take priority over
the receiver fixed by bind().
*/


// ==================================================
// 6. BINDING PRIORITY
// ==================================================

/*
PRIORITY:

new > explicit > implicit > default

Example:
call() overrides the object.method() receiver.
*/

{
  function show() {
    console.log(this.name);
  }

  const user1 = {
    name: "Alex",
    show
  };

  const user2 = {
    name: "John"
  };

  user1.show(); // Alex

  user1.show.call(user2); // John
}

/*
WHY?

user1.show()
-> this = user1

user1.show.call(user2)
-> this = user2

Explicit binding wins over implicit binding.
*/


// ==================================================
// 7. METHOD DETACHING (VERY IMPORTANT)
// ==================================================

/*
A function does NOT permanently belong
to the object where it was defined.

If we extract a method, it loses its
implicit "this" binding.
*/

{
  const user = {
    name: "Alex",

    greet() {
      return this.name;
    }
  };

  console.log(user.greet()); // Alex

  const fn = user.greet;

  try {
    console.log(fn());
  } catch (error) {
    console.log(error.name); // TypeError
  }

  // FIX: bind()

  const fixedFn = user.greet.bind(user);

  console.log(fixedFn()); // Alex
}

/*
REMEMBER:

user.greet() -> this = user

const fn = user.greet;
fn() -> this = undefined (strict mode)

FIX:
user.greet.bind(user)

COMMON INTERVIEW TRAP!
*/


// ==================================================
// 8. ARROW FUNCTIONS AND "this"
// ==================================================

/*
Arrow functions do NOT have their own "this".

They use "this" from the surrounding scope.

call(), apply(), and bind() cannot change
an arrow function's "this".
*/

{
  const user = {
    name: "Alex",

    regular() {
      return this.name;
    },

    arrow: () => this
  };

  console.log(user.regular()); // Alex

  console.log(user.arrow() === user); // false
}

/*
WHY?

regular():
this = user

arrow():
Does not receive "this" from user.

It captures "this" from its surrounding
lexical scope.

IMPORTANT:

Don't use arrow functions as object methods
when they need "this" to refer to the object.
*/


// ==================================================
// 9. ARROW FUNCTIONS INSIDE METHODS
// ==================================================

/*
Arrow functions are useful inside regular
methods because they preserve surrounding "this".
*/

{
  const user = {
    name: "Alex",

    greet() {
      const arrow = () => this.name;

      return arrow();
    }
  };

  console.log(user.greet()); // Alex
}

/*
HOW?

user.greet()
-> this = user

arrow()
-> captures this from greet()

Therefore:
this.name = "Alex"

REMEMBER:

Regular method + arrow callback
is a common useful pattern.
*/


// ==================================================
// 10. setTimeout AND "this"
// ==================================================

/*
Passing a method directly as a callback
loses its original object receiver.

Use an arrow wrapper or bind().
*/

{
  const user = {
    name: "Alex",

    greet() {
      console.log(this.name);
    }
  };

  // WRONG:
  // setTimeout(user.greet, 100);

  // FIX 1: Arrow wrapper

  setTimeout(() => user.greet(), 100);

  // FIX 2: bind()

  setTimeout(user.greet.bind(user), 100);
}

/*
Both fixed callbacks print:
Alex

WHY DOES THE ARROW WRAPPER WORK?

The wrapper executes:

user.greet()

The method call still has user as its receiver.

The arrow wrapper itself does not magically
bind greet() to user.
*/


// ==================================================
// 11. ARRAY CALLBACKS AND "this"
// ==================================================

/*
Regular callbacks do not automatically
inherit "this" from the surrounding method.

Arrow callbacks capture surrounding "this".
*/

{
  const list = {
    prefix: "item-",
    numbers: [1, 2, 3],

    build() {
      return this.numbers.map(
        (number) => this.prefix + number
      );
    }
  };

  console.log(list.build());

  // ["item-1", "item-2", "item-3"]
}

/*
WHY?

build() -> this = list

Arrow callback captures this from build().

Alternative:
Array.map() also accepts a thisArg
for regular callbacks.
*/


// ==================================================
// 12. bind() IS PERMANENT
// ==================================================

/*
Once a regular function is bound using bind(),
another bind() cannot replace its "this".
*/

{
  function show() {
    return this.name;
  }

  const first = show.bind({ name: "Alex" });

  const second = first.bind({ name: "John" });

  console.log(second()); // Alex
}

/*
WHY?

first already has a fixed "this".

Binding again cannot replace it.

REMEMBER:

First bind wins for the receiver.

Exception:
Calling a bound constructor with new
creates a new "this" object.
*/


// ==================================================
// 13. CLASS METHODS AND "this"
// ==================================================

/*
Class methods are NOT automatically bound.

Extracting a class method loses its receiver.

FIX:
- bind()
- Arrow class field
*/

{
  class Counter {
    count = 0;

    increment() {
      return ++this.count;
    }
  }

  const counter = new Counter();

  console.log(counter.increment()); // 1

  const fn = counter.increment;

  try {
    fn();
  } catch (error) {
    console.log(error.name); // TypeError
  }

  // FIX

  const fixedFn = counter.increment.bind(counter);

  console.log(fixedFn()); // 2
}


// Arrow class field solution

{
  class Counter {
    count = 0;

    increment = () => {
      return ++this.count;
    };
  }

  const counter = new Counter();

  const fn = counter.increment;

  console.log(fn()); // 1
  console.log(fn()); // 2
}

/*
WHY DOES THIS WORK?

The arrow class field captures the instance's
"this" when it is initialized.

Therefore, extracting it does not lose
the instance reference.
*/


// ==================================================
// 14. NESTED OBJECTS
// ==================================================

/*
For nested method calls:

"this" refers to the object immediately
before the final dot.
*/

{
  const user = {
    name: "Outer",

    profile: {
      name: "Inner",

      greet() {
        return this.name;
      }
    }
  };

  console.log(user.profile.greet()); // Inner
}

/*
WHY?

user.profile.greet()

The object immediately before greet
is user.profile.

Therefore:
this = user.profile

NOT user.
*/


// ==================================================
// 15. COMMON INTERVIEW TRAPS
// ==================================================

/*
TRAP 1:
"this" is NOT determined by where a regular
function is defined.

It depends on how the function is called.


TRAP 2:
Extracting a method loses implicit binding.

const fn = obj.method;
fn();

this = undefined in strict mode.


TRAP 3:
Arrow functions do not have their own "this".

They capture it lexically.


TRAP 4:
call(), apply(), and bind() cannot change
an arrow function's lexical "this".


TRAP 5:
setTimeout(obj.method, 100)
does not preserve obj as the receiver.

FIX:
setTimeout(() => obj.method(), 100)


TRAP 6:
Class methods are not automatically bound.


TRAP 7:
Calling bind() again cannot replace
an already-bound receiver.


TRAP 8:
new overrides a bound constructor's receiver.


TRAP 9:
For nested objects, check the object
immediately before the final dot.


TRAP 10:
Regular callbacks inside array methods
do not automatically inherit the
surrounding method's "this".
*/


// ==================================================
// 16. INTERVIEW QUESTIONS AND ANSWERS
// ==================================================

/*
Q1. What is "this" in JavaScript?

A:
For regular functions, "this" is determined
by how the function is called.

For arrows, it is captured lexically.


Q2. What are the four binding rules?

A:
1. new
2. Explicit
3. Implicit
4. Default


Q3. Difference between call, apply, bind?

A:
call:
Executes immediately with separate arguments.

apply:
Executes immediately with array arguments.

bind:
Returns a new bound function.


Q4. Why does a detached method fail?

A:
Because it loses the object receiver
that supplied its implicit "this".


Q5. How do arrow functions handle "this"?

A:
They capture "this" from the surrounding
lexical scope.


Q6. Can bind() change an arrow function's "this"?

A:
No.


Q7. Why use arrow functions inside callbacks?

A:
To preserve surrounding lexical "this".


Q8. Why do class methods lose "this"?

A:
Class methods are not automatically bound
to their instances.


Q9. How do we fix detached class methods?

A:
Use bind() or an arrow class field.


Q10. What is the priority order?

A:
new > explicit > implicit > default
*/


// ==================================================
// 17. OUTPUT-BASED PRACTICE QUESTIONS
// ==================================================

/*
QUESTION 1
----------

"use strict";

function show() {
  return this;
}

console.log(show());

ANSWER:
undefined


QUESTION 2
----------

const user = {
  name: "Alex",
  greet() {
    return this.name;
  }
};

console.log(user.greet());

ANSWER:
Alex


QUESTION 3
----------

const user = {
  name: "Alex",
  greet() {
    return this.name;
  }
};

const fn = user.greet;

fn();

ANSWER:
TypeError (strict mode)


QUESTION 4
----------

function show() {
  return this.name;
}

const a = { name: "A", show };
const b = { name: "B" };

console.log(a.show.call(b));

ANSWER:
B


QUESTION 5
----------

function show() {
  return this.name;
}

const fn = show.bind({ name: "Alex" });

console.log(fn.call({ name: "John" }));

ANSWER:
Alex


QUESTION 6
----------

const user = {
  name: "Alex",
  greet() {
    const fn = () => this.name;
    return fn();
  }
};

console.log(user.greet());

ANSWER:
Alex


QUESTION 7
----------

const obj = {
  name: "Outer",
  inner: {
    name: "Inner",
    show() {
      return this.name;
    }
  }
};

console.log(obj.inner.show());

ANSWER:
Inner


QUESTION 8
----------

function Person(name) {
  this.name = name;
}

const Bound = Person.bind({ name: "Old" });

console.log(new Bound("New").name);

ANSWER:
New


QUESTION 9
----------

class Counter {
  count = 0;

  increment = () => ++this.count;
}

const counter = new Counter();

const fn = counter.increment;

console.log(fn(), fn());

ANSWER:
1 2


QUESTION 10
-----------

const user = {
  name: "Alex",
  show() {
    return this.name;
  }
};

const fn = user.show.bind(user);

console.log(fn());

ANSWER:
Alex
*/


// ==================================================
// 18. FINAL REVISION CHEAT SHEET
// ==================================================

/*
==================================================
 THIS KEYWORD - 2 MINUTE REVISION
==================================================

CORE RULE
---------
Regular function:
"this" depends on HOW it is called.

Arrow function:
"this" comes from WHERE it was created.


FOUR BINDING RULES
------------------
new                 -> New object
call/apply/bind     -> Explicit object
obj.method()        -> obj
fn()                -> undefined (strict mode)


PRIORITY
--------
new > explicit > implicit > default


CALL vs APPLY vs BIND
---------------------
call  -> Execute now, separate args
apply -> Execute now, array args
bind  -> Return bound function


METHOD DETACHING
----------------
obj.method() -> this = obj

const fn = obj.method;
fn() -> this = undefined (strict mode)

FIX:
obj.method.bind(obj)


ARROW FUNCTIONS
---------------
No own "this".

Capture surrounding "this".

call/apply/bind cannot change it.


CALLBACKS
---------
setTimeout(obj.method, 100) -> Loses receiver

FIX:
setTimeout(() => obj.method(), 100)


CLASS METHODS
-------------
Not automatically bound.

FIX:
bind() or arrow class field.


NESTED OBJECTS
--------------
obj.inner.method()

this = obj.inner


BIND
----
Once bound, receiver cannot be replaced
using call/apply/bind.

new is the special constructor exception.


==================================================
 HOW TO SOLVE "this" OUTPUT QUESTIONS
==================================================

STEP 1:
Is it an arrow function?

YES:
Look at surrounding lexical "this".

NO:
Continue.


STEP 2:
Was it called with new?

YES:
this = new object.


STEP 3:
Was call/apply/bind used?

YES:
this = explicitly supplied receiver.


STEP 4:
Was it called as obj.method()?

YES:
this = obj.


STEP 5:
Otherwise:

this = undefined in strict mode.


==================================================
 MOST IMPORTANT THINGS TO REMEMBER
==================================================

1. Regular -> HOW called.
2. Arrow -> WHERE created.
3. Look left of the dot.
4. Detached method loses receiver.
5. bind() fixes detached methods.
6. call/apply execute; bind returns.
7. Arrow callbacks preserve lexical this.
8. Class methods are not auto-bound.
9. new has highest binding priority.
10. Strict standalone call -> undefined.

==================================================
 END OF NOTES
==================================================
*/
