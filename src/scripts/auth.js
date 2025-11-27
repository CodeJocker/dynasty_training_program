// Authentication System with LocalStorage
// Save this as auth.js

class AuthSystem {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  init() {
    // Check if user is logged in
    this.checkAuthStatus();

    // Setup event listeners
    this.setupEventListeners();

    // Load saved form data if exists
    this.loadSavedFormData();
  }

  setupEventListeners() {
    // Form toggle buttons
    const showSignUpBtn = document.getElementById("showSignUp");
    const showSignInBtn = document.getElementById("showSignIn");

    if (showSignUpBtn) {
      showSignUpBtn.addEventListener("click", (e) => {
        e.preventDefault();
        this.toggleForms("signup");
      });
    }

    if (showSignInBtn) {
      showSignInBtn.addEventListener("click", (e) => {
        e.preventDefault();
        this.toggleForms("signin");
      });
    }

    // Sign In Form
    const signInForm = document.getElementById("signInFormElement");
    if (signInForm) {
      signInForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSignIn();
      });
    }

    // Sign Up Form
    const signUpForm = document.getElementById("signUpFormElement");
    if (signUpForm) {
      signUpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSignUp();
      });
    }

    // Contact Form
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleContactForm();
      });
    }

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href !== "#") {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }
      });
    });
  }

  toggleForms(formType) {
    const signInForm = document.getElementById("signInForm");
    const signUpForm = document.getElementById("signUpForm");

    if (formType === "signup") {
      signInForm.classList.add("hidden");
      signUpForm.classList.remove("hidden");
      signUpForm.classList.add("fade-in");
    } else {
      signUpForm.classList.add("hidden");
      signInForm.classList.remove("hidden");
      signInForm.classList.add("fade-in");
    }
  }

  handleSignIn() {
    const email = document.getElementById("signInEmail").value.trim();
    const password = document.getElementById("signInPassword").value;

    // Validate inputs
    if (!email || !password) {
      this.showToast("Please fill in all fields", "error");
      return;
    }

    if (!this.isValidEmail(email)) {
      this.showToast("Please enter a valid email address", "error");
      return;
    }

    // Get users from localStorage
    const users = this.getUsers();

    // Find user
    const user = users.find((u) => u.email === email);

    if (!user) {
      this.showToast("User not found. Please sign up first.", "error");
      return;
    }

    // Check password
    if (user.password !== password) {
      this.showToast("Incorrect password", "error");
      return;
    }

    // Login successful
    this.currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(user));

    this.showToast(`Welcome back, ${user.name}!`, "success");

    // Update UI
    setTimeout(() => {
      this.updateUIForLoggedInUser();
    }, 1500);
  }

  handleSignUp() {
    const name = document.getElementById("signUpName").value.trim();
    const email = document.getElementById("signUpEmail").value.trim();
    const password = document.getElementById("signUpPassword").value;
    const confirmPassword = document.getElementById(
      "signUpConfirmPassword"
    ).value;
    const acceptTerms = document.getElementById("acceptTerms").checked;

    // Validate inputs
    if (!name || !email || !password || !confirmPassword) {
      this.showToast("Please fill in all fields", "error");
      return;
    }

    if (!this.isValidEmail(email)) {
      this.showToast("Please enter a valid email address", "error");
      return;
    }

    if (password.length < 6) {
      this.showToast("Password must be at least 6 characters", "error");
      return;
    }

    if (password !== confirmPassword) {
      this.showToast("Passwords do not match", "error");
      return;
    }

    if (!acceptTerms) {
      this.showToast("Please accept the terms and conditions", "error");
      return;
    }

    // Check if user already exists
    const users = this.getUsers();
    const existingUser = users.find((u) => u.email === email);

    if (existingUser) {
      this.showToast("An account with this email already exists", "error");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: name,
      email: email,
      password: password, // In production, this should be hashed
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    // Save user
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Auto login
    this.currentUser = newUser;
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    this.showToast("Account created successfully!", "success");

    // Update UI
    setTimeout(() => {
      this.updateUIForLoggedInUser();
    }, 1500);
  }

  handleContactForm() {
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
      this.showToast("Please fill in all fields", "error");
      return;
    }

    if (!this.isValidEmail(email)) {
      this.showToast("Please enter a valid email address", "error");
      return;
    }

    // Save contact message to localStorage
    const contacts = JSON.parse(
      localStorage.getItem("contactMessages") || "[]"
    );
    contacts.push({
      id: Date.now().toString(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("contactMessages", JSON.stringify(contacts));

    this.showToast(
      "Message sent successfully! We'll get back to you soon.",
      "success"
    );

    // Clear form
    document.getElementById("contactForm").reset();
  }

  getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]");
  }

  checkAuthStatus() {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      this.currentUser = JSON.parse(currentUser);
      this.updateUIForLoggedInUser();
    }
  }

  updateUIForLoggedInUser() {
    const authLink = document.getElementById("authLink");
    if (authLink && this.currentUser) {
      authLink.textContent = this.currentUser.name;
      authLink.href = "#profile";

      // You can add a dropdown menu or profile page here
      authLink.addEventListener("click", (e) => {
        e.preventDefault();
        this.showUserProfile();
      });
    }
  }

  showUserProfile() {
    const modal = `
            <div id="profileModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 fade-in">
                <div class="bg-gray-900 rounded-2xl p-8 max-w-md w-full mx-4 border border-gray-700">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-2xl font-bold text-white">Profile</h3>
                        <button onclick="document.getElementById('profileModal').remove()" class="text-gray-400 hover:text-white">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    <div class="space-y-4">
                        <div class="bg-gray-800 p-4 rounded-lg">
                            <p class="text-gray-400 text-sm">Name</p>
                            <p class="text-white font-semibold">${
                              this.currentUser.name
                            }</p>
                        </div>
                        <div class="bg-gray-800 p-4 rounded-lg">
                            <p class="text-gray-400 text-sm">Email</p>
                            <p class="text-white font-semibold">${
                              this.currentUser.email
                            }</p>
                        </div>
                        <div class="bg-gray-800 p-4 rounded-lg">
                            <p class="text-gray-400 text-sm">Member Since</p>
                            <p class="text-white font-semibold">${new Date(
                              this.currentUser.createdAt
                            ).toLocaleDateString()}</p>
                        </div>
                        <button onclick="auth.logout()" class="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition">
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        `;
    document.body.insertAdjacentHTML("beforeend", modal);
  }

  logout() {
    localStorage.removeItem("currentUser");
    this.currentUser = null;
    this.showToast("Logged out successfully", "success");
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");
    const toastIcon = document.getElementById("toastIcon");

    toastMessage.textContent = message;

    // Set icon based on type
    if (type === "success") {
      toastIcon.innerHTML = `
                <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            `;
      toast.classList.add("border-green-500");
      toast.classList.remove("border-red-500");
    } else {
      toastIcon.innerHTML = `
                <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            `;
      toast.classList.add("border-red-500");
      toast.classList.remove("border-green-500");
    }

    toast.classList.remove("hidden");
    toast.style.transform = "translateX(0)";

    setTimeout(() => {
      toast.style.transform = "translateX(400px)";
      setTimeout(() => {
        toast.classList.add("hidden");
      }, 300);
    }, 3000);
  }

  loadSavedFormData() {
    // This could be used to pre-fill forms with saved data
    // For example, remembering the last email used
  }
}

// Initialize authentication system
const auth = new AuthSystem();

// Export for use in HTML
window.auth = auth;
