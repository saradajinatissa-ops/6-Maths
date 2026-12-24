const topics = [
  {
    id: "operations",
    title: "මූලික ක්‍රියා",
    subtitle: "එකතු කිරීම හා අඩු කිරීම",
    icon: "➕",
    lesson: "එකතු කිරීමෙන් සංඛ්‍යා දෙකක් හෝ කිහිපයක් එකට එකතු කරමු. අඩු කිරීමෙන් එක් සංඛ්‍යාවකින් තවත් සංඛ්‍යාවක් ඉවත් කරමු.",
    example: "උදාහරණය: 245 + 132 = 377  ·  500 − 275 = 225",
    makeQuestion: () => {
      const a = randomInt(20, 200);
      const b = randomInt(10, 100);
      const add = Math.random() > 0.5;
      return { text: `${a} ${add ? "+" : "−"} ${b} = ?`, answer: add ? a + b : a - b };
    }
  },
  {
    id: "multiplication",
    title: "ගුණ කිරීම",
    subtitle: "කණ්ඩායම් සමානව එකතු කිරීම",
    icon: "✖️",
    lesson: "ගුණ කිරීම කියන්නේ එකම සංඛ්‍යාව නැවත නැවත එකතු කිරීමයි. 4 × 3 කියන්නේ 4 තුන් වරක් එකතු කිරීමයි.",
    example: "උදාහරණය: 4 × 3 = 4 + 4 + 4 = 12",
    makeQuestion: () => {
      const a = randomInt(2, 12);
      const b = randomInt(2, 12);
      return { text: `${a} × ${b} = ?`, answer: a * b };
    }
  },
  {
    id: "fractions",
    title: "භාග",
    subtitle: "සම්පූර්ණයක කොටස්",
    icon: "½",
    lesson: "සම්පූර්ණයක් සමාන කොටස්වලට බෙදූ විට එක් කොටසක් භාගයකින් දැක්විය හැකියි. ඉහළ සංඛ්‍යාව ලවයත් පහළ සංඛ්‍යාව හරයත් වේ.",
    example: "උදාහරණය: පීසා එකක් සමාන කොටස් 4කට බෙදුවොත්, එක් කොටසක් ¼ යි.",
    makeQuestion: () => {
      const denominator = randomInt(2, 10);
      const numerator = randomInt(1, denominator - 1);
      return { text: `${numerator} ÷ ${denominator} දශමයක් ලෙස කීයද?`, answer: numerator / denominator };
    }
  },
  {
    id: "shapes",
    title: "හැඩතල හා පරිමිතිය",
    subtitle: "දිග, පළල සහ වට දිග",
    icon: "🔺",
    lesson: "සෘජුකෝණාස්‍රයක පරිමිතිය සොයන්න එහි පැති හතරේ දිග එකතු කරන්න. දිග × පළල මඟින් වර්ගඵලය සොයාගන්න පුළුවන්.",
    example: "උදාහරණය: දිග 5 cm සහ පළල 3 cm නම්, පරිමිතිය = 5 + 3 + 5 + 3 = 16 cm.",
    makeQuestion: () => {
      const length = randomInt(3, 12);
      const width = randomInt(2, 10);
      return { text: `දිග ${length} cm හා පළල ${width} cm සෘජුකෝණාස්‍රයක පරිමිතිය කීයද?`, answer: 2 * (length + width) };
    }
  }
];

const topicList = document.querySelector("#topic-list");
const lessonPanel = document.querySelector("#lesson-panel");
const practicePanel = document.querySelector("#practice-panel");
const answerInput = document.querySelector("#answer-input");
const feedback = document.querySelector("#answer-feedback");
const installButton = document.querySelector("#install-button");
let selectedTopic;
let currentQuestion;
let questionNumber = 0;
let sessionScore = 0;
let installPrompt;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function renderTopics() {
  for (const topic of topics) {
    const button = document.createElement("button");
    button.className = "topic-card";
    button.type = "button";
    button.innerHTML = `<span class="topic-emoji" aria-hidden="true">${topic.icon}</span><span><strong>${topic.title}</strong><small>${topic.subtitle}</small></span>`;
    button.addEventListener("click", () => showLesson(topic));
    topicList.append(button);
  }
}

function showLesson(topic) {
  selectedTopic = topic;
  document.querySelector("#lesson-title").textContent = topic.title;
  document.querySelector("#lesson-copy").textContent = topic.lesson;
  document.querySelector("#lesson-example").textContent = topic.example;
  lessonPanel.hidden = false;
  practicePanel.hidden = true;
  lessonPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function askQuestion() {
  currentQuestion = selectedTopic.makeQuestion();
  document.querySelector("#practice-title").textContent = selectedTopic.title;
  document.querySelector("#question-count").textContent = `ප්‍රශ්නය ${questionNumber + 1} / 5`;
  document.querySelector("#question-text").textContent = currentQuestion.text;
  answerInput.value = "";
  answerInput.disabled = false;
  document.querySelector("#answer-form button").disabled = false;
  feedback.textContent = "";
  feedback.className = "feedback";
  document.querySelector("#next-question").hidden = true;
  answerInput.focus({ preventScroll: true });
}

function startPractice() {
  questionNumber = 0;
  sessionScore = 0;
  document.querySelector("#answer-form").hidden = false;
  practicePanel.hidden = false;
  askQuestion();
  practicePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function readScore() {
  try {
    const score = Number(localStorage.getItem("six-maths-score") || 0);
    return Number.isFinite(score) && score >= 0 ? score : 0;
  } catch (error) {
    console.warn("Could not read saved score.", error);
    return 0;
  }
}

function updateScore(points) {
  const score = readScore() + points;
  document.querySelector("#total-score").textContent = String(score);
  try {
    localStorage.setItem("six-maths-score", String(score));
  } catch (error) {
    console.warn("Could not save score on this device.", error);
    feedback.textContent = "ලකුණු මේ වාරයට පමණක් ගණනය වේ; උපාංගයේ සුරැකීමට නොහැකි වුණා.";
  }
}

document.querySelector("#total-score").textContent = String(readScore());
renderTopics();
document.querySelector("#close-lesson").addEventListener("click", () => {
  lessonPanel.hidden = true;
  practicePanel.hidden = true;
});
document.querySelector("#start-practice").addEventListener("click", startPractice);

document.querySelector("#answer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = Number(answerInput.value.trim());
  if (!Number.isFinite(value)) {
    feedback.textContent = "කරුණාකර වලංගු සංඛ්‍යාවක් ඇතුළත් කරන්න.";
    feedback.className = "feedback incorrect";
    return;
  }
  answerInput.disabled = true;
  document.querySelector("#answer-form button").disabled = true;
  if (Math.abs(value - currentQuestion.answer) < 0.000001) {
    sessionScore += 10;
    feedback.textContent = "හරිම හරි! +10 ලකුණු 🎉";
    feedback.className = "feedback correct";
    updateScore(10);
  } else {
    feedback.textContent = `ඒ පිළිතුර හරි නැහැ. නිවැරදි පිළිතුර ${currentQuestion.answer} යි.`;
    feedback.className = "feedback incorrect";
  }
  document.querySelector("#next-question").textContent = questionNumber === 4 ? "ප්‍රතිඵල බලන්න" : "ඊළඟ ප්‍රශ්නය →";
  document.querySelector("#next-question").hidden = false;
});

document.querySelector("#next-question").addEventListener("click", () => {
  questionNumber += 1;
  if (questionNumber >= 5) {
    document.querySelector("#question-count").textContent = "අභ්‍යාසය අවසන්";
    document.querySelector("#question-text").textContent = `ඔබ ලකුණු ${sessionScore}ක් ලබාගත්තා! තවත් වාරයක් උත්සාහ කරන්න.`;
    document.querySelector("#answer-form").hidden = true;
    document.querySelector("#next-question").hidden = true;
    return;
  }
  askQuestion();
});

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);
function updateConnectionStatus() {
  const status = document.querySelector("#connection-status");
  status.textContent = navigator.onLine ? "සම්බන්ධයි" : "ඔෆ්ලයින් — භාවිතයට සූදානම්";
  status.classList.toggle("offline", !navigator.onLine);
}
updateConnectionStatus();

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null;
  installButton.hidden = true;
});
window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  installPrompt = null;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed.", error);
    });
  });
}
