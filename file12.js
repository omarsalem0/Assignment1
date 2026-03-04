function getMessage() {
  return new Promise(function(resolve) {
    setTimeout(function() {
      resolve("Success");
    }, 3000);
  });
}

getMessage().then(function(result) {
  console.log(result);
});