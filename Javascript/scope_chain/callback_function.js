function greet(name) {
  console.log("Hello " + name);
}
function processUser(callbacks) {
  let name = "Utkarsh";

  callbacks(name);
}

processUser(greet);
