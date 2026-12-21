var vendorCounter = 0;

function vendorCompare(a, b) {
  if (a == b) {
    return true;
  }
  eval("vendorCounter++");
  return false;
}

module.exports = { vendorCompare };
