# Intermediate TypeScript

This guide covers tools you will often meet in real TypeScript projects. They help the compiler understand your JavaScript code more clearly; most do not change what the program does at runtime.

> **Note:** Each code snippet below stands on its own, so names like `User` are reused between sections.

## Narrowing and tagged choices

Narrowing means checking a value so TypeScript knows which type it is. A **discriminated union** is a set of related object shapes with a shared property (often called `kind` or `status`) that tells them apart.

```typescript
type Result<T> =
  | { status: "success"; value: T }
  | { status: "error"; message: string };

function showResult(result: Result<string>): string {
  if (result.status === "success") {
    return result.value; // TypeScript knows value exists here
  }
  return result.message; // Here it knows this is the error case
}
```

In JavaScript, you can also check `result.status`. TypeScript uses that same runtime check to make sure you only read properties that exist on that case.

This is often clearer than an object where every field is optional. For example, a success response should have a `value`, while an error response should have a `message`.

> **Memory hook:** The `status` (or `kind`) field is a name tag. Read the tag, and TypeScript knows exactly which shape you are holding.

### Exhaustiveness checking with `never`

What if someone adds a new case later and forgets to handle it? Let TypeScript catch it:

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.size ** 2;
    default:
      return assertNever(shape); // compile error if a case is missing
  }
}
```

If you add `{ kind: "triangle"; ... }` to `Shape` and forget the `case`, `shape` is no longer `never` in the `default` branch, and TypeScript reports an error right there. The `throw` also protects you at runtime if bad data sneaks in.

## Interfaces and type aliases

Both `interface` and `type` give a name to a type. For an object shape, they can often describe the same thing:

```typescript
interface User {
  id: string;
  name: string;
}

type UserInfo = {
  id: string;
  name: string;
};
```

`User` and `UserInfo` are structurally compatible: a value with the required `id` and `name` properties can be used as either. Neither declaration creates a JavaScript object or checks data at runtime. Think of them as two ways to write a description for TypeScript, not as different kinds of objects.

The main difference is what each can describe and how it can be extended:

```typescript
interface Admin extends User {
  permissions: string[];
}

type UserWithRole = User & { role: "admin" | "member" };

type PageState =
  | { status: "loading" }
  | { status: "loaded"; user: User }
  | { status: "error"; message: string };
```

Here, `Admin` extends the `User` object shape. `UserWithRole` combines shapes with an intersection (`&`). `PageState` is a union (`|`) of different possibilities; a type alias can name unions like this, while an interface cannot.

| | `interface` | `type` |
|---|---|---|
| Describe an object shape | Yes | Yes |
| Extend or combine shapes | Use `extends` | Use intersections (`&`) |
| Name a union, primitive, or tuple | No | Yes |
| Mapped and conditional types | No | Yes |
| Reopen the same declaration name | Yes, declarations can merge | No (duplicate name is an error) |
| Class can `implements` it | Yes | Yes, if it is an object shape |
| Conflicting property in `extends` / `&` | `extends` reports an error right away | `&` may quietly produce `never` for that property |

Two extra points seniors are expected to know:

- **Declaration merging** is how libraries let you add to their types. Declare `interface Window { myFlag: boolean }` in your project, and it is merged into the global `Window`.
- **Performance:** `interface ... extends` is often cheaper for the compiler than long chains of intersections, and its error messages tend to be easier to read. It rarely matters in small projects, but it can in very large ones.

Use an **interface** when you are describing an object contract that may be extended, especially in public APIs or library code. Use a **type alias** when you need a union, tuple, primitive alias, or a more involved type composition. For ordinary object shapes, either is valid—follow the convention used by the project.

An interview-ready summary: “Both are compile-time ways to name types, and both work with TypeScript's structural typing. I usually reach for an interface for extendable object shapes, and a type alias for unions and other type expressions. The choice for a plain object often comes down to team convention.”

> **Memory hook:** `interface` = a contract you can keep adding clauses to. `type` = a label you can stick on *anything*.

## Generics: reusable code that remembers its type

A generic is like a placeholder for a type. It lets one function work with different types while remembering which type was passed in.

```typescript
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const firstName = first(["Ari", "Sam"]); // string | undefined
const firstScore = first([10, 20]);      // number | undefined
```

Without a generic, you might write a separate function for strings and numbers, or return `any` and lose useful checking. Here `T` is inferred from the array.

You can also put a requirement on the placeholder:

```typescript
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

getLength("hello"); // OK: strings have length
getLength([1, 2]);  // OK: arrays have length
// getLength(42);   // Error: numbers do not have length
```

Type parameters can have defaults, and generics work on types too:

```typescript
type ApiResponse<T = unknown> = {
  data: T;
  error?: string;
};

const a: ApiResponse = { data: "anything" };            // T defaults to unknown
const b: ApiResponse<number[]> = { data: [1, 2, 3] };
```

A handy rule of thumb: **if `T` appears only once in a signature, you probably don't need a generic.** The type parameter's job is to *connect* things, such as an input to an output, or one parameter to another.

```typescript
// T only appears once: the generic adds nothing
function logLength<T extends { length: number }>(value: T): void {
  console.log(value.length);
}

// Simpler and identical in effect
function logLengthSimple(value: { length: number }): void {
  console.log(value.length);
}

// T appears in the input AND output: now it is earning its keep
function first<T>(items: T[]): T | undefined {
  return items[0];
}
```

## Getting types from other types

`keyof` gets the property names of a type. `T["property"]` gets the type of that property. `typeof` (in a type position) can get the type of a JavaScript value.

```typescript
type User = { id: number; name: string };

type UserKey = keyof User; // "id" | "name"
type UserName = User["name"]; // string

const settings = { retries: 3, enabled: true };
type Settings = typeof settings; // { retries: number; enabled: boolean }
```

These are type-level tools: they help avoid repeating type details, but are not JavaScript operators at runtime. (The same word `typeof` also exists as a runtime operator in JavaScript; TypeScript tells them apart by whether it appears where a type or a value is expected.)

For example, this function only accepts a real key of the object and returns the matching property's type:

```typescript
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const user = { id: 1, name: "Ari" };
const userName = getProperty(user, "name"); // inferred as string
```

### `as const`: freeze a value and its type

By default, TypeScript widens values (`"admin"` becomes `string`). `as const` says "treat this as exact and read-only":

```typescript
const roles = ["admin", "member"] as const;
// type: readonly ["admin", "member"]

type Role = (typeof roles)[number]; // "admin" | "member"
```

This gives you one source of truth: the array you can loop over at runtime *and* the union type for the checker.

### `satisfies`: check the shape without losing detail

A type annotation checks a value but **widens** it to the declared type. `satisfies` (TypeScript 4.9+) checks it but **keeps the specific type**.

```typescript
type Rgb = [number, number, number];

const palette = {
  red: [255, 0, 0],
  green: "#00ff00",
} satisfies Record<"red" | "green", string | Rgb>;

palette.green.toUpperCase(); // OK: TypeScript still knows green is a string
palette.red[0];              // OK: and red is a tuple
// A typo like `gren: "#00ff00"` or a missing key would be caught
```

With a plain annotation (`const palette: Record<..., string | Rgb> = ...`), `palette.green` would be `string | Rgb`, and you would have to narrow before every use.

> **Memory hook:** Annotation says "you ARE this type." `satisfies` says "you must FIT this type, but stay yourself."

## Utility types: ready-made type helpers

TypeScript includes helpers that make a new type from an existing one:

```typescript
interface Account {
  id: string;
  email: string;
  displayName: string;
}

type AccountPreview = Pick<Account, "id" | "displayName">;
type AccountUpdate = Partial<Pick<Account, "email" | "displayName">>;
type PublicAccount = Omit<Account, "email">;
type AccountsById = Record<string, Account>;
```

In plain language:

- `Pick<T, K>` keeps selected properties.
- `Omit<T, K>` removes selected properties.
- `Partial<T>` makes every property optional.
- `Required<T>` makes every property required.
- `Readonly<T>` marks every property read-only.
- `Record<K, V>` describes an object whose keys are `K` and values are `V`.
- `Exclude<U, X>` removes members from a union: `Exclude<"a" | "b" | "c", "a">` is `"b" | "c"`.
- `Extract<U, X>` keeps only the matching members of a union.
- `NonNullable<T>` removes `null` and `undefined`.

Other useful helpers include `Parameters`, `ReturnType`, and `Awaited` (covered in `advanced.md`). These operate on types; they do not change the object at runtime.

**Gotchas worth knowing:**

- `Pick` checks that the keys exist (`K extends keyof T`). `Omit` does **not**, so a typo like `Omit<Account, "emial">` compiles and silently removes nothing.
- `Omit` on a union type does not spread over each member, so it can flatten your union. If you need that, write a distributive version (see `advanced.md`).
- `Partial` is shallow. It only makes the top-level properties optional.

## Function parameters and overloads

Rest parameters let a function accept any number of arguments:

```typescript
function join(separator: string, ...parts: string[]): string {
  return parts.join(separator);
}

join("-", "a", "b", "c"); // "a-b-c"
```

Overloads let callers use more than one input shape, with a different output for each, while sharing one implementation:

```typescript
function toList(value: string): string[];
function toList(value: number): number[];
function toList(value: string | number): string[] | number[] {
  return typeof value === "string" ? value.split(",") : [value];
}

const words = toList("a,b"); // string[]
const nums = toList(7);      // number[]
```

Think of overload declarations as the public ways a JavaScript function can be called. The implementation signature (the last one) is **not visible to callers**, and it still needs to handle all those cases.

Before reaching for overloads, ask if a union parameter or a generic would do the job. Overloads are best when the return type truly depends on which input shape was used.

## Type assertions and type guards

A type assertion (`value as SomeType`) tells TypeScript to trust you. It does not check or convert the value at runtime.

```typescript
const value: unknown = "hello";
const text = value as string;
```

This is like adding a note for the checker; if `value` were actually a number, JavaScript would still have a number. Prefer a real check when possible:

```typescript
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function shout(value: unknown): string {
  if (isString(value)) {
    return value.toUpperCase();
  }
  return "Not a string";
}
```

The `typeof` check runs in JavaScript. The `value is string` part tells TypeScript what that check proves.

Two close relatives:

```typescript
// Assertion function: throws if the check fails, narrows if it returns
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") throw new Error("Expected a string");
}

// Non-null assertion: "trust me, this is not null"
const input = document.getElementById("name")!; // no runtime check
```

Code smells to avoid: the `!` operator used out of convenience, and `value as unknown as User` (a double assertion that bypasses the checker completely). A type guard's body is also on the honors system: if `isString` returned `true` for numbers, TypeScript would believe it.

## Literal unions instead of enums

For a small list of allowed string values, a union is often simple:

```typescript
type Theme = "light" | "dark";

function setTheme(theme: Theme): void {
  console.log(`Theme: ${theme}`);
}
```

JavaScript does not enforce this list at runtime; the type checker catches invalid calls before compilation. Enums are another option and can produce a JavaScript object. Check your project's conventions before choosing one.

If you want both a runtime object *and* a union type, combine `as const` with `typeof`:

```typescript
const Status = {
  Pending: "pending",
  Complete: "complete",
} as const;

type Status = (typeof Status)[keyof typeof Status]; // "pending" | "complete"

Object.values(Status); // works at runtime
```

Some things to know about `enum` in interviews:

- Regular enums generate real JavaScript code. Numeric enums even create a reverse mapping (`Color[0] === "Red"`).
- `const enum` is inlined at compile time, but it can cause trouble with tools that compile one file at a time (`isolatedModules`).
- Newer setups that only *erase* types (such as `erasableSyntaxOnly`, or Node's built-in type stripping) cannot handle enums. Literal unions and `as const` objects are safe there.

## Async functions and promises

An `async` function returns a `Promise`. The type after `Promise<...>` describes the value you get after awaiting it.

```typescript
interface User {
  id: string;
  name: string;
}

async function loadUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) {
    throw new Error("Unable to load user");
  }

  const data: unknown = await response.json();
  // Validate data before treating it as a User.
  return data as User;
}
```

The final assertion is only for illustration and does not validate the API response. In real code, check the data's shape (or use a validation library) before returning it as `User`. JavaScript also needs this runtime check; TypeScript types alone cannot verify network data.

Errors caught in `catch` are `unknown` under `strict`, so narrow them before use:

```typescript
try {
  await loadUser("42");
} catch (error: unknown) {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

JavaScript lets you throw anything (`throw "oops"`), which is why TypeScript will not assume it is an `Error`.

## Review questions

1. How does a `status` property help TypeScript narrow a union?
2. How does a `never` default branch protect you when a union grows?
3. What problem do generics solve compared with using `any`?
4. When is a generic type parameter unnecessary?
5. What does `Pick<Account, "id">` produce?
6. What is the practical difference between `Pick` and `Omit` regarding typos?
7. Does `value as User` check the value while the program runs?
8. How is `satisfies` different from a type annotation?
9. How can you get a union type from a runtime array of strings?
10. Why should API response data be validated?

<details>
<summary>Answers</summary>

1. It is a shared literal field. Checking it tells TypeScript which member of the union you hold, so only that member's properties are available.
2. In `default`, the leftover type should be `never`. If a new member is added and not handled, it is no longer `never`, so the compiler errors.
3. A generic keeps the relationship between types (input and output) while `any` throws the types away.
4. When it appears only once in the signature, since nothing is being connected.
5. `{ id: string }`.
6. `Pick` verifies the keys exist. `Omit` accepts any string, so a typo silently does nothing.
7. No. It is only a note to the compiler.
8. An annotation widens the value to the declared type. `satisfies` validates against a type but keeps the precise inferred type.
9. Mark the array `as const`, then use `(typeof arr)[number]`.
10. Types are erased at runtime, so nothing guarantees the data's shape unless you check it.

</details>

## Cheat sheet

| Tool | One-liner |
|---|---|
| Discriminated union | Shared tag field decides the shape |
| `assertNever` | Compile-time alarm for forgotten cases |
| Generic `<T>` | Remember the type and connect inputs to outputs |
| `keyof T` | The keys, as a union |
| `T[K]` | The type of that property |
| `as const` | Freeze value and type |
| `satisfies` | Check the fit, keep the detail |
| `Pick` / `Omit` | Keep these / remove those |
| `as` | Trust me (no runtime check) |
| Type guard | Real check + tell TypeScript what it proved |

Continue with `advanced.md` for reusable type patterns and compiler details.