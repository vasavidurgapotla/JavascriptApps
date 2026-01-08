const movRating = () => {
  return new Promise((resolve, reject) => {
    let rating = 3;
    if (rating > 4) {
      resolve("Good movie");
    } else {
      reject("Waste of time");
    }
  });
};
//how to call promise with async and await
const movieResult = async () => {
  try {
    const result = await movRating();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
movieResult();
