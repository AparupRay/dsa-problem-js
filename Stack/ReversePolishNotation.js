const reversePolishNotation = (tokens) => {
  const stack = [];

  for (let i = 0; i < tokens.length; i++) {
    let element = tokens[i];
    let operator = ["+", "*", "/", "-"].includes(element);
    if (!isNaN(element)) {
      stack.push(Number(element));
    }
    if (operator) {
      let a = stack.pop();
      let b = stack.pop();
      let result;
      switch (element) {
        case "+":
          result = a + b;
          break;
        case "-":
          result = b - a;
          break;
        case "*":
          result = a * b;
          break;
        case "/":
          result = Math.trunc(b / a);
          break;
      }
      stack.push(result);
    }
  }
  return stack.pop();
};

console.log(
  "reversePolishNotation: ",
  reversePolishNotation(["2", "1", "+", "3", "*"]),
);

console.log(
  "reversePolishNotation: ",
  reversePolishNotation([
    "10",
    "6",
    "9",
    "3",
    "+",
    "-11",
    "*",
    "/",
    "*",
    "17",
    "+",
    "5",
    "+",
  ]),
);

//Time Complexity: O(n+m);
//Space Complexity: O(n);
