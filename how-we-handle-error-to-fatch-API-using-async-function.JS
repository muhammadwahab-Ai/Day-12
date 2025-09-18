//Task 9: Use the fetch API to request data from an invalid URL within an async function and handle the error using try-catch. Log an appropriate error message.

async function asyncFun() {
  const responce = await fetch("https://.co/api/v2/pokemon/ditto");
  const data = await responce.json();
  console.log(data);
}

asyncFun();
