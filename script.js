const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach(el => observer.observe(el));

const sourceRows = document.querySelectorAll(".source-row");
const pipes = document.querySelectorAll(".pipe");
const outcomeCards = document.querySelectorAll(".outcome-card");

const pathToOutput = {
  edc: "edc",
  ctms: "ctms",
  etmf: "regulatory",
  safety: "safety",
  quality: "safety",
  regulatory: "regulatory"
};

sourceRows.forEach(row => {
  row.addEventListener("mouseenter", () => activatePath(row.dataset.path));
  row.addEventListener("focus", () => activatePath(row.dataset.path));
});

function activatePath(path) {
  sourceRows.forEach(row => row.classList.toggle("active", row.dataset.path === path));
  pipes.forEach(pipe => pipe.classList.toggle("active", pipe.dataset.pipe === path));

  const output = pathToOutput[path] || path;
  outcomeCards.forEach(card => {
    card.classList.toggle("active", card.dataset.output === output);
  });
}
