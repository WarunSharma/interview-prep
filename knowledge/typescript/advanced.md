# Advanced TypeScript
 
This guide introduces some features you may see in libraries and larger projects. They help TypeScript work out types while you write code. They do not usually add behavior to the JavaScript program. If a simpler type is easier to read, use the simpler one.
 
> **Note:** Each code snippet stands on its own. Features tied to a TypeScript version are tagged, so you can say "since 4.9" or "since 5.0" in an interview.
 
## Conditional types: choose a type with a condition
 
A conditional type works a little like an `if` statement, but it runs while TypeScript is figuring out types:
 
```typescript
type ItemOf<T> = T extends readonly (infer Item)[] ? Item : T;
 
type Name = ItemOf<string[]>; // string
type Count = ItemOf<number>;  // number
```
 
Read `T extends ... ? ... : ...` as: "If `T` matches this shape, use the first type; otherwise use the other type." Here, `infer Item` asks TypeScript to find the array's item type.
 
This is different from JavaScript's `if`: there is no condition being tested while the program runs. This code only creates type information.
 
> **Memory hook:** `extends` in a conditional type means "fits into", not "inherits from". `infer` means "figure this part out and give it a name."
 
## Conditional types and unions
 
When a conditional type checks a *bare* type parameter (just `T`, not wrapped in anything), TypeScript applies it to each choice in a union separately. This is called a **distributive** conditional type:
 
```typescript
type ToArray<T> = T extends unknown ? T[] : never;
 
type SeparateArrays = ToArray<string | number>;
// string[] | number[]
```
 
If you want one array that can contain either kind of value, wrap the type being checked in a tuple:
 
```typescript
type OneArray<T> = [T] extends [unknown] ? T[] : never;
 
type MixedArray = OneArray<string | number>;
// (string | number)[]
```
 
The first type means "an array of strings OR an array of numbers." The second means "one array that can hold strings and numbers."
 
Distribution has a famous corner case: `never` is an *empty* union, so there is nothing to loop over.
 
```typescript
type A = ToArray<never>;  // never   (distributed over nothing)
type B = OneArray<never>; // never[] (wrapped, so no distribution)
```
 
> **Memory hook:** Bare `T` = a loop over the union. `[T]` = the loop is switched off.
 
This is also how `Exclude` works. It is just a distributive conditional type:
 
```typescript
type MyExclude<T, U> = T extends U ? never : T;
 
type Result = MyExclude<"a" | "b" | "c", "a">; // "b" | "c"
```
 
## Mapped types: build a type from another type
 
A mapped type goes through the properties of an existing type and makes a new type. Think of it as a type-level loop:
 
```typescript
type Optional<T> = {
  [Key in keyof T]?: T[Key];
};
 
interface Profile {
  name: string;
  age: number;
}
 
type PartialProfile = Optional<Profile>;
// Same idea as: { name?: string; age?: number }
```
 
TypeScript's built-in `Partial<T>` does this job. Other common examples are `Readonly<T>`, `Pick<T, Keys>`, and `Record<Keys, Value>`.
 
You can add or remove modifiers with `+` and `-`:
 
```typescript
type Mutable<T> = { -readonly [K in keyof T]: T[K] }; // removes readonly
type Complete<T> = { [K in keyof T]-?: T[K] };       // removes ?, same idea as Required<T>
```
 
And you can rename keys with `as` (key remapping):
 
```typescript
type Getters<T> = {
  [Key in keyof T as `get${Capitalize<string & Key>}`]: () => T[Key];
};
 
type ProfileGetters = Getters<Profile>;
// { getName: () => string; getAge: () => number }
```
 
Mapping with `as never` drops a key, which is a neat way to filter properties:
 
```typescript
type OnlyStrings<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};
 
type StringPart = OnlyStrings<Profile>; // { name: string }
```
 
Template literal types combine text and string types:
 
```typescript
type EventName<Name extends string> = `on${Capitalize<Name>}`;
 
type UserEvent = EventName<"created" | "deleted">;
// "onCreated" | "onDeleted"
```
 
These are checked by TypeScript; they do not create or rename JavaScript properties.
 
## Keys and the type of a property
 
`keyof T` means "the keys on type `T`." `T[Key]` means "the type of the value at this key."
 
```typescript
type Settings = {
  retries: number;
  enabled: boolean;
};
 
type SettingName = keyof Settings; // "retries" | "enabled"
type RetryCount = Settings["retries"]; // number
```
 
Use these together to make a function that only accepts a real property name and the matching kind of value:
 
```typescript
function setProperty<T, Key extends keyof T>(
  target: T,
  key: Key,
  value: T[Key],
): void {
  target[key] = value;
}
 
const settings = { retries: 3, enabled: true };
setProperty(settings, "retries", 5); // OK
// setProperty(settings, "retries", "five"); // TypeScript error
```
 
This is like a normal JavaScript function, but the type relationship catches a mismatched value before the code runs.
 
## Getting information from function types
 
TypeScript has helpers to get the parameters and return type of a function:
 
```typescript
type LoadUser = (id: string) => Promise<{ id: string; name: string }>;
 
type Arguments = Parameters<LoadUser>; // [id: string]
type Result = ReturnType<LoadUser>; // Promise<{ id: string; name: string }>
type User = Awaited<Result>; // { id: string; name: string }
```
 
`Awaited<T>` gives the type you get after using JavaScript's `await` on a promise. These helpers exist for the type checker; they do not call the function.
 
A very common real-world use is to avoid retyping something that already exists:
 
```typescript
async function fetchUser(id: string) {
  return { id, name: "Ari", active: true };
}
 
type FetchedUser = Awaited<ReturnType<typeof fetchUser>>;
// { id: string; name: string; active: boolean }
```
 
## How object types match
 
TypeScript mostly checks whether objects have the properties a type requires, rather than whether they were created from a named class. This is called **structural typing**.
 
```typescript
type HasName = { name: string };
 
const person = { name: "Ari", age: 30 };
const named: HasName = person; // OK: person has a string name
```
 
(The one exception is the *excess property check* on fresh object literals. Writing `{ name: "Ari", age: 30 }` directly into a `HasName` slot would be an error. See `basics.md`.)
 
### Fake a "name tag" with branded types
 
Structural typing means two types with the same shape are interchangeable, which is not always what you want. A `UserId` and an `OrderId` are both strings, but mixing them up is a bug. A **brand** adds a phantom property that exists only for the checker:
 
```typescript
type UserId = string & { readonly __brand: "UserId" };
type OrderId = string & { readonly __brand: "OrderId" };
 
function asUserId(id: string): UserId {
  return id as UserId; // the one place you vouch for it
}
 
function loadUser(id: UserId) { /* ... */ }
 
const userId = asUserId("u_1");
const orderId = "o_1" as OrderId;
 
loadUser(userId);    // OK
// loadUser(orderId); // Error: OrderId is not UserId
// loadUser("u_1");   // Error: a plain string is not a UserId
```
 
The brand does not exist at runtime. It is still just a string.
 
> **Memory hook:** TypeScript is structural by default ("if it quacks like a duck..."). Brands add a name tag when quacking alike is not enough.
 
## Variance: when is one function type safe to use as another?
 
Function types have rules for matching their inputs and outputs. A useful way to reason about callbacks is to ask: "Could this function handle every value the caller might pass?" For example, a callback that handles only one specific kind of value may not be safe where it could receive several kinds.
 
Here is that idea made concrete:
 
```typescript
type Animal = { name: string };
type Dog = Animal & { bark(): void };
 
type Handler<T> = (value: T) => void;
 
let handleAnimal: Handler<Animal> = (a) => console.log(a.name);
let handleDog: Handler<Dog> = (d) => d.bark();
 
handleDog = handleAnimal; // OK: something that handles ANY animal can handle a dog
// handleAnimal = handleDog; // Error: a dog-only handler would break if given a cat
```
 
The vocabulary:
 
- **Covariant** (same direction): outputs. A function returning `Dog` can stand in for one returning `Animal`.
- **Contravariant** (flipped direction): inputs. A function accepting `Animal` can stand in for one accepting `Dog`.
 
> **Memory hook:** Outputs relax, inputs flip. A function that *gives* a Dog can stand in for one that gives an Animal. A function that *accepts* any Animal can stand in for one that accepts a Dog, but not the other way round.
 
Interview-level details:
 
- The strict flipping of parameters is switched on by `strictFunctionTypes`, which is part of `strict`.
- It applies to function-**type** syntax (`(x: T) => void`). Parameters written with **method** syntax (`handle(x: T): void`) are checked more loosely (bivariantly), mainly so that common patterns like `Array<Dog>` being used as `Array<Animal>` still work.
- Arrays are treated as covariant even though that is technically unsound: you can push a `Cat` through an `Animal[]` view of a `Dog[]`.
- Since TypeScript 4.7, you can annotate type parameters with `in` and `out` to state the intended variance explicitly.
 
## Type-only imports and declaration files
 
Use `import type` when you only need a type from another file:
 
```typescript
import type { User } from "./models";
import { type Product, getProduct } from "./models"; // mix in one line
```
 
The import helps TypeScript check your code; it is not needed as a JavaScript value at runtime. This also keeps tools that compile one file at a time (`isolatedModules`) from guessing wrongly about what to erase. The `verbatimModuleSyntax` option (TypeScript 5.0+) makes this explicit: imports without `type` are kept exactly as written.
 
A `.d.ts` file is a declaration file. It tells TypeScript what functions and objects exist in JavaScript code, without including their implementation. Libraries often provide these files so TypeScript can check how you use the library. Like other TypeScript types, declarations do not check actual data while the program runs.
 
For plain-JavaScript libraries without bundled types, the community package `@types/<name>` usually provides them (for example `@types/node`). To describe something yourself, you can write:
 
```typescript
declare module "some-untyped-lib" {
  export function doThing(input: string): number;
}
```
 
## A few `tsconfig.json` settings
 
The `tsconfig.json` file controls how TypeScript checks and compiles your project:
 
- `"strict": true` turns on a group of useful checks, including checks for missing types and possibly missing values.
- `"target"` controls which JavaScript features TypeScript keeps or rewrites.
- `"module"` and `"moduleResolution"` describe how imports and exports should work. Set them to fit your runtime or build tool (for example `nodenext` for Node.js, `bundler` for projects using a bundler).
- `"noEmit": true` asks TypeScript to check the code without writing JavaScript files.
- `"declaration": true` asks TypeScript to create `.d.ts` files, often useful when publishing a library.
- `"skipLibCheck": true` skips checking type declaration files; it can speed up builds but does not fix problems in your own code.
 
Some strictness options are **not** included in `strict`, but are worth knowing about:
 
- `"noUncheckedIndexedAccess": true` makes `array[i]` and `record[key]` type `T | undefined`, because the item might not exist.
- `"exactOptionalPropertyTypes": true` separates "property missing" from "property set to `undefined`".
- `"isolatedModules": true` warns about code that tools compiling one file at a time cannot handle safely.
- `"erasableSyntaxOnly": true` (TypeScript 5.8+) rejects syntax that cannot be erased by just deleting types, such as enums, namespaces, and constructor parameter properties. It pairs well with runtimes that strip types.
 
Type-checking, compiling, bundling, and running are related but different jobs. Some projects use TypeScript to check code and a separate tool to prepare it for the browser or Node.js.
 
## Newer features worth a mention
 
| Feature | Since | What it does |
|---|---|---|
| `satisfies` | 4.9 | Checks a value against a type but keeps its precise type |
| `const` type parameters | 5.0 | Infers literal, read-only types without the caller writing `as const` |
| `NoInfer<T>` | 5.4 | Stops a spot from being used to infer `T` |
| Inferred type predicates | 5.5 | Simple checks such as `x => typeof x === "string"` now narrow in `.filter()` |
| `erasableSyntaxOnly` | 5.8 | Keeps your code compatible with type-stripping runtimes |
 
```typescript
// const type parameter: no `as const` needed by the caller
function tuple<const T extends readonly unknown[]>(items: T): T {
  return items;
}
const t = tuple(["a", 1]); // readonly ["a", 1]
 
// NoInfer: only `options` decides T; `initial` must fit it
function pick<T extends string>(options: T[], initial: NoInfer<T>): T {
  return initial;
}
// pick(["red", "green"], "blue"); // Error, as it should be
 
// Inferred predicate: filter now gives string[]
const mixed: (string | number)[] = ["a", 1, "b"];
const onlyStrings = mixed.filter((x) => typeof x === "string"); // string[]
```
 
## A reminder about real data
 
Types do not prove that API responses, form input, or file contents have the shape you expect. In JavaScript, you would check those values while the program runs. TypeScript still needs the same runtime checks; mark the value as `unknown`, validate it, and then use it safely.
 
Validation libraries (for example Zod or Valibot) let you write the check once and *derive* the type from it, so the two cannot drift apart:
 
```typescript
import { z } from "zod";
 
const UserSchema = z.object({ id: z.string(), name: z.string() });
type User = z.infer<typeof UserSchema>; // { id: string; name: string }
 
const user = UserSchema.parse(data); // throws if data has the wrong shape
```
 
> **Memory hook:** Types are a promise *you* make. Validation is how reality gets to agree.
 
## Review questions
 
1. How is a conditional type different from a JavaScript `if` statement?
2. What is the difference between `string[] | number[]` and `(string | number)[]`?
3. What makes a conditional type distributive, and how do you turn it off?
4. What does `keyof Settings` produce?
5. How would you remove `readonly` from every property of a type?
6. Why can't a `Handler<Dog>` be used where a `Handler<Animal>` is expected?
7. How do you stop an `OrderId` from being passed where a `UserId` is expected, when both are strings?
8. What information does a `.d.ts` file provide?
9. Name two strict-related options that are *not* part of `strict`.
10. Why do API responses still need runtime validation?
 
<details>
<summary>Answers</summary>
 
1. It runs only inside the type checker while types are being worked out. Nothing is tested at runtime and no JavaScript is produced.
2. The first is an array of strings OR an array of numbers. The second is one array that can hold both.
3. It checks a bare type parameter (`T extends ...`). Wrapping both sides in tuples (`[T] extends [...]`) turns it off.
4. A union of the property names: `"retries" | "enabled"`.
5. A mapped type with a minus modifier: `{ -readonly [K in keyof T]: T[K] }`.
6. A dog-only handler might call dog-only methods on a cat. Parameters are contravariant under `strictFunctionTypes`.
7. Use a branded type: `string & { readonly __brand: "UserId" }`, plus a single function that creates it.
8. A description of the types of JavaScript code that exists elsewhere, with no implementation.
9. For example `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.
10. Types are erased, so nothing at runtime guarantees the data matches. Treat it as `unknown` and validate.
 
</details>
 
## Cheat sheet
 
| Idea | One-liner |
|---|---|
| Conditional type | `if` for types, at compile time |
| `infer` | Capture a piece of a type and name it |
| Distributive | Bare `T` loops over a union; `[T]` doesn't |
| Mapped type | `for...in` for types |
| `as` in mapped types | Rename or drop keys |
| Branded type | Name tag for same-shaped types |
| Covariant / contravariant | Outputs relax, inputs flip |
| `import type` | Type only, erased completely |
| `.d.ts` | Type facts about existing JavaScript |
| Zod-style schema | One source for both validation and type |
 