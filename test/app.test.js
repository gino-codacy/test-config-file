var assert = require("assert");
var app = require("../src/app");

var unusedFixture = "not used";

assert(app.greet("Zephyr") == "Hello, Zephyr");
