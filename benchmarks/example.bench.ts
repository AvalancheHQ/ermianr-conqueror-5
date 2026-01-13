import { bench, describe } from "vitest";

describe("Array operations", () => {
  bench("Array.prototype.map", () => {
    const arr = Array.from({ length: 1000 }, (_, i) => i);
    arr.map((x) => x * 2);
  });

  bench("Array.prototype.filter", () => {
    const arr = Array.from({ length: 1000 }, (_, i) => i);
    arr.filter((x) => x % 2 === 0);
  });

  bench("Array.prototype.reduce", () => {
    const arr = Array.from({ length: 1000 }, (_, i) => i);
    arr.reduce((acc, x) => acc + x, 0);
  });
});

describe("String operations", () => {
  bench("String concatenation", () => {
    let _result = "";
    for (let i = 0; i < 100; i++) {
      _result += "test";
    }
  });

  bench("String template literals", () => {
    let _result = "";
    for (let i = 0; i < 100; i++) {
      _result += `test${i}`;
    }
  });

  bench("String.prototype.repeat", () => {
    "test".repeat(100);
  });
});
