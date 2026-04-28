// LOGIN MODAL
const modal = document.getElementById("loginModal");
const btn = document.getElementById("loginBtn");
const close = document.querySelector(".close");

btn.onclick = () => modal.style.display = "block";
close.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};