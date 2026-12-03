"use strict";

const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const addressInput = document.getElementById("address");
const customJobInput = document.getElementById("customJob");
const isEmployedInput = document.getElementById("isEmployed");
const jobListField = document.getElementById("jobListField");
const jobSelect = document.getElementById("jobList");
const addJobButton = document.getElementById("addJob");

const nameError = document.getElementById("nameError");
const ageError = document.getElementById("ageError");
const addressError = document.getElementById("addressError");
const customJobError = document.getElementById("customJobError");
const jobError = document.getElementById("jobError");
const customJobStatus = document.getElementById("customJobStatus");
const formError = document.getElementById("formError");
const successMessage = document.getElementById("successMessage");

const summaryName = document.getElementById("summaryName");
const summaryAge = document.getElementById("summaryAge");
const summaryAddress = document.getElementById("summaryAddress");
const summaryEmployed = document.getElementById("summaryEmployed");
const summaryJob = document.getElementById("summaryJob");
const summaryCustom = document.getElementById("summaryCustom");
const summaryCustomRow = document.getElementById("summaryCustomRow");

const jobs = ["Web Developer", "Software Engineer", "IT Specialist"];

function isPureNumber(value) {
  return /^-?\d+(\.\d+)?$/.test(value.trim());
}

function isValidText(value) {
  const trimmed = value.trim();
  return trimmed.length > 0 && !isPureNumber(trimmed);
}

function setError(input, errorElement, message) {
  errorElement.textContent = message;
  errorElement.hidden = false;
  input.setAttribute("aria-invalid", "true");
  input.setAttribute("aria-describedby", errorElement.id);
}

function clearError(input, errorElement) {
  errorElement.textContent = "";
  errorElement.hidden = true;
  input.removeAttribute("aria-invalid");
}

function setStatus(message) {
  customJobStatus.textContent = message;
}

function hideSuccess() {
  successMessage.hidden = true;
  formError.hidden = true;
}

function validateName() {
  if (isValidText(nameInput.value)) {
    clearError(nameInput, nameError);
    return true;
  }
  setError(nameInput, nameError, "Must be a string.");
  return false;
}

function validateAge() {
  const raw = ageInput.value.trim();

  if (raw === "" || !isPureNumber(raw)) {
    setError(ageInput, ageError, "Must be a number.");
    return false;
  }

  if (Number(raw) < 18) {
    setError(ageInput, ageError, "Must be 18 years of age and above.");
    return false;
  }

  clearError(ageInput, ageError);
  return true;
}

function validateAddress() {
  if (isValidText(addressInput.value)) {
    clearError(addressInput, addressError);
    return true;
  }
  setError(addressInput, addressError, "Must be a string.");
  return false;
}

function validateCustomJob(required) {
  const raw = customJobInput.value;
  const trimmed = raw.trim();

  if (trimmed === "") {
    clearError(customJobInput, customJobError);
    return !required;
  }

  if (!isValidText(trimmed)) {
    setError(customJobInput, customJobError, "Must be a string.");
    return false;
  }

  clearError(customJobInput, customJobError);
  return true;
}

function validateJobSelection() {
  if (!isEmployedInput.checked) {
    clearError(jobSelect, jobError);
    return true;
  }

  if (!jobSelect.value) {
    setError(jobSelect, jobError, "Must be a string.");
    return false;
  }

  clearError(jobSelect, jobError);
  return true;
}

function validateForm() {
  const nameOk = validateName();
  const ageOk = validateAge();
  const addressOk = validateAddress();
  const customOk = validateCustomJob(false);
  const jobOk = validateJobSelection();
  return nameOk && ageOk && addressOk && customOk && jobOk;
}

function renderJobs(preferredValue) {
  const selected = preferredValue || jobSelect.value;
  jobSelect.replaceChildren();

  jobs.forEach((job) => {
    const option = document.createElement("option");
    option.value = job;
    option.textContent = job;
    jobSelect.appendChild(option);
  });

  if (jobs.includes(selected)) {
    jobSelect.value = selected;
  }
}

function hasJob(title) {
  const key = title.trim().toLowerCase();
  return jobs.some((job) => job.trim().toLowerCase() === key);
}

function syncJobListVisibility() {
  jobListField.hidden = !isEmployedInput.checked;
  if (!isEmployedInput.checked) {
    clearError(jobSelect, jobError);
  }
}

function addJob() {
  const title = customJobInput.value.trim();

  if (title === "") {
    clearError(customJobInput, customJobError);
    setStatus("Enter a job title.");
    customJobInput.focus();
    return;
  }

  if (!isValidText(title)) {
    setError(customJobInput, customJobError, "Must be a string.");
    setStatus("");
    customJobInput.focus();
    return;
  }

  if (hasJob(title)) {
    clearError(customJobInput, customJobError);
    setStatus("That job is already in the list.");
    customJobInput.focus();
    return;
  }

  jobs.push(title);
  renderJobs(title);
  customJobInput.value = "";
  clearError(customJobInput, customJobError);
  setStatus('"' + title + '" was added to the list.');
  hideSuccess();
}

function showSuccess() {
  summaryName.textContent = nameInput.value.trim();
  summaryAge.textContent = ageInput.value.trim();
  summaryAddress.textContent = addressInput.value.trim();
  summaryEmployed.textContent = isEmployedInput.checked ? "Yes" : "No";
  summaryJob.textContent = isEmployedInput.checked ? jobSelect.value : "Not employed";

  const customValue = customJobInput.value.trim();
  if (customValue) {
    summaryCustom.textContent = customValue;
    summaryCustomRow.hidden = false;
  } else {
    summaryCustom.textContent = "";
    summaryCustomRow.hidden = true;
  }

  formError.hidden = true;
  successMessage.hidden = false;
  successMessage.scrollIntoView({ behavior: "smooth", block: "start" });
}

nameInput.addEventListener("input", () => {
  hideSuccess();
  validateName();
});

ageInput.addEventListener("input", () => {
  hideSuccess();
  validateAge();
});

addressInput.addEventListener("input", () => {
  hideSuccess();
  validateAddress();
});

customJobInput.addEventListener("input", () => {
  hideSuccess();
  setStatus("");
  if (customJobInput.value.trim() === "") {
    clearError(customJobInput, customJobError);
    return;
  }
  validateCustomJob(false);
});

customJobInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addJob();
  }
});

isEmployedInput.addEventListener("change", () => {
  hideSuccess();
  syncJobListVisibility();
});

addJobButton.addEventListener("click", addJob);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.hidden = true;

  if (!validateForm()) {
    hideSuccess();
    formError.hidden = false;
    const firstInvalid = form.querySelector("[aria-invalid='true']");
    if (firstInvalid) {
      firstInvalid.focus();
    }
    return;
  }

  showSuccess();
});

renderJobs("Web Developer");
syncJobListVisibility();
