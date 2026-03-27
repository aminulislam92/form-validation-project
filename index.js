// ===== form select =====
const form = document.getElementById("contactForm");

// ===== input fields =====
const nameInput = form.elements["name"];
const emailInput = form.elements["email"];
const subjectInput = form.elements["subject"];
const messageInput = form.elements["message"];

// ===== error message elements =====
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");

// ===== success message and progress bar =====
const successMessage = document.getElementById("successMessage");
const progressBar = document.getElementById("progressBar");

// ===== helper: border control =====
// input field এর border red/green control করার জন্য reusable function
// isValid → true হলে green, false হলে red
// isEmpty → true হলে কোন border দেখাবে না
const setFieldState = (input, isValid, isEmpty = false) => {
  // প্রথমে আগের red/green remove করা
  input.classList.remove("border-red-500", "border-green-500");

  if (isEmpty) return; // empty হলে border দেখাবো না

  // validation অনুযায়ী border add করা
  if (isValid) {
    input.classList.add("border-green-500");
  } else {
    input.classList.add("border-red-500");
  }
};

// ===== validation functions =====

// ----- Name validation -----
const validateName = () => {
  const name = nameInput.value.trim();

  if (name === "") {
    nameError.textContent = "Name is required!"; // error text
    setFieldState(nameInput, false, true); // empty হলে border off
    return false;
  } else if (name.length < 3) {
    nameError.textContent = "Name must be at least 3 characters!";
    setFieldState(nameInput, false); // invalid → red border
    return false;
  } else {
    nameError.textContent = "";
    setFieldState(nameInput, true); // valid → green border
    return true;
  }
};

// ----- Email validation -----
const validateEmail = () => {
  const email = emailInput.value.trim();
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (email === "") {
    emailError.textContent = "Email is required!";
    setFieldState(emailInput, false, true);
    return false;
  }

  if (
    !pattern.test(email) ||
    email.includes("..") ||
    email.startsWith(".") ||
    email.endsWith(".")
  ) {
    emailError.textContent = "Please enter a valid email!";
    setFieldState(emailInput, false); // invalid → red border
    return false;
  } else {
    emailError.textContent = "";
    setFieldState(emailInput, true); // valid → green border
    return true;
  }
};

// ----- Subject validation -----
const validateSubject = () => {
  const subject = subjectInput.value.trim();

  if (subject === "") {
    subjectError.textContent = "Subject is required!";
    setFieldState(subjectInput, false, true);
    return false;
  } else {
    subjectError.textContent = "";
    setFieldState(subjectInput, true);
    return true;
  }
};

// ----- Message validation -----
const validateMessage = () => {
  const message = messageInput.value.trim();

  if (message === "") {
    messageError.textContent = "Message is required!";
    setFieldState(messageInput, false, true);
    return false;
  }

  if (message.length < 10) {
    messageError.textContent = "Message must be at least 10 characters!";
    setFieldState(messageInput, false);
    return false;
  } else {
    messageError.textContent = "";
    setFieldState(messageInput, true);
    return true;
  }
};

// ===== REAL-TIME VALIDATION =====
// input typing করার সাথে সাথে validation run হবে
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
subjectInput.addEventListener("input", validateSubject);
messageInput.addEventListener("input", validateMessage);

// ===== FORM SUBMIT VALIDATION =====
form.addEventListener("submit", (e) => {
  e.preventDefault(); // 🚫 page reload বন্ধ

  // সব validation একসাথে check করা
  const isValid =
    validateName() && validateEmail() && validateSubject() && validateMessage();

  if (isValid) {
    // ===== show success message =====
    successMessage.classList.remove("hidden");
    successMessage.classList.add("opacity-0"); // fade-in জন্য শুরু opacity 0

    // ===== fade-in effect =====
    setTimeout(() => {
      successMessage.classList.remove("opacity-0");
      successMessage.classList.add("opacity-100");

      // ===== progress bar animation start =====
      progressBar.style.width = "100%"; // reset প্রথমে
      setTimeout(() => {
        progressBar.style.width = "0%"; // 2s এ fill কমতে থাকবে
      }, 50); // slight delay for smooth animation
    }, 10);

    // ===== hide after 2 seconds =====
    setTimeout(() => {
      // fade-out start
      successMessage.classList.add("opacity-0");
      successMessage.classList.remove("opacity-100");

      // progress bar reset
      progressBar.style.width = "100%";

      // fade-out animation শেষ হওয়ার পর completely hide
      setTimeout(() => {
        successMessage.classList.add("hidden");
      }, 500); // fade-out duration
    }, 2000);

    // ===== reset form =====
    form.reset();

    // ===== remove all borders =====
    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      input.classList.remove("border-red-500", "border-green-500");
    });
  }
});

// ===== typing করলে success hide =====
// user আবার input করলে toast hide হবে
form.addEventListener("input", () => {
  successMessage.classList.add("hidden");
});
