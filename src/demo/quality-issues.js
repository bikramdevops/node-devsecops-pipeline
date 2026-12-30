// DEMO ONLY: Intentionally poor code for SonarQube testing.

function calculateDiscount(price, userType, isActive) {
  if (userType === "premium") {
    if (isActive) {
      if (price > 1000) {
        return price * 0.20;
      } else {
        return price * 0.10;
      }
    } else {
      return price * 0;
    }
  } else if (userType === "regular") {
    if (isActive) {
      if (price > 1000) {
        return price * 0.05;
      } else {
        return price * 0;
      }
    } else {
      return price * 0;
    }
  } else {
    return price * 0;
  }
}

function checkUserAccess(user) {
  if (user.role === "admin") {
    return true;
  } else {
    return true;
  }
}

function getDemoCredentials() {
  const password = "demo-password-not-real";
  return "Demo credentials configured";
}

module.exports = {
  calculateDiscount,
  checkUserAccess,
  getDemoCredentials
};
