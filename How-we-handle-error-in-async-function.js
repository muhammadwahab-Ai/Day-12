//Task 7: Use try-catch within an async function to handle errors from a promise that randomly resolves or rejects, and log the error message

async function myFun() {
  try {
    const x = 10;
    const result = await new Promise((resolve, reject) => {
      if (x === 10) {
        resolve("successs");
      } else {
        reject(new Error("failed"));
      }
      console.log(x);
      
    });
  } catch (error) {
    console.log(error.message);
  }
}
myFun() // 10
