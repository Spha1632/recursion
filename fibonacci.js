function fibonacci(n) {
  const arr = [0, 1];

  if (n <= 1) {
    return [arr[0]];
  } else if (n === 2) {
    return arr;
  }

  for (let i = 0; i < n - 2; i++) {
    const lastNumber = arr.at(-1);
    const secondLastNumber = arr.at(-2);
    const newNumber = lastNumber + secondLastNumber;

    arr.push(newNumber);
  }

  return arr;
}

fibonacci(8);
