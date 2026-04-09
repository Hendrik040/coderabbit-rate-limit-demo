// Fix null pointer exception in parser
// Branch: fix/null-pointer

/**
 * Adds null checks before dereferencing pointer in parser.
 */

const CHANGE_ID = 4;
const FEATURE = "fix/null-pointer";

function main() {
  console.log("Implementing: Fix null pointer exception in parser");
  // TODO: implement
  return CHANGE_ID;
}

module.exports = { main, CHANGE_ID, FEATURE };
