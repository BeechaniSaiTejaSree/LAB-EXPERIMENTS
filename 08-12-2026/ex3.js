const resultPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Operation successful");
  } else {
    reject(new Error("Operation failed"));
  }
});

resultPromise
  .then(result => console.log(result))
  .catch(error => console.error(error.message));
