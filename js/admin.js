
const ADMIN_UID = "tk8VAnpdafgKLDtxgo3Jlq6HtZX2";

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("adminLoginForm");
  const message = document.getElementById("loginMessage");

  if (!loginForm) return;

  // Check if an admin is already logged in
  auth.onAuthStateChanged((user) => {
    if (user && user.uid === ADMIN_UID) {
      window.location.href = "dashboard.html";
    }
  });

  // Admin login
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    message.textContent = "Checking login...";

    try {
      const result = await auth.signInWithEmailAndPassword(
        email,
        password
      );

      if (result.user.uid !== ADMIN_UID) {
        await auth.signOut();
        message.textContent = "Access denied. Admin only.";
        return;
      }

      message.textContent = "Login successful!";
      window.location.href = "dashboard.html";

    } catch (error) {
      console.error("Login Error:", error);
      message.textContent = "Login failed. Check your email and password.";
    }
  });
});

