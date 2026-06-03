// EMAIL VALIDATION
function isValidEmail(email) {

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email);
}

// PHONE VALIDATION (Nigeria)
function isValidPhone(phone) {

  const phonePattern =
    /^(?:\+234|0)[789][01]\d{8}$/;

  return phonePattern.test(phone);
}

// CHECK EMAIL OR PHONE
function validateInput(value) {

  return (
    isValidEmail(value) ||
    isValidPhone(value)
  );
}

// LOGIN FORM
const loginForm =
document.getElementById("loginForm");

if(loginForm){

  loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const input =
      document.getElementById("loginInput");

    const error =
      document.getElementById("loginError");

    const value =
      input.value.trim();

    if(!validateInput(value)){

      error.textContent =
        "Enter a valid email or Nigerian phone number";

      input.classList.add("invalid");

      return;
    }

    input.classList.remove("invalid");
    input.classList.add("valid");

    error.textContent = "";

    alert("Login successful");

  });

}

// SIGNUP FORM
const signupForm =
document.getElementById("signupForm");

if(signupForm){

  signupForm.addEventListener("submit", function(e){

    e.preventDefault();

    const input =
      document.getElementById("signupInput");

    const password =
      document.getElementById("signupPassword");

    const confirm =
      document.getElementById("confirmPassword");

    const inputError =
      document.getElementById("signupError");

    const passwordError =
      document.getElementById("passwordError");

    const value =
      input.value.trim();

    let valid = true;

    // EMAIL OR PHONE
    if(!validateInput(value)){

      inputError.textContent =
        "Enter a valid email or Nigerian phone number";

      input.classList.add("invalid");

      valid = false;

    } else {

      inputError.textContent = "";

      input.classList.remove("invalid");
      input.classList.add("valid");

    }

    // PASSWORD LENGTH
    if(password.value.length < 6){

      passwordError.textContent =
        "Password must be at least 6 characters";

      valid = false;

    }

    // PASSWORD MATCH
    else if(password.value !== confirm.value){

      passwordError.textContent =
        "Passwords do not match";

      valid = false;

    } else {

      passwordError.textContent = "";

    }

   if(valid){

  alert("Account created successfully");

  window.location.href = "login.html";

}

  });

}

function togglePassword(inputId, element){

  const input =
    document.getElementById(inputId);

  if(input.type === "password"){

    input.type = "text";
    element.textContent = "👁";

  } else {

    input.type = "password";
    element.textContent = "👁";

  }

}