const ADMIN_USERNAME = "sianadmin";
const ADMIN_PASSWORD = "SecurePass123";

// Preloader
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none";
  }, 2500);
});

// Session check
if(sessionStorage.getItem("loggedIn")){
  document.getElementById("login-container").style.display="none";
  document.getElementById("dashboard-container").classList.remove("hidden");
}

// Login
const loginBtn=document.getElementById("login-btn");
loginBtn.addEventListener("click",()=>{
  const username=document.getElementById("username").value;
  const password=document.getElementById("password").value;
  const loginMsg=document.getElementById("login-msg");
  if(username===ADMIN_USERNAME && password===ADMIN_PASSWORD){
    sessionStorage.setItem("loggedIn","true");
    document.getElementById("login-container").style.display="none";
    document.getElementById("dashboard-container").classList.remove("hidden");
  }else{
    loginMsg.textContent="Incorrect username or password!";
  }
});

// Logout
const logoutBtn=document.getElementById("logout-btn");
logoutBtn.addEventListener("click",()=>{
  sessionStorage.removeItem("loggedIn");
  document.getElementById("dashboard-container").classList.add("hidden");
  document.getElementById("login-container").style.display="block";
});

// Mock DB placeholders
document.getElementById("services-card").textContent="Services: 5";
document.getElementById("images-card").textContent="Images: 10";
document.getElementById("messages-card").textContent="Messages: 3";

// Future: AJAX / API calls can replace these numbers with live DB data