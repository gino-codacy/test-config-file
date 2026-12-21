var legacyValue = 1;

function legacyCheck(value) {
  if (value == legacyValue) {
    return true;
  }
  return false;
}

module.exports = { legacyCheck };
