
/*
============================================================
 TOPIC: OBJECTS & PROPERTY DESCRIPTORS
============================================================

CONTENTS
--------
01. Creating Objects
02. Property Access: Dot vs Bracket
03. Property Descriptors
04. Object.defineProperty()
05. Read-Only and Non-Enumerable Properties
06. Strict Mode Behavior
07. Getters and Setters
08. freeze() vs seal() vs preventExtensions()
09. Shallow Freeze
10. Deep Freeze
11. Enumerating Object Properties
12. Object.hasOwn() vs hasOwnProperty()
13. Shallow Copy: Spread and Object.assign()
14. Deep Copy: structuredClone()
15. Optional Chaining (?.)
16. Nullish Coalescing (??)
17. Property Key Ordering
18. Common Interview Traps
19. Interview Questions and Answers
20. Practice Questions

NOTE:
All examples use separate blocks to avoid variable
redeclaration errors.

============================================================
*/


// ==========================================================
// 01. CREATING OBJECTS
// ==========================================================

/*
JavaScript objects store key-value pairs.

There are four common ways to create objects:

1. Object literal
2. new Object()
3. Object.create()
4. Constructor function

Interview focus:
Understand their differences, especially prototypes.
*/

{
  // 1. Object literal (recommended for normal use)

  const user = {
    name: "Alex",
    age: 25
  };

  console.log(user.name); // Alex


  // 2. Object constructor

  const employee = new Object();

  employee.name = "John";
  employee.age = 30;

  console.log(employee.name); // John


  // 3. Object.create()

  const parent = {
    greet() {
      return "Hello";
    }
  };

  const child = Object.create(parent);

  console.log(child.greet()); // Hello

  console.log(
    Object.getPrototypeOf(child) === parent
  ); // true


  /*
  WHY DOES child.greet() WORK?

  child does not own the greet property.

  JavaScript searches:

  child
    |
    v
  parent (prototype)
    |
    v
  Object.prototype
    |
    v
  null

  This is called the prototype chain.
  */


  // Object.create(null)

  const dictionary = Object.create(null);

  dictionary.name = "Alex";

  console.log(dictionary.name); // Alex

  console.log(
    Object.getPrototypeOf(dictionary)
  ); // null

  /*
  Object.create(null):

  - Has no prototype.
  - Does not inherit toString().
  - Does not inherit hasOwnProperty().
  - Useful as a dictionary for arbitrary keys.

  For many dictionary use cases, Map is also useful.
  */


  // 4. Constructor function

  function Person(name, age) {
    this.name = name;
    this.age = age;
  }

  const person = new Person("Alex", 25);

  console.log(person.name); // Alex
  console.log(person instanceof Person); // true


  /*
  WHAT HAPPENS WHEN WE USE new?

  1. A new object is created.
  2. Its prototype is linked to Person.prototype.
  3. this refers to the new object.
  4. The constructor executes.
  5. The new object is returned unless the
     constructor explicitly returns another object.

  INTERVIEW QUESTION:

  Q: Why use Object.create()?

  A: To create an object with an explicitly
     specified prototype.
  */
}


// ==========================================================
// 02. PROPERTY ACCESS: DOT VS BRACKET
// ==========================================================

{
  const user = {
    name: "Alex",
    "first-name": "Alex",
    age: 25
  };

  // Dot notation
  console.log(user.name); // Alex

  // Bracket notation
  console.log(user["first-name"]); // Alex

  // Dynamic property access
  const key = "age";

  console.log(user[key]); // 25

  /*
  IMPORTANT DIFFERENCE:

  user.key
  Looks for a property literally named "key".

  user[key]
  Uses the VALUE stored in the variable key.
  */


  // Computed property names

  const dynamicKey = "salary";

  const employee = {
    [dynamicKey]: 50000
  };

  console.log(employee.salary); // 50000


  // Numeric property keys

  const obj = {
    1: "one"
  };

  console.log(obj[1]);   // one
  console.log(obj["1"]); // one

  /*
  WHY?

  JavaScript object property keys are strings
  or Symbols.

  Other property-key values are converted to
  strings unless they are Symbols.
  */

  const symbolKey = Symbol("id");

  const record = {
    [symbolKey]: 101
  };

  console.log(record[symbolKey]); // 101
}


// ==========================================================
// 03. PROPERTY DESCRIPTORS
// ==========================================================

/*
Every ordinary object property has a descriptor.

DATA PROPERTY ATTRIBUTES:

1. value
   The actual stored value.

2. writable
   Can the value be reassigned?

3. enumerable
   Does it appear in normal enumeration?

4. configurable
   Can it be deleted or reconfigured?

IMPORTANT DEFAULTS:

Normal property creation through assignment:

writable     = true
enumerable   = true
configurable = true

Object.defineProperty() for a NEW property:

writable     = false
enumerable   = false
configurable = false

Omitted attributes default to false when
defining a new data property.
*/

{
  const obj = {};

  // Normal assignment
  obj.a = 10;

  // Object.defineProperty()
  Object.defineProperty(obj, "b", {
    value: 20
  });

  console.log(
    Object.getOwnPropertyDescriptor(obj, "a")
  );

  /*
  {
    value: 10,
    writable: true,
    enumerable: true,
    configurable: true
  }
  */

  console.log(
    Object.getOwnPropertyDescriptor(obj, "b")
  );

  /*
  {
    value: 20,
    writable: false,
    enumerable: false,
    configurable: false
  }
  */

  /*
  INTERVIEW TRAP:

  Object.defineProperty() does not use the
  same defaults as ordinary assignment.
  */
}


// ==========================================================
// 04. OBJECT.DEFINEPROPERTY()
// ==========================================================

/*
Syntax:

Object.defineProperty(object, propertyName, descriptor)

Useful when we need control over:

- Reassignment
- Enumeration
- Deletion
- Property configuration
*/

{
  const user = {};

  Object.defineProperty(user, "id", {
    value: 101,
    writable: false,
    enumerable: false,
    configurable: false
  });

  console.log(user.id); // 101

  console.log(Object.keys(user)); // []

  console.log(JSON.stringify(user)); // {}

  /*
  EXPLANATION:

  writable: false
  Cannot reassign id.

  enumerable: false
  Hidden from Object.keys() and normal
  JSON.stringify() serialization.

  configurable: false
  Cannot delete or freely reconfigure id.

  IMPORTANT:

  Non-enumerable does NOT mean private.

  user.id is still accessible.
  */
}


// ==========================================================
// 05. READ-ONLY AND NON-ENUMERABLE PROPERTIES
// ==========================================================

{
  const account = {
    name: "Alex"
  };

  Object.defineProperty(account, "accountId", {
    value: 5001,
    writable: false,
    enumerable: false,
    configurable: false
  });

  console.log(account.accountId); // 5001

  console.log(Object.keys(account));
  // ["name"]

  console.log(JSON.stringify(account));
  // {"name":"Alex"}

  console.log(
    Object.getOwnPropertyNames(account)
  );
  // ["name", "accountId"]

  /*
  KEY TAKEAWAY:

  Object.keys()
  Only own enumerable string properties.

  Object.getOwnPropertyNames()
  All own string properties, including hidden ones.

  Interviewers may ask:

  "How do you hide a property from Object.keys()?"

  Answer:
  Use Object.defineProperty() with
  enumerable: false.
  */
}


// ==========================================================
// 06. STRICT MODE BEHAVIOR
// ==========================================================

/*
When modifying a non-writable property:

NON-STRICT MODE:
Assignment silently fails.

STRICT MODE:
TypeError is thrown.

JavaScript ES modules are always strict.
*/

{
  function strictModeExample() {
    "use strict";

    const user = {};

    Object.defineProperty(user, "id", {
      value: 101,
      writable: false
    });

    try {
      user.id = 999;
    } catch (error) {
      console.log(error.name);
      // TypeError
    }

    console.log(user.id); // 101
  }

  strictModeExample();
}


// ==========================================================
// 07. GETTERS AND SETTERS
// ==========================================================

/*
GETTER:
Runs when a property is read.

SETTER:
Runs when a property is assigned.

They look like ordinary properties to callers,
but execute functions internally.

Common uses:

- Computed values
- Validation
- Controlled property access
*/

{
  const temperature = {
    _celsius: 0,

    get celsius() {
      return this._celsius;
    },

    set celsius(value) {
      this._celsius = value;
    },

    get fahrenheit() {
      return this._celsius * 9 / 5 + 32;
    },

    set fahrenheit(value) {
      this._celsius = (value - 32) * 5 / 9;
    }
  };

  temperature.celsius = 25;

  console.log(temperature.fahrenheit);
  // 77

  temperature.fahrenheit = 212;

  console.log(temperature.celsius);
  // 100

  /*
  EXPLANATION:

  fahrenheit is computed using _celsius.

  It does not store a separate Fahrenheit value.

  Every time we read temperature.fahrenheit,
  the getter executes.
  */


  // Validation using a setter

  const user = {
    _age: 18,

    get age() {
      return this._age;
    },

    set age(value) {
      if (value < 0) {
        throw new Error("Age cannot be negative");
      }

      this._age = value;
    }
  };

  user.age = 25;

  console.log(user.age); // 25


  /*
  DATA PROPERTY vs ACCESSOR PROPERTY

  Data descriptor:
  {
    value,
    writable,
    enumerable,
    configurable
  }

  Accessor descriptor:
  {
    get,
    set,
    enumerable,
    configurable
  }

  A property cannot have both value/writable
  and get/set in the same descriptor.
  */


  // Getter without setter

  const product = {
    price: 100,

    get discountedPrice() {
      return this.price * 0.9;
    }
  };

  console.log(product.discountedPrice);
  // 90

  /*
  Assigning to discountedPrice:

  Non-strict mode:
  Silently ignored.

  Strict mode:
  TypeError.

  A getter-only property has no setter.
  */
}


// ==========================================================
// 08. FREEZE vs SEAL vs PREVENTEXTENSIONS
// ==========================================================

/*
Three methods restrict object modifications.

COMPARISON:

Method                  Add  Delete  Update  Reconfigure
--------------------------------------------------------
preventExtensions()      NO    YES    YES       YES
seal()                   NO    NO     YES       NO
freeze()                 NO    NO     NO        NO

Assumes existing properties are initially
writable and configurable.

All three are shallow operations.

Note:
Accessor setters may still execute and modify
other state, even on a frozen object.
*/


// ----------------------------------------------------------
// Object.preventExtensions()
// ----------------------------------------------------------

{
  const obj = {
    a: 10
  };

  Object.preventExtensions(obj);

  obj.a = 20; // Allowed

  // Adding obj.b is blocked.

  console.log(obj.a); // 20

  console.log(Object.isExtensible(obj));
  // false

  /*
  preventExtensions():

  - Cannot add new properties.
  - Can modify existing writable properties.
  - Can delete existing configurable properties.
  - Can reconfigure properties where permitted.
  */
}


// ----------------------------------------------------------
// Object.seal()
// ----------------------------------------------------------

{
  const obj = {
    a: 10
  };

  Object.seal(obj);

  obj.a = 20; // Allowed

  console.log(obj.a); // 20

  console.log(Object.isSealed(obj));
  // true

  /*
  seal():

  - Cannot add properties.
  - Cannot delete properties.
  - Cannot reconfigure properties.
  - Can update existing writable properties.
  */
}


// ----------------------------------------------------------
// Object.freeze()
// ----------------------------------------------------------

{
  const obj = {
    a: 10
  };

  Object.freeze(obj);

  console.log(obj.a); // 10

  console.log(Object.isFrozen(obj));
  // true

  /*
  freeze():

  - Cannot add properties.
  - Cannot delete properties.
  - Cannot reconfigure properties.
  - Cannot reassign existing data properties.

  In non-strict mode, prohibited assignments
  silently fail.

  In strict mode, they throw TypeError.
  */
}


/*
MEMORY TRICK:

preventExtensions = NO ADD

seal = NO ADD + NO DELETE

freeze = NO ADD + NO DELETE + NO REASSIGN

All three restrict the object itself,
not recursively referenced objects.
*/


// ==========================================================
// 09. OBJECT.FREEZE IS SHALLOW
// ==========================================================

{
  const config = Object.freeze({
    mode: "production",

    database: {
      host: "localhost"
    }
  });

  // config.mode = "development";
  // Blocked.

  config.database.host = "remote-server";

  console.log(config.mode);
  // production

  console.log(config.database.host);
  // remote-server

  /*
  WHY DOES THIS HAPPEN?

  Object.freeze() locks the top-level
  properties of config.

  The database property holds a reference
  to another object.

  That nested object is not automatically frozen.

  Therefore:

  config.database = anotherObject
  -> Blocked.

  config.database.host = "remote-server"
  -> Allowed.

  THIS IS A VERY COMMON INTERVIEW QUESTION.
  */
}


// ==========================================================
// 10. DEEP FREEZE
// ==========================================================

/*
To freeze nested objects, recursively freeze them.

The implementation below works for ordinary,
acyclic nested objects.

Production implementations need additional
handling for cycles and special object types.
*/

{
  function deepFreeze(obj) {
    for (const key of Object.keys(obj)) {
      const value = obj[key];

      if (
        value !== null &&
        typeof value === "object"
      ) {
        deepFreeze(value);
      }
    }

    return Object.freeze(obj);
  }

  const config = deepFreeze({
    database: {
      credentials: {
        username: "admin"
      }
    }
  });

  console.log(
    Object.isFrozen(config)
  ); // true

  console.log(
    Object.isFrozen(config.database)
  ); // true

  console.log(
    Object.isFrozen(config.database.credentials)
  ); // true

  /*
  IMPORTANT:

  Object.freeze() = Shallow freeze.

  Recursive deepFreeze() = Freeze nested objects.

  structuredClone() = Deep copy, NOT freeze.

  These solve different problems.
  */
}


// ==========================================================
// 11. ENUMERATING OBJECT PROPERTIES
// ==========================================================

/*
Different methods enumerate different properties.

for...in:
- Own enumerable string keys.
- Inherited enumerable string keys.

Object.keys():
- Own enumerable string keys.

Object.values():
- Own enumerable string property values.

Object.entries():
- Own enumerable string key-value pairs.

Object.getOwnPropertyNames():
- All own string keys.
- Includes non-enumerable keys.

Reflect.ownKeys():
- All own string and Symbol keys.
*/

{
  const base = {
    inherited: 100
  };

  const obj = Object.create(base);

  obj.own = 200;

  Object.defineProperty(obj, "hidden", {
    value: 300,
    enumerable: false
  });


  // for...in

  const keys = [];

  for (const key in obj) {
    keys.push(key);
  }

  console.log(keys);
  // ["own", "inherited"]


  // Object.keys()

  console.log(Object.keys(obj));
  // ["own"]


  // Object.values()

  console.log(Object.values(obj));
  // [200]


  // Object.entries()

  console.log(Object.entries(obj));
  // [["own", 200]]


  // Object.getOwnPropertyNames()

  console.log(Object.getOwnPropertyNames(obj));
  // ["own", "hidden"]


  // Reflect.ownKeys()

  console.log(Reflect.ownKeys(obj));
  // ["own", "hidden"]


  /*
  INTERVIEW TRAP:

  for...in includes inherited enumerable keys.

  Object.keys() does not.

  Both skip non-enumerable properties.
  */


  // Filtering inherited properties

  for (const key in obj) {
    if (Object.hasOwn(obj, key)) {
      console.log(key);
    }
  }

  // own
}


// ==========================================================
// 12. Object.hasOwn vs hasOwnProperty
// ==========================================================

/*
Both methods check whether a property belongs
directly to an object rather than its prototype.

Object.hasOwn() is the modern, safer choice.
*/

{
  const parent = {
    inherited: 10
  };

  const child = Object.create(parent);

  child.own = 20;

  console.log(
    Object.hasOwn(child, "own")
  ); // true

  console.log(
    Object.hasOwn(child, "inherited")
  ); // false

  console.log(
    "inherited" in child
  ); // true

  /*
  IMPORTANT DIFFERENCE:

  Object.hasOwn(obj, key)
  Checks only own properties.

  key in obj
  Checks own AND inherited properties.
  */


  // TRAP 1: Object.create(null)

  const dictionary = Object.create(null);

  dictionary.name = "Alex";

  console.log(
    Object.hasOwn(dictionary, "name")
  ); // true

  /*
  dictionary.hasOwnProperty("name")
  would throw TypeError.

  WHY?

  Object.create(null) has no inherited
  hasOwnProperty method.
  */


  // TRAP 2: Method shadowing

  const obj = {
    hasOwnProperty: "overridden",
    name: "Alex"
  };

  /*
  obj.hasOwnProperty("name")
  would throw TypeError.

  WHY?

  The object's own hasOwnProperty property
  is a string, not a function.
  */

  console.log(
    Object.hasOwn(obj, "name")
  ); // true


  // Older safe alternative

  console.log(
    Object.prototype.hasOwnProperty.call(
      obj,
      "name"
    )
  ); // true

  /*
  INTERVIEW ANSWER:

  Prefer Object.hasOwn() because it works
  with null-prototype objects and avoids
  hasOwnProperty shadowing.
  */
}


// ==========================================================
// 13. SHALLOW COPY
// ==========================================================

/*
A shallow copy creates a new top-level object.

Primitive values are copied.

Nested objects remain shared references.

Common methods:

1. Spread syntax: { ...obj }
2. Object.assign()
*/

{
  const original = {
    name: "Alex",

    address: {
      city: "Bangalore"
    }
  };


  // Spread operator

  const copy = {
    ...original
  };

  copy.name = "John";

  copy.address.city = "Mumbai";

  console.log(original.name);
  // Alex

  console.log(original.address.city);
  // Mumbai

  /*
  WHY?

  copy.name is an independent primitive value.

  copy.address and original.address refer
  to the SAME nested object.
  */

  console.log(
    copy === original
  ); // false

  console.log(
    copy.address === original.address
  ); // true


  // Object.assign()

  const merged = Object.assign(
    {},
    original,
    { age: 25 }
  );

  console.log(merged.age);
  // 25

  console.log(
    merged.address === original.address
  ); // true

  /*
  Object.assign(target, ...sources)

  Copies enumerable own properties from
  source objects to the target.

  It is shallow.

  Object.assign() mutates its target.

  Spread creates a new object in this example.
  */
}


// ==========================================================
// 14. DEEP COPY: structuredClone()
// ==========================================================

/*
A deep copy creates independent nested objects.

Modern JavaScript provides structuredClone().

Supports many built-in types, including:

- Plain objects
- Arrays
- Map
- Set
- Date
- Circular references

Limitations:

- Cannot clone functions.
- Does not preserve custom class prototypes
  as class instances.
- Does not preserve ordinary property descriptors.
*/

{
  const original = {
    name: "Alex",

    address: {
      city: "Bangalore"
    }
  };

  const copy = structuredClone(original);

  copy.address.city = "Mumbai";

  console.log(original.address.city);
  // Bangalore

  console.log(copy.address.city);
  // Mumbai

  console.log(
    original.address === copy.address
  ); // false


  // Date cloning

  const data = {
    createdAt: new Date("2026-01-01")
  };

  const clonedData = structuredClone(data);

  console.log(
    clonedData.createdAt instanceof Date
  ); // true


  // Circular references

  const circular = {
    name: "Alex"
  };

  circular.self = circular;

  const clonedCircular = structuredClone(circular);

  console.log(
    clonedCircular.self === clonedCircular
  ); // true
}


/*
OLD DEEP COPY APPROACH:

JSON.parse(JSON.stringify(obj))

LIMITATIONS:

- Drops undefined object properties.
- Drops functions in objects.
- Drops Symbol-keyed properties.
- Converts Date to string.
- Cannot handle circular references.
- Does not preserve Map/Set structure.

Prefer structuredClone() for supported values.
*/


// ==========================================================
// 15. OPTIONAL CHAINING (?.)
// ==========================================================

/*
Optional chaining safely accesses a property
when the value before ?. may be null or undefined.

Without optional chaining:

user.account.email

If account is undefined, this throws TypeError.

With optional chaining:

user.account?.email

Returns undefined instead of throwing.
*/

{
  const user = {
    profile: {
      name: "Alex"
    },

    settings: null
  };

  console.log(user.profile?.name);
  // Alex

  console.log(user.account?.email);
  // undefined

  console.log(user.settings?.theme);
  // undefined


  // Optional function call

  console.log(user.getName?.());
  // undefined


  // Optional bracket notation

  const key = "name";

  console.log(user.profile?.[key]);
  // Alex


  /*
  INTERVIEW TRAP:

  ?. protects only the access where it is used.

  Example:

  user.profile?.address.city

  If profile exists but address is undefined,
  accessing city throws.

  Safer:

  user.profile?.address?.city
  */


  const data = {
    profile: {}
  };

  console.log(
    data.profile?.address?.city
  ); // undefined

  /*
  Optional chaining does NOT catch every error.

  If a method exists but is not callable,
  method?.() can still throw TypeError.
  */
}


// ==========================================================
// 16. NULLISH COALESCING (??)
// ==========================================================

/*
?? provides a fallback ONLY when the left
operand is:

- null
- undefined

|| provides a fallback when the left operand
is ANY falsy value.

Falsy values include:

false
0
-0
0n
""
null
undefined
NaN
*/


{
  const count = 0;

  console.log(count || 10);
  // 10

  console.log(count ?? 10);
  // 0


  const name = "";

  console.log(name || "Guest");
  // Guest

  console.log(name ?? "Guest");
  // ""


  const enabled = false;

  console.log(enabled || true);
  // true

  console.log(enabled ?? true);
  // false


  const missing = null;

  console.log(missing ?? "default");
  // default


  /*
  WHEN TO USE ??

  Use ?? when values such as:

  0
  false
  ""

  are valid and should not trigger a fallback.

  Common examples:

  - Pagination count
  - Boolean configuration
  - Form fields
  - Numeric settings
  */


  // Optional chaining + nullish coalescing

  const user = {
    profile: {
      name: "Alex"
    }
  };

  const email =
    user.account?.email ?? "No email";

  console.log(email);
  // No email
}


// ==========================================================
// 17. PROPERTY KEY ORDERING
// ==========================================================

/*
Object property enumeration has ordering rules.

For ordinary objects:

1. Integer-index-like string keys are listed
   first in ascending numeric order.

2. Other string keys follow insertion order.

3. Symbol keys follow insertion order when
   using methods that include Symbols.

Object.keys() excludes Symbols.
*/

{
  const obj = {
    b: 1,
    2: 2,
    a: 3,
    1: 4
  };

  console.log(Object.keys(obj));

  // ["1", "2", "b", "a"]

  /*
  WHY?

  "1" and "2" are array-index property keys.

  They appear first in numeric order.

  "b" and "a" follow insertion order.
  */
}


// ==========================================================
// 18. COMMON INTERVIEW TRAPS
// ==========================================================

/*
TRAP 1:
Object.freeze() is shallow.

Nested objects can still be modified.


TRAP 2:
Object.defineProperty() defaults omitted flags
to false for newly created properties.


TRAP 3:
for...in includes inherited enumerable keys.

Object.keys() includes only own enumerable
string keys.


TRAP 4:
Spread and Object.assign() create shallow copies.

Nested references are shared.


TRAP 5:
Object.create(null) has no inherited
hasOwnProperty() method.


TRAP 6:
A property named hasOwnProperty can shadow
the inherited method.

Use Object.hasOwn().


TRAP 7:
Non-writable property assignments behave
differently in strict and non-strict mode.


TRAP 8:
Integer-like keys may appear before
other string keys during enumeration.


TRAP 9:
Optional chaining does not catch all errors.

Use ?. at every potentially missing link.


TRAP 10:
?? and || are not equivalent.

?? checks null/undefined.

|| checks all falsy values.


TRAP 11:
structuredClone() does not clone functions.

It also does not preserve custom class
prototypes as class instances.


TRAP 12:
Non-enumerable does not mean private.

Properties can still be accessed directly.
*/


// ==========================================================
// 19. COMMON INTERVIEW QUESTIONS AND ANSWERS
// ==========================================================

/*
Q1. What is a property descriptor?

A:
A property descriptor describes how a property
behaves.

Data descriptors contain:

value
writable
enumerable
configurable


Q2. Difference between Object.freeze() and seal()?

A:
seal() prevents adding, deleting, and
reconfiguring properties.

Existing writable properties can still change.

freeze() additionally makes existing data
properties non-writable.


Q3. Difference between seal() and
preventExtensions()?

A:
preventExtensions() only blocks new properties.

seal() also prevents deletion and
reconfiguration of existing properties.


Q4. Is Object.freeze() deep?

A:
No. It freezes only the object's own
properties.

Nested objects remain mutable unless
separately frozen.


Q5. Difference between Object.keys()
and for...in?

A:
Object.keys() returns own enumerable string keys.

for...in also includes inherited enumerable
string keys.


Q6. Difference between Object.hasOwn()
and hasOwnProperty()?

A:
Both test own properties.

Object.hasOwn() works even when an object has
no prototype or shadows hasOwnProperty.


Q7. Difference between spread and structuredClone?

A:
Spread performs a shallow copy.

structuredClone() deeply clones supported
data structures.


Q8. What happens when assigning to a frozen
data property?

A:
In non-strict mode, assignment silently fails.

In strict mode, TypeError is thrown.


Q9. What is an accessor property?

A:
A property controlled by getter/setter functions.

It uses get/set instead of value/writable.


Q10. Difference between ?? and ||?

A:
?? falls back only for null and undefined.

|| falls back for any falsy value.


Q11. Why use optional chaining?

A:
To safely access properties when an intermediate
value may be null or undefined.


Q12. Why do numeric keys appear first?

A:
Array-index property keys are enumerated
in ascending numeric order before other
string keys.
*/


// ==========================================================
// 20. PRACTICE QUESTIONS
// ==========================================================

/*
Try predicting the output before running.

------------------------------------------------------------
QUESTION 1: Shallow Freeze
------------------------------------------------------------

const config = Object.freeze({
  mode: "prod",
  nested: {
    debug: false
  }
});

config.mode = "dev";
config.nested.debug = true;

console.log(config.mode, config.nested.debug);

OPTIONS:

A. dev true
B. dev false
C. prod true
D. prod false

ANSWER: C

EXPLANATION:

mode is frozen.

nested is a separate object and remains mutable.

Assumes non-strict mode.


------------------------------------------------------------
QUESTION 2: for...in
------------------------------------------------------------

const base = {
  inherited: 1
};

const obj = Object.create(base);

obj.own = 2;

Object.defineProperty(obj, "hidden", {
  value: 3,
  enumerable: false
});

const keys = [];

for (const key in obj) {
  keys.push(key);
}

console.log(keys);

ANSWER:

["own", "inherited"]

EXPLANATION:

for...in includes inherited enumerable keys.

It excludes non-enumerable properties.


------------------------------------------------------------
QUESTION 3: Descriptor Defaults
------------------------------------------------------------

const obj = {};

Object.defineProperty(obj, "x", {
  value: 10
});

console.log(Object.keys(obj));

ANSWER:

[]

EXPLANATION:

enumerable defaults to false.


------------------------------------------------------------
QUESTION 4: Shallow Copy
------------------------------------------------------------

const original = {
  a: 1,
  nested: {
    b: 2
  }
};

const copy = { ...original };

copy.a = 100;
copy.nested.b = 200;

console.log(original.a, original.nested.b);

ANSWER:

1 200

EXPLANATION:

Top-level values are independent.

Nested objects share references.


------------------------------------------------------------
QUESTION 5: Nullish Coalescing
------------------------------------------------------------

console.log(0 || 10);
console.log(0 ?? 10);

console.log(false || true);
console.log(false ?? true);

ANSWER:

10
0
true
false


------------------------------------------------------------
QUESTION 6: Object.hasOwn()
------------------------------------------------------------

const parent = {
  x: 10
};

const child = Object.create(parent);

child.y = 20;

console.log(Object.hasOwn(child, "x"));
console.log(Object.hasOwn(child, "y"));
console.log("x" in child);

ANSWER:

false
true
true


------------------------------------------------------------
QUESTION 7: Property Ordering
------------------------------------------------------------

const obj = {
  b: 1,
  2: 2,
  a: 3,
  1: 4
};

console.log(Object.keys(obj));

ANSWER:

["1", "2", "b", "a"]


------------------------------------------------------------
QUESTION 8: Optional Chaining
------------------------------------------------------------

const user = {
  profile: {}
};

console.log(user.profile?.address?.city);

ANSWER:

undefined


------------------------------------------------------------
QUESTION 9: Getters
------------------------------------------------------------

const obj = {
  x: 10,

  get double() {
    return this.x * 2;
  }
};

console.log(obj.double);

obj.x = 20;

console.log(obj.double);

ANSWER:

20
40

EXPLANATION:

The getter calculates the value on every access.


------------------------------------------------------------
QUESTION 10: Object.seal()
------------------------------------------------------------

const obj = Object.seal({
  a: 10
});

obj.a = 20;

console.log(obj.a);

ANSWER:

20

EXPLANATION:

seal() allows reassignment of existing
writable properties.

============================================================
 FINAL REVISION CHEAT SHEET
============================================================

OBJECT CREATION
---------------
{}                  -> Object literal
new Object()        -> Constructor form
Object.create(p)    -> Explicit prototype
new Person()        -> Constructor function


PROPERTY DESCRIPTORS
--------------------
value        -> Stored value
writable     -> Can reassign?
enumerable   -> Appears in enumeration?
configurable -> Can delete/reconfigure?


IMMUTABILITY
------------
preventExtensions -> No new properties
seal              -> No add/delete/reconfigure
freeze            -> No add/delete/reassign


ENUMERATION
-----------
for...in          -> Own + inherited enumerable
Object.keys()     -> Own enumerable string keys
Object.values()   -> Own enumerable values
Object.entries()  -> Own enumerable entries
getOwnPropertyNames() -> All own string keys
Reflect.ownKeys() -> All own keys, including Symbols


OWN PROPERTY CHECK
------------------
Object.hasOwn(obj, key) -> Recommended
obj.hasOwnProperty()    -> Can be shadowed
key in obj              -> Own + inherited


COPYING
-------
{ ...obj }       -> Shallow
Object.assign()  -> Shallow
structuredClone  -> Deep copy of supported values


MODERN OPERATORS
----------------
?. -> Safe access for null/undefined
?? -> Fallback only for null/undefined
|| -> Fallback for all falsy values


MOST IMPORTANT INTERVIEW TOPICS
-------------------------------
1. freeze vs seal vs preventExtensions
2. Shallow copy vs deep copy
3. Property descriptor defaults
4. for...in vs Object.keys()
5. Object.hasOwn vs hasOwnProperty
6. Getters and setters
7. Optional chaining and nullish coalescing
8. Object.create() and prototype inheritance
9. Strict mode modification errors
10. Object property ordering

============================================================
 END OF NOTES
============================================================
*/
