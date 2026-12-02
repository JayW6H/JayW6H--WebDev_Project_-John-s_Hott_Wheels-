function validateForm(event) {
  event.preventDefault(); // Stop page reload

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const reason = document.getElementById("reason").value;
  const message = document.getElementById("message").value.trim();

  if (firstName === "" || lastName === "" || email === "" || message === "") {
    alert("Please fill in your first name, last name, email, and message.");
    return;
  }

  // Check if firstName or lastName contains any number (0-9)
  const hasNumber = /\d/;
  if (hasNumber.test(firstName) || hasNumber.test(lastName)) {
    alert("First name and last name cannot contain numbers.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  alert("Thank you! Your message has been sent.");
  console.log({ firstName, lastName, email, reason, message });
  document.getElementById("contactForm").reset();
}