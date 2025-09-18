// /Activity 5: Graceful Error Handling in Fetch✅

//Task 8: Use the fetch API to request data from an invalid URL and handle the error using .catch(). Log an appropriate error message to the console.

fetch("https://.co/api/v2/pokemon/ditto") // unvalid URL
  .then((responce) => responce.json())
  .then((data) => console.log(data))
  .catch((error) => console.log(error.message)); // resault will be failed to fatch
