function renderNav() {
    const nav = document.getElementById("navAuth");
    if (localStorage.getItem("loggedIn")) {
        nav.innerHTML = `
      <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80"
           class="profile-pic me-2">
      <a href="bookings.html" class="btn btn-outline-light btn-sm me-2">Bookings</a>
      <a href="hotels.html" class="btn btn-outline-light btn-sm me-2">Hotels</a>
      <button onclick="logout()" class="btn btn-danger btn-sm">Logout</button>
    `;
    } else {
        nav.innerHTML = `
      <a href="login.html" class="btn btn-outline-light">Login</a>
      <a href="register.html" class="btn btn-warning ms-2">Register</a>
    `;
    }
}
renderNav();

function loginUser(e) {
    e.preventDefault();
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}
