const sum = (...args) => {
  let add = args.reduce((acc, curr) => acc + curr, 0);
  console.log(add);
};

sum(5, 3);
