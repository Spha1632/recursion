function fibonacci(n, arr=[0, 1]) {

  if (n <= 1) {
    return [arr[0]];
  } else if (n === 2) {
    return arr;
  }

  const lastNumber = arr[arr.length-1];
  const secondLastNumber = arr[arr.length -2];

  arr.push(lastNumber + secondLastNumber);

  return fibonacci(n - 1, arr);
}

console.log(fibonacci(8));

fibonacci(8);