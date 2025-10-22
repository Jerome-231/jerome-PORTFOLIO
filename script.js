document.getElementById("year").textContent = new Date().getFullYear();

const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const mTitle = document.getElementById("modal-title");
const mDesc = document.getElementById("modal-desc");
const mImg = document.getElementById("modal-img");
const mDownload = document.getElementById("modal-download");

cards.forEach(card => {
  card.addEventListener("click", () => {
    mTitle.textContent = card.dataset.title;
    mDesc.textContent = card.dataset.desc;
    mImg.src = card.dataset.image;
    mDownload.href = card.dataset.image;
    modal.classList.add("open");
  });
});

function closeModal() {
  modal.classList.remove("open");
}

modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

function sendForm(e) {
  e.preventDefault();
  const f = e.target;
  const data = {
    name: f.name.value,
    email: f.email.value,
    subject: f.subject.value,
    message: f.message.value
  };
  alert("Message ready to send:\n\n" + JSON.stringify(data, null, 2));
  f.reset();
}

const navToggle = document.querySelector(".nav-toggle");
navToggle.addEventListener("click", () => {
  const nav = document.querySelector("nav");
  nav.style.display = nav.style.display === "flex" ? "" : "flex";
});
