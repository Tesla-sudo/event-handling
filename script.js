// 🎉 Part 1: Event Handling

// Click event to display message
document.getElementById('showMessageBtn').addEventListener('click', () => {
  document.getElementById('messageOutput').textContent = "🎊 Button clicked!";
});

// 🎮 Part 2: Interactive Elements

// Light/Dark mode toggle
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Counter game
let count = 0;

document.getElementById('incrementBtn').addEventListener('click', () => {
  count++;
  document.getElementById('counter').textContent = count;
});

document.getElementById('resetBtn').addEventListener('click', () => {
  count = 0;
  document.getElementById('counter').textContent = count;
});

// 📋✅ Part 3: Form Validation

document.getElementById('signupForm').addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent form from submitting
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const feedback = document.getElementById('formFeedback');
  
  let errors = [];

  // Validate name
  if (name.length < 2) {
    errors.push("Name must be at least 2 characters long.");
  }

  // Validate email using regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.push("Please enter a valid email address.");
  }

  // Validate password
  if (password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }

  if (errors.length > 0) {
    feedback.className = 'error';
    feedback.textContent = errors.join(" ");
  } else {
    feedback.className = 'success';
    feedback.textContent = "✅ Form submitted successfully!";
    // Reset the form (optional)
    document.getElementById('signupForm').reset();
  }
});
