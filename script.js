// УКАЖИ ДАТУ ВАШЕГО ЗНАКОМСТВА ИЛИ ДРУГОЙ ВАЖНОЙ ДАТЫ.
// Формат: год, месяц (от 1 до 12), день, час, минута.
const startDate = new Date(2026, 10, 11, 0, 0);

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCounter() {
  const now = new Date();
  const difference = Math.max(0, now - startDate);
  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  daysEl.textContent = days;
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}
updateCounter();
setInterval(updateCounter, 1000);

// Плавное появление блоков при прокрутке.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

// Секретное послание.
const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");

secretButton.addEventListener("click", () => {
  secretMessage.classList.toggle("visible");
  secretButton.innerHTML = secretMessage.classList.contains("visible")
    ? "Спрятать послание <span>♡</span>"
    : "Открыть послание <span>↗</span>";
});

// Небольшие плавающие сердечки на фоне.
const heartsLayer = document.querySelector(".floating-hearts");
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 17) + "px";
  const duration = 9 + Math.random() * 8;
  heart.style.animationDuration = duration + "s";
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}
setInterval(createHeart, 1700);

document.getElementById("year").textContent = new Date().getFullYear();

// 30 сложных вопросов для настоящего XO.
const weekndQuestions = [
  {
    question: "Какой микстейп открыл трилогию, выпущенную The Weeknd в 2011 году?",
    answers: ["Thursday", "House of Balloons", "Echoes of Silence", "The Noise"],
    correct: 1,
    info: "House of Balloons вышел 21 марта 2011 года и стал первым релизом трилогии."
  },
  {
    question: "Какой из трёх микстейпов вышел последним в 2011 году?",
    answers: ["Thursday", "House of Balloons", "Echoes of Silence", "Trilogy"],
    correct: 2,
    info: "Echoes of Silence вышел в декабре 2011 года и завершил первую трилогию."
  },
  {
    question: "Какие три дополнительные песни появились в сборнике Trilogy?",
    answers: [
      "Twenty Eight, Valerie, Till Dawn",
      "The Zone, Rolling Stone, Montreal",
      "Wicked Games, The Morning, The Knowing",
      "Initiation, Outside, Next"
    ],
    correct: 0,
    info: "В Trilogy добавили Twenty Eight, Valerie и Till Dawn (Here Comes the Sun)."
  },
  {
    question: "Какой трек открывает House of Balloons?",
    answers: ["Wicked Games", "High for This", "The Morning", "What You Need"],
    correct: 1,
    info: "High for This — вступительная композиция микстейпа."
  },
  {
    question: "Какой трек Siouxsie and the Banshees использован в House of Balloons / Glass Table Girls?",
    answers: ["Cities in Dust", "Happy House", "Spellbound", "Hong Kong Garden"],
    correct: 1,
    info: "В композиции использованы элементы Happy House."
  },
  {
    question: "Какой трек Beach House использован в Loft Music?",
    answers: ["Myth", "Gila", "Space Song", "Lazuli"],
    correct: 1,
    info: "Loft Music содержит элементы Gila группы Beach House."
  },
  {
    question: "Какой трек Beach House использован в The Party & The After Party?",
    answers: ["Master of None", "Silver Soul", "Zebra", "Take Care"],
    correct: 0,
    info: "В композиции использованы элементы Master of None."
  },
  {
    question: "Какой трек Cocteau Twins использован в The Knowing?",
    answers: ["Heaven or Las Vegas", "Cherry-Coloured Funk", "Lorelei", "Iceblink Luck"],
    correct: 1,
    info: "The Knowing содержит элементы Cherry-Coloured Funk."
  },
  {
    question: "Какая французская песня использована в Montreal?",
    answers: ["La Javanaise", "Laisse tomber les filles", "Tous les garçons et les filles", "Comment te dire adieu"],
    correct: 1,
    info: "В Montreal использованы элементы Laisse tomber les filles в исполнении France Gall."
  },
  {
    question: "Чья композиция Patience использована в Initiation?",
    answers: ["Georgia Anne Muldrow", "Erykah Badu", "J Dilla", "Nina Simone"],
    correct: 0,
    info: "Initiation содержит элементы Patience Georgia Anne Muldrow."
  },
  {
    question: "Какой певец записал гостевой куплет для The Zone?",
    answers: ["Drake", "Juicy J", "Kendrick Lamar", "Future"],
    correct: 0,
    info: "The Zone — совместная работа The Weeknd и Drake."
  },
  {
    question: "Какой артист появляется на Same Old Song из Echoes of Silence?",
    answers: ["A$AP Rocky", "Juicy J", "Wiz Khalifa", "Tyler, The Creator"],
    correct: 1,
    info: "На Same Old Song появляется Juicy J."
  },
  {
    question: "Как называется кавер The Weeknd на песню Майкла Джексона из Echoes of Silence?",
    answers: ["Billie Jean", "Dirty Diana", "Human Nature", "Rock with You"],
    correct: 1,
    info: "D.D. — переосмысление Dirty Diana Майкла Джексона."
  },
  {
    question: "Какой трек Portishead использован в Belong to the World?",
    answers: ["Glory Box", "Roads", "Machine Gun", "Sour Times"],
    correct: 2,
    info: "В Belong to the World использованы элементы Machine Gun группы Portishead."
  },
  {
    question: "Какой трек Fox the Fox использован в Wanderlust?",
    answers: ["Precious Little Diamond", "Flirting and Showing", "Only You", "The Fox"],
    correct: 0,
    info: "Wanderlust использует элементы Precious Little Diamond."
  },
  {
    question: "Какой альбом стал первым студийным альбомом The Weeknd?",
    answers: ["Trilogy", "Kiss Land", "Beauty Behind the Madness", "Starboy"],
    correct: 1,
    info: "Kiss Land вышел в 2013 году и стал его дебютным студийным альбомом."
  },
  {
    question: "С кем The Weeknd записал Prisoner на Beauty Behind the Madness?",
    answers: ["Lana Del Rey", "Ariana Grande", "Sia", "Lorde"],
    correct: 0,
    info: "Prisoner — дуэт с Lana Del Rey."
  },
  {
    question: "Кто записал с The Weeknd песню Dark Times?",
    answers: ["Ed Sheeran", "Sam Smith", "Justin Timberlake", "Bruno Mars"],
    correct: 0,
    info: "Dark Times вошла в Beauty Behind the Madness и записана с Ed Sheeran."
  },
  {
    question: "Кто участвовал в создании заглавного трека Starboy?",
    answers: ["Daft Punk", "Justice", "Disclosure", "The Chemical Brothers"],
    correct: 0,
    info: "Starboy — совместная работа The Weeknd и Daft Punk."
  },
  {
    question: "Кто читает рэп на Sidewalks с альбома Starboy?",
    answers: ["Kendrick Lamar", "Travis Scott", "Future", "Drake"],
    correct: 0,
    info: "На Sidewalks звучит гостевой куплет Kendrick Lamar."
  },
  {
    question: "Кто участвует в Stargirl Interlude?",
    answers: ["Lana Del Rey", "FKA twigs", "SZA", "Halsey"],
    correct: 0,
    info: "Stargirl Interlude — короткая совместная композиция с Lana Del Rey."
  },
  {
    question: "Какой второй трек с альбома Starboy записан с Daft Punk?",
    answers: ["Secrets", "I Feel It Coming", "A Lonely Night", "Die for You"],
    correct: 1,
    info: "Daft Punk также участвовали в записи I Feel It Coming."
  },
  {
    question: "Какая песня открывает My Dear Melancholy,?",
    answers: ["Hurt You", "Try Me", "Call Out My Name", "Wasted Times"],
    correct: 2,
    info: "Call Out My Name — первый трек мини-альбома 2018 года."
  },
  {
    question: "С каким французским электронным музыкантом The Weeknd записал I Was Never There?",
    answers: ["Gesaffelstein", "Kavinsky", "Madeon", "David Guetta"],
    correct: 0,
    info: "I Was Never There и Hurt You записаны при участии Gesaffelstein."
  },
  {
    question: "В каком году вышел After Hours?",
    answers: ["2018", "2019", "2020", "2021"],
    correct: 2,
    info: "Четвёртый студийный альбом After Hours вышел в марте 2020 года."
  },
  {
    question: "Какой трек открывает альбом After Hours?",
    answers: ["Alone Again", "Too Late", "Hardest To Love", "Faith"],
    correct: 0,
    info: "Alone Again — первая композиция After Hours."
  },
  {
    question: "Кто произносит монолог A Tale by Quincy на Dawn FM?",
    answers: ["Jim Carrey", "Quincy Jones", "Tyler, The Creator", "The Weeknd"],
    correct: 1,
    info: "A Tale by Quincy — spoken-word фрагмент с участием Quincy Jones."
  },
  {
    question: "Кто читает заключительный монолог Phantom Regret by Jim?",
    answers: ["Quincy Jones", "Jim Carrey", "Morgan Freeman", "Abel Tesfaye"],
    correct: 1,
    info: "Jim Carrey озвучивает заключительный монолог Dawn FM."
  },
  {
    question: "Кто появляется вместе с The Weeknd в Here We Go... Again?",
    answers: ["Tyler, The Creator", "Lil Wayne", "Kendrick Lamar", "Playboi Carti"],
    correct: 0,
    info: "Here We Go... Again — совместная композиция с Tyler, The Creator."
  },
  {
    question: "Как называется альбом, выпущенный в 2025 году и завершающий трилогию After Hours — Dawn FM?",
    answers: ["Hurry Up Tomorrow", "The Highlights", "My Dear Melancholy,", "The Idol, Vol. 1"],
    correct: 0,
    info: "Hurry Up Tomorrow вышел в 2025 году и завершил альбомную трилогию."
  }
];

// Логика викторины.
const quizCard = document.getElementById("quizCard");

if (quizCard) {
  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  const questionElement = document.getElementById("quizQuestion");
  const answersElement = document.getElementById("quizAnswers");
  const feedbackElement = document.getElementById("quizFeedback");
  const nextButton = document.getElementById("quizNext");
  const resultElement = document.getElementById("quizResult");
  const progressElement = document.getElementById("quizProgress");
  const scoreElement = document.getElementById("quizScore");
  const progressBar = document.getElementById("quizProgressBar");
  const totalQuestions = weekndQuestions.length;

  function showQuestion() {
    answered = false;
    const q = weekndQuestions[currentQuestion];

    progressElement.textContent =
      `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${totalQuestions}`;
    scoreElement.textContent = `SCORE: ${score}`;
    progressBar.style.width = `${(currentQuestion / totalQuestions) * 100}%`;

    questionElement.textContent = q.question;
    feedbackElement.textContent = "";
    answersElement.innerHTML = "";
    nextButton.hidden = true;

    q.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "quiz-answer";
      button.type = "button";
      button.textContent = answer;

      button.addEventListener("click", () => {
        if (answered) return;
        answered = true;

        const isCorrect = index === q.correct;
        if (isCorrect) {
          score++;
          button.classList.add("correct");
          feedbackElement.textContent = "Верно. " + q.info;
        } else {
          button.classList.add("wrong");
          answersElement.children[q.correct].classList.add("correct");
          feedbackElement.textContent = "Не совсем. " + q.info;
        }

        [...answersElement.children].forEach((answerButton) => {
          answerButton.disabled = true;
        });

        scoreElement.textContent = `SCORE: ${score}`;
        nextButton.textContent =
          currentQuestion === totalQuestions - 1
            ? "Узнать результат ♡"
            : "Следующий вопрос ↗";
        nextButton.hidden = false;
      });

      answersElement.appendChild(button);
    });
  }

  function showResult() {
    quizCard.hidden = true;
    resultElement.hidden = false;
    progressBar.style.width = "100%";

    const title = document.getElementById("quizResultTitle");
    const resultText = document.getElementById("quizResultText");

    if (score === totalQuestions) {
      title.textContent = "THE LEGEND ♛";
      resultText.textContent = `30 из 30. Безупречно. Ты настоящий XO — Абель бы оценил!`;
    } else if (score >= 22) {
      title.textContent = "AFTER HOURS SOUL";
      resultText.textContent = `${score} из 30. Очень сильный результат. Ты знаешь не только хиты, но и детали вселенной The Weeknd.`;
    } else if (score >= 14) {
      title.textContent = "XO IN THE MAKING";
      resultText.textContent = `${score} из 30. Ты хорошо ориентируешься в его музыке, но некоторые тайны ещё впереди.`;
    } else {
      title.textContent = "THE BEGINNING";
      resultText.textContent = `${score} из 30. Это только начало. Кажется, впереди много ночей с музыкой The Weeknd.`;
    }
  }

  nextButton.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < totalQuestions) {
      showQuestion();
    } else {
      showResult();
    }
  });

  document.getElementById("quizRestart").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    resultElement.hidden = true;
    quizCard.hidden = false;
    showQuestion();
    quizCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  showQuestion();
}
