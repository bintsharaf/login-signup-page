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
function ShowSignupForm() {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
    signupSwitch.classList.add("active");
    loginSwitch.classList.remove("active");
    
}
//assigning event handler
login