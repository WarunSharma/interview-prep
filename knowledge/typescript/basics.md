# TypeScript Basics

TypeScript is JavaScript with a helpful checker. It lets you describe the kind of values your code expects, so mistakes can be found while you are writing code instead of only after the program runs.

> **Memory hook:** TypeScript is a spell-checker for your code. It reads your work *before* it runs, points out typos, and then leaves. Nothing of it ships to the runtime.

## JavaScript and TypeScript

In JavaScript, a function can receive a value of any kind:

```javascript
function double(value) {
  return value * 2;
}

double("hello"); // JavaScript allows the call; the result is NaN
```

In TypeScript, you can say that `value` should be a number:

```typescript
function double(value: number): number {
  return value * 2;
}

double(4);       // OK
double("hello"); // TypeScript reports an error
```

The type annotation helps the editor and compiler. It does not add a runtime check: after compiling, TypeScript types are removed and the program runs as JavaScript. Data coming from an API or a user still needs to be checked while the program runs.

## Setup and compilation

Install TypeScript in your project and create a compiler configuration:

```bash
npm install --save-dev typescript
npx tsc --init
```

Compile the project with:

```bash
npx tsc
```

Or only check, without writing any JavaScript files:

```bash
npx tsc --noEmit
```

The `tsconfig.json` file tells TypeScript how to check and compile your project. The `"strict": true` option turns on a useful set of stricter checks (including `strictNullChecks`, which you will meet below). It is a good starting point for most projects.

Tools like `tsx`, bundlers, and recent versions of Node.js can run `.ts` files by simply erasing the types. That is fast, but **they do not type-check**. So keep `tsc --noEmit` in your editor or CI.

## Types and inference

You can write a type after a variable name. Often TypeScript can work out the type from the starting value; this is called **type inference**.

```typescript
let finished = false; // TypeScript infers boolean
let count: number = 42;
let title = "TypeScript"; // TypeScript infers string
```

`let` and `const` infer differently, which is a classic interview question:

```typescript
let direction = "left";   // type: string (it could change later)
const heading = "left";   // type: "left" (a literal type: it can never change)
```

> **Memory hook:** `let` leaves the door open, so TypeScript picks the wide type. `const` locks it, so TypeScript picks the exact value.

Function parameters are a good place to write types because they explain what a function expects:

```typescript
function add(a: number, b: number): number {
  return a + b;
}
```

The `: number` after the parameters describes the return value. If you change `add` to return a string by mistake, TypeScript can flag it.

## Common types

```typescript
let username: string = "Ari";
let score: number = 10;
let isReady: boolean = true;

let labels: string[] = ["new", "in progress"];
let point: [number, number] = [10, 20]; // tuple: two numbers in fixed positions
let id: number | string = 42; // union: number OR string
let nickname: string | undefined;
```

A union (`|`) means a value can have one of the listed types. A tuple is like an array with a known number of items and a type for each position.

## `null`, `undefined`, and strict null checks

With `strictNullChecks` on (part of `strict`), `null` and `undefined` are their own types. A `string` can never secretly be `undefined`; you have to say so with a union.

```typescript
function greet(name: string | undefined): string {
  return `Hello, ${name?.toUpperCase() ?? "stranger"}`;
}
```

- `?.` (optional chaining) stops and gives `undefined` if the thing before it is `null` or `undefined`.
- `??` (nullish coalescing) uses the fallback **only** for `null` or `undefined`.
- `||` uses the fallback for *any falsy value*, including `0`, `""`, and `false`.

```typescript
const volume = 0;
volume || 50; // 50  (oops, 0 was a real value)
volume ?? 50; // 0   (correct)
```

Both of these are plain JavaScript. TypeScript just uses them to understand when a value is safe to use.

## `any` and `unknown`

Both types can hold a value of any kind, but they behave differently:

- `any` turns off checking for that value. It is like telling TypeScript, "Don't ask questions." Errors can slip through, and it spreads: anything touched by an `any` tends to become `any` too.
- `unknown` says, "I don't know what this is yet." You must check the value before using it.

```typescript
function printValue(value: unknown): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase()); // safe after the check
  }
}
```

If `value` came from JavaScript or an API, JavaScript would let you try to use it directly and might fail at runtime. Using `unknown` asks you to check first.

You may also see:

- `void`: a function does not return a useful value.
- `never`: a value cannot occur, for example a function that always throws an error.

> **Memory hook:** `any` = "trust me, bro." `unknown` = "prove it."

## Describing objects

An interface describes the properties an object should have. The `?` means a property is optional; `readonly` means it should not be reassigned through that type.

```typescript
interface Person {
  readonly id: number;
  name: string;
  age?: number;
}

const person: Person = { id: 1, name: "Ari" };
// person.id = 2; // TypeScript error: id is read-only
```

JavaScript does not require objects to follow this shape (and `readonly` is not enforced at runtime). TypeScript checks that the object has the required properties when you use it as a `Person`.

A type alias gives a name to a type. It can describe objects too, and can also describe choices such as:

```typescript
type Status = "pending" | "complete";
type PersonWithStatus = Person & { status: Status };
```

The `&` means the value must match both types. TypeScript usually compares objects by their properties, not by the name of the interface. This is called **structural typing**.

### The excess property check (a common surprise)

When you write an object literal directly where a type is expected, TypeScript also complains about *extra* properties. This catches typos.

```typescript
const a: Person = { id: 1, name: "Ari", nickname: "A" }; // Error: 'nickname' is not in Person

const extra = { id: 1, name: "Ari", nickname: "A" };
const b: Person = extra; // OK: not a fresh literal, so extras are allowed
```

> **Memory hook:** Fresh object literal = strict typo police. Object stored in a variable = only the required properties matter.

## Unions and checks

When a value could be more than one type, check which type it is before using it. This is called **narrowing**.

```typescript
function formatId(id: number | string): string {
  if (typeof id === "number") {
    return id.toFixed(0);
  }
  return id.toUpperCase();
}
```

JavaScript also runs the `typeof` check. TypeScript uses the result to understand which operations are safe in each branch.

Checks TypeScript understands for narrowing:

| Check | Example | Good for |
|---|---|---|
| `typeof` | `typeof x === "string"` | primitives |
| `instanceof` | `x instanceof Date` | class instances |
| `in` | `"swim" in animal` | telling object shapes apart |
| Equality | `x === null`, `status === "ok"` | literals, null checks |
| Truthiness | `if (name) { ... }` | removing `null` / `undefined` (careful with `0` and `""`) |

## Functions

You can describe a function's shape with a type alias. `?` means the argument is optional.

```typescript
type Formatter = (value: string, uppercase?: boolean) => string;

const format: Formatter = (value, uppercase = false) => {
  return uppercase ? value.toUpperCase() : value;
};
```

The function works just like a JavaScript function at runtime; the type lets TypeScript check that callers pass the right arguments.

## Classes and modules

TypeScript uses JavaScript classes and adds type checking. This example uses a constructor shortcut: `public readonly name` both declares the property and assigns the constructor argument to it.

```typescript
class Animal {
  constructor(public readonly name: string) {}

  speak(): string {
    return `${this.name} makes a sound`;
  }
}

const dog = new Animal("Dog");
```

TypeScript adds `public`, `private`, and `protected`. These are compile-time only. If you need privacy that JavaScript itself enforces at runtime, use the `#` syntax:

```typescript
class Counter {
  private hidden = 1;  // TypeScript-only privacy: still visible at runtime
  #secret = 2;         // real JavaScript privacy: truly hidden at runtime
}
```

Use `import` and `export` to share code between files, just as in modern JavaScript:

```typescript
// math.ts
export function add(a: number, b: number): number {
  return a + b;
}

// main.ts
import { add } from "./math";

console.log(add(5, 10));
```

Interfaces and type aliases help the checker but do not exist at runtime. Classes and functions do exist at runtime.

## Quick review

1. What does TypeScript check that plain JavaScript does not?
2. What is the difference between `any` and `unknown`?
3. What does `string | number` mean?
4. Do interface types remain in the compiled JavaScript?
5. Why is `const x = "a"` typed as `"a"` but `let x = "a"` typed as `string`?
6. When would `??` and `||` give different results?
7. Why does `const p: Person = { ...extra props }` fail, but assigning a variable with the same extra props works?

<details>
<summary>Answers</summary>

1. Whether values are used in ways that match their declared or inferred types, all before the program runs.
2. `any` switches checking off. `unknown` accepts anything but forces you to narrow before use.
3. The value is either a string or a number.
4. No. Types are erased. Classes and functions stay because they are real JavaScript.
5. `const` can never be reassigned, so the exact literal is safe. `let` can change, so TypeScript widens to `string`.
6. For falsy-but-valid values such as `0`, `""`, or `false`. `||` replaces them; `??` keeps them.
7. Fresh object literals get the excess property check (typo protection). A variable is only checked for the required properties.

</details>

## Cheat sheet

| Idea | One-liner |
|---|---|
| Types | Compile-time notes; erased at runtime |
| Inference | TypeScript guesses so you don't have to write everything |
| `any` / `unknown` | Trust me / prove it |
| Union `\|` | This OR that |
| Intersection `&` | This AND that |
| Narrowing | Check first, then use |
| Structural typing | Same shape = compatible |
| `strictNullChecks` | `null` and `undefined` must be invited explicitly |

Move on to `intermediate.md` for reusable types, generics, and everyday patterns.