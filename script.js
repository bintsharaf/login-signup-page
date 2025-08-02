const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginSwitch = document.getElementById("loginSwitch");
const signupSwitch = document.getElementById("signupSwitch");

function showLoginForm() {
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
    loginSwitch.classList.add("active");
    signupSwitch.classList.remove("active");
}
function showSignupForm() {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
    signupSwitch.classList.add("active");
    loginSwitch.classList.remove("active");
}
function handleLoginSubmit(e) {
    e.preventDefault();
    alert("Logged in successfully!");
}
function handleSignupSubmit(e) {
    e.preventDefault();
    alert("Signed up successfully!");
}
//assigning event handler
loginSwitch.onclick = showLoginForm;
signupSwitch.onclick = showSignupForm;
loginForm.onsubmit = handleLoginSubmit;
signupForm.onsubmit =handleSignupSubmit;
