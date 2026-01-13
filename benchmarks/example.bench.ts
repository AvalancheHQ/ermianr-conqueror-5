import { bench, describe } from "vitest";

// Simple utility functions to benchmark
function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function arraySort(size: number): number[] {
  const arr = Array.from({ length: size }, () => Math.random());
  return arr.sort((a, b) => a - b);
}

function stringManipulation(text: string, times: number): string {
  let result = text;
  for (let i = 0; i < times; i++) {
    result = result.toUpperCase().toLowerCase().split("").reverse().join("");
  }
  return result;
}

describe("Performance Benchmarks", () => {
  bench("fibonacci(10)", () => {
    fibonacci(10);
  });

  bench("fibonacci(20)", () => {
    fibonacci(20);
  });

  bench("array sort 100 elements", () => {
    arraySort(100);
  });

  bench("array sort 1000 elements", () => {
    arraySort(1000);
  });

  bench("string manipulation", () => {
    stringManipulation("Hello World from CodSpeed!", 50);
  });
});
