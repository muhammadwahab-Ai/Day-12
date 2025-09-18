//Activity 4: Error Handling in Promises✅

//Task 6: Create a promise that randomly resolves or rejects. Use .catch() to handle the rejection and log an appropriate message to the console.

const promiseOne = new Promise((resolve, reject) => {
    reject(new Error("failed")
    )
})

promiseOne.catch((err) => console.log(err))
