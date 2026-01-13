const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const card = document.getElementById("card");

noBtn.addEventListener("mouseenter", () => {
  const x = (Math.random() * 400) - 100; 
  const y = (Math.random() * 320) - 50;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

yesBtn.addEventListener("click", () => {
  card.innerHTML = `
    <h2 class="h2">Кохана моя, сьогодні минає рівно чотири місяці, відколи наші шляхи стали одним.
З тих пір моє серце навчилося любити глибше, а душа — рости швидше, ніж будь-коли раніше.
Ти надихнула мене ставати кращим, бачити світ інакше й відчувати його всією глибиною.
Дякую тобі за кожен день поруч, за кожен урок і за вибір бути зі мною.
Я вдячний за нас — і за майбутнє, яке ми ще напишемо разом.</h2>
    <img src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" width="400">
  `;
});
