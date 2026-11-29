const gamesPage = "./games/"
const homePage = "../"

const gamesBtn = document.querySelectorAll(".redirect-games");
const homeBtn = document.querySelectorAll(".redirect-home");

gamesBtn.forEach((btn) => {
  btn.addEventListener('click', () => {
    window.location.href = gamesPage;
  });
});

homeBtn.forEach((btn) => {
  btn.addEventListener('click', () => {
    window.location.href = homePage;
  });
});