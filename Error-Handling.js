/*Day 12: Error Handling*/
//Activity 1: Basic Error Handling with Try-Catch

//Task 1: Write a function that intentionally throws an error and use a try-catch block to handle the error and log an appropriate message to the console.

try {
  let x = 10;
  console.log(x);
} catch (error) {
  console.log(error.message); // catch the Error x is not define
}

//Task 2: Create a function that divides two numbers and throws an error if the denominator is zero. Use a try-catch block to handle this error.

function divideNum(n1, n2) {
  try {
    if (n2 == 0) {
      throw new Error("0 is not a denominator");  // catch error and pass to the error message
    }
    let resault = n1 / n2;
    console.log(resault);
  } catch (error) {  // it can catch the Error
    console.error(error.message);
  } finally {
    console.log("Reached to the End ");  // used a finally

  }
}

divideNum(16, 2);


//Task 5: Write a function that validates user input (e.g., checking if a string is not empty) and throws a custom error if the validation fails. Handle the custom error using a try-catch block.'

function string(name) {
  try {
    if (
      name == "" ||
      typeof name != "string" ||
      name === "null" ||
      name === "undefined"
    ) {
      throw new Error("pleased enter valid string");
    }

    const res = name;
    console.log(name);
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Reached to the End");
  }
}

string("wahab"); // wahab
string(2324); // please enter a valid string
