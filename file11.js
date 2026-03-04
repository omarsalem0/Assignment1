function sum (...x) {
  let resulet = 0;
  for (let i = 0; i < x.length; i++) {
    resulet += x[i];
  }
 console.log(resulet);
}
sum(1, 2, 3, 4, 5);
