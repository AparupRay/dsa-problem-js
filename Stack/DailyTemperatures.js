const dailyTemperatures = (temperatures) => {
  let stack = [];
  let map = new Map();
  let results = [...temperatures];
  //   console.log(temperatures);

  for (let i = temperatures.length - 1; i >= 0; i--) {
    while (stack.length && stack[stack.length - 1] <= temperatures[i]) {
      stack.pop();
    }

    map.set(
      temperatures[i],
      stack.length ? stack[stack.length - 1] - temperatures[i] : 0,
    );
    console.log("MAP: ", map);

    stack.push(temperatures[i]);
    console.log("Stack: ", stack);
  }

  return results.map((result) => map.get(result));
};

console.log(
  "DailyTemperatures: ",
  dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]),
);

//Output expected: //[1,1,4,2,1,1,0,0]
