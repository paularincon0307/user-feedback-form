// Select main elements from the DOM
const feedbackForm = document.querySelector("#feedback-form");
const formSection = document.querySelector("#form-section");
const feedbackDisplay = document.querySelector("#feedback-display");

const nameInput = document.querySelector("#user-name");
const emailInput = document.querySelector("#user-email");
const commentsInput = document.querySelector("#user-comments");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const commentsError = document.querySelector("#comments-error");

const charCount = document.querySelector("#char-count");
const tooltip = document.querySelector("#tooltip");

// Event delegation for input fields inside the form
feedbackForm.addEventListener("input", function (event) {
  event.stopPropagation();

  if (event.target.id === "user-comments") {
    const characterTotal = event.target.value.length;
    charCount.textContent = `Characters: ${characterTotal}`;
  }
});

// Event delegation for mouseover tooltips
feedbackForm.addEventListener("mouseover", function (event) {
  event.stopPropagation();

  if (event.target.matches("input, textarea")) {
    const message = event.target.dataset.tooltip;

    tooltip.textContent = message;
    tooltip.classList.remove("hidden");

    event.target.parentElement.appendChild(tooltip);
  }
});

// Event delegation for mouseout tooltips
feedbackForm.addEventListener("mouseout", function (event) {
  event.stopPropagation();

  if (event.target.matches("input, textarea")) {
    tooltip.classList.add("hidden");
  }
});

// Prevent form events from bubbling into the background section
formSection.addEventListener("click", function (event) {
  event.stopPropagation();
});

// Background click event
document.body.addEventListener("click", function () {
  console.log("Background was clicked, but form clicks are protected with stopPropagation().");
});

// Form submission event
feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();
  event.stopPropagation();

  clearValidationMessages();

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const commentsValue = commentsInput.value.trim();

  let formIsValid = true;

  if (nameValue === "") {
    nameError.textContent = "Please enter your name.";
    formIsValid = false;
  }

  if (emailValue === "") {
    emailError.textContent = "Please enter your email.";
    formIsValid = false;
  }

  if (commentsValue === "") {
    commentsError.textContent = "Please enter your comments.";
    formIsValid = false;
  }

  if (formIsValid) {
    appendFeedback(nameValue, emailValue, commentsValue);
    feedbackForm.reset();
    charCount.textContent = "Characters: 0";
  }
});

// Function to clear previous validation messages
function clearValidationMessages() {
  nameError.textContent = "";
  emailError.textContent = "";
  commentsError.textContent = "";
}

// Function to dynamically append feedback entries
function appendFeedback(name, email, comments) {
  const feedbackEntry = document.createElement("div");
  feedbackEntry.classList.add("feedback-entry");

  const feedbackName = document.createElement("h3");
  feedbackName.textContent = name;

  const feedbackEmail = document.createElement("p");
  feedbackEmail.textContent = `Email: ${email}`;

  const feedbackComments = document.createElement("p");
  feedbackComments.textContent = comments;

  feedbackEntry.appendChild(feedbackName);
  feedbackEntry.appendChild(feedbackEmail);
  feedbackEntry.appendChild(feedbackComments);

  feedbackDisplay.appendChild(feedbackEntry);
}
