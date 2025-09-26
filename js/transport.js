// Hide intro after 2.5 seconds
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
  }, 2500);
  console.log("Transport page ready!");
});
