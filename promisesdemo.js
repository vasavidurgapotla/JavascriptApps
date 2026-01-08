//promises are introduced to resolve the callback hell problem
const movRating = new Promise((resolve, reject) => {
  let rating = 3;
  if (rating > 4) {
    resolve("Good movie");
  } else {
    reject("Waste of time");
  }
});
//to call promise
movRating
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
