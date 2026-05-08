Blog 1
Topic: Why any is unsafe and unknown is safer

Introduction
In TypeScript, both any and unknown can store any kind of value. But they are not the same in safety.

Body
any turns off type checking for that value. So TypeScript will allow risky code.

Example:
let value: any = "hello";
value.toFixed(2);

This compiles, but it crashes at runtime because string does not have toFixed.

unknown is safer. You can store any value, but you must check the type before using it.

Example:
let value: unknown = "hello";
if (typeof value === "string") {
  value.toUpperCase();
}

This type check is called type narrowing. Type narrowing means making a broad type (like unknown) into a specific type (like string or number) using checks such as typeof.

Conclusion
Use unknown for unpredictable data, then narrow it. Avoid any unless you have no better option.

