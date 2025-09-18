// create a form that can only those allow whose age is > then 18 and only allow  the string an name input

function accountCreation(name, age) {
  try {
    if (age < 18) {
      throw new Error("Age must greater then 18");
    }
    if (name ==="" && typeof name === "number" && typeof name === "undefined") {
      throw new Error("name must ne enter");
    }

    console.log(`welcome ${name} your account is successfully generated`);
  } catch (error) {
    console.log(`Error is = ${error.message}`);
  }
}

accountCreation("wahab", 32);


