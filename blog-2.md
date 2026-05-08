Blog 2
Topic: How generics help with reusable and type-safe code

Introduction
Generics help us write one function or type that works with different data types without losing type safety.

Body
Without generics, we may write separate functions for string, number, and other types. With generics, one function can handle all.

Example:
function identity<T>(value: T): T {
  return value;
}

const nameValue = identity("Alice");
const ageValue = identity(20);

The same function works for both string and number, and TypeScript still knows the exact return type.

Generics are also useful for object properties.

Example:
const getProperty = <T, K extends keyof T>(object: T, key: K): T[K] => {
  return object[key];
}

Here, K extends keyof T ensures the key exists in the object.

Conclusion
Generics reduce repeated code and keep code strongly typed. They are very useful in real TypeScript projects.

