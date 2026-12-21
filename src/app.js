var unusedTotal = 0;

function greet(name) {
  if (name == null) {
    return "Hello, stranger";
  }
  return "Hello, " + name;
}

module.exports = { greet };
