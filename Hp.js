const form = document.getElementById("registrationForm");
const output = document.getElementById("output");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const course = document.getElementById("course");
  const password = document.getElementById("password");

  clearErrors();

  if (name.value === "") {
    showError(name, "Name is required");
    isValid = false;
  }

  if (!email.value.includes("@")) {
    showError(email, "Enter a valid email");
    isValid = false;
  }

  if (phone.value.length < 10) {
    showError(phone, "Phone number must be at least 10 digits");
    isValid = false;
  }

  if (course.value === "") {
    showError(course, "Please select a course");
    isValid = false;
  }

  if (password.value.length < 6) {
    showError(password, "Password must be at least 6 characters");
    isValid = false;
  }

  if (isValid) {
    output.innerText = "Registration successful!";
    
    // LO3 example: save data to localStorage
    const student = {
      name: name.value,
      email: email.value,
      phone: phone.value,
      course: course.value
    };

    localStorage.setItem("studentData", JSON.stringify(student));
    form.reset();
  }
});

function showError(input, message) {
  input.nextElementSibling.innerText = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(error => {
    error.innerText = "";
  });
}
