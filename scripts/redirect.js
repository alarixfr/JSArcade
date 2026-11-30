const gamesPage = "./games/"
const homePage = "../"
const githubURL = "https://github.com/alarixfr/JSArcade.git";

const gamesBtn = document.querySelectorAll(".redirect-games");
const homeBtn = document.querySelectorAll(".redirect-home");
const githubBtn = document.querySelectorAll(".redirect-github");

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

githubBtn.forEach((btn) => {
  btn.addEventListener('click', () => {
    window.location.href = githubURL;
  });
});