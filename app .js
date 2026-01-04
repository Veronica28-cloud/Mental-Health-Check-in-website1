alert("JavaScript loaded");
// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBew5qViWn9n5op7PvmqCeMfjjuA58JsbI",
  authDomain: "mental-health-checkin-749fa.firebaseapp.com",
  projectId: "mental-health-checkin-749fa",
  storageBucket: "mental-health-checkin-749fa.firebasestorage.app",
  messagingSenderId: "858201034356",
  appId: "1:858201034356:web:f6017efff409fbce7c0b21"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase services
const auth = firebase.auth();
const db = firebase.firestore();
// SIGN UP
function signUp() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("Signup successful 🎉");
      document.getElementById("auth").style.display = "none";
      document.getElementById("moodSection").style.display = "block";
loadMoodHistory();
    })
    .catch(error => {
      alert(error.message);
    });
}

// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("Login successful ✅");
      document.getElementById("auth").style.display = "none";
      document.getElementById("moodSection").style.display = "block";
loadMoodHistory();
    })
    .catch(error => {
      alert(error.message);
    });
}

function saveMood() {
  const mood = document.getElementById("mood").value;
  const user = auth.currentUser;

  if (!mood) {
    alert("Please select a mood");
    return;
  }
if(!user){
alert("Please login first");
return;
}

  db.collection("moods").add({
    uid: user.uid,
    mood: mood,
    time: new Date()
  })
  .then(() => {
    alert("Mood saved 😊");
 const response = getAIResponse(mood);
  document.getElementById("aiResponse").innerText = response;
showMoodTips(mood);

loadMoodHistory();
  })
  .catch((error) => {
    alert(error.message);
  });
}
function loadMoodHistory() {
  const user = auth.currentUser;
  if (!user) return;

  db.collection("moods")
    .where("uid", "==", user.uid)
    .orderBy("time", "desc")
    .limit(5)
    .get()
    .then(snapshot => {
      const list = document.getElementById("moodHistory");
      list.innerHTML = "";
const moods = [];
      snapshot.forEach(doc => {
const mood = doc.data().mood;
moods.push(mood);
        const li = document.createElement("li");
        li.textContent = doc.data().mood;
        list.appendChild(li);
      });
drawMoodChart(moods);
});
}
let moodChart;

function drawMoodChart(moods) {
  const ctx = document.getElementById("moodChart").getContext("2d");

  if (moodChart) {
    moodChart.destroy();
  }

  moodChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: moods.map((_, i) => `Entry ${i + 1}`),
      datasets: [{
        label: "Mood Level",
        data: moods.map(m => moodToNumber(m)),
      }]
    }
  });
}

function getAIResponse(mood) {
  if (mood === "Happy") {
    return "That's wonderful!! 💛 Keep doing what makes you smile! Always be this way...It makes good hormones too";
  }
  if (mood === "Okay") {
    return "It's okay to feel neutral. Take a moment to breathe 🌿u always have me if u need!";
  }
  if (mood === "Sad") {
    return "I'm sorry you're feeling sad 💙 You're not alone just a little lone....but I am here if u wanna talk...";
  }
  if (mood === "Anxious") {
    return "Anxiety can be tough. Try slow breathing for 1 minute 🫶 and eat some comfort food....The way to a calm heart and mind is YUMMY FOOD";
  }
  if (mood === "Angry") {
    return "Anger is valid. Step back, breathe, and give yourself space 🌊,I am here if u want to share how u feel, lets talk your feeling out!!";
  }
}
function moodToNumber(mood) {
  if (mood === "Happy") return 5;
  if (mood === "Okay") return 3;
  if (mood === "Sad") return 2;
  if (mood === "Anxious") return 1;
  if (mood === "Angry") return 4;
  return 0;
}

function saveTrustedContact() {
  const name = document.getElementById("trustedName").value;
  const number = document.getElementById("trustedNumber").value;

  if (!name || !number) {
    alert("Please fill both fields");
    return;
  }

  document.getElementById("savedContact").innerText =
    `🚨 Trusted Contact Saved: ${name} (${number})`;
}
function talkToAI() {
  const msg = document.getElementById("userMessage").value.toLowerCase();
  let response = "";

  if (msg.includes("sad") || msg.includes("depressed")) {
    response = "I'm really sorry you're feeling this way 💙 You're not alone. Want to talk more?";
  } else if (msg.includes("anxious") || msg.includes("panic")) {
    response = "Take a slow breath with me 🌿 Inhale… exhale… I'm here.";
  } else if (msg.includes("lonely")) {
    response = "Loneliness can hurt deeply. I'm really glad you reached out 💛";
  } else {
    response = "Thank you for sharing. Your feelings matter, and I'm listening 🫶";
  }

  document.getElementById("aiChatResponse").innerText = response;
}
function sendAlert() {
  alert("Emergency alert triggered 🚨 Please contact your trusted person or helpline immediately.");
}
const affirmations = [
  "You are stronger than you think 💪",
  "It’s okay to take things one step at a time 🌱",
  "You matter. Your feelings are valid 💛",
  "You’ve survived 100% of your hardest days 🌈",
  "Small progress is still progress ✨",
  "You are not alone, even when it feels like it 🤍"
];

function showDailyAffirmation() {
  const index = new Date().getDate() % affirmations.length;
  document.getElementById("affirmationText").innerText =
    affirmations[index];
}

showDailyAffirmation();

function showMoodTips(mood) {
  const tips = {
    Happy: [
      "Celebrate this feeling — maybe note what made you happy ✨",
      "Share your joy with someone you trust 🌼"
    ],
    Okay: [
      "A short walk or fresh air might lift your mood 🚶‍♀️",
      "Try listening to calming music 🎧"
    ],
    Sad: [
      "Wrap yourself in something warm and comforting 🤍",
      "It’s okay to cry — emotions need release 🌧️"
    ],
    Anxious: [
      "Try 4-4-4 breathing: inhale, hold, exhale 🫁",
      "Limit caffeine today ☕"
    ],
    Angry: [
      "Pause and count backwards from 10 🔢",
      "Physical movement can help release tension 🏃"
    ]
  };

  const list = document.getElementById("moodTips");
  list.innerHTML = "";

  tips[mood].forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    list.appendChild(li);
  });
}

function logout() {
  auth.signOut().then(() => {
    document.getElementById("moodSection").style.display = "none";
    document.getElementById("auth").style.display = "block";

    document.getElementById("goodbyeMsg").innerText =
      "👋 Take care! See you soon again 💛";

  }).catch((error) => {
    alert(error.message);
  });
}

function needHelpNow() {
  document.getElementById("emergencyInfo").style.display = "block";

  const name = localStorage.getItem("trustedName");
  const number = localStorage.getItem("trustedNumber");

  if (name && number) {
    document.getElementById("trustedAlert").innerText =
      `📲 Call ${name}: ${number}`;
  } else {
    document.getElementById("trustedAlert").innerText =
      "⚠️ No trusted contact saved yet.";
  }
}
function saveTrustedContact() {
  const name = document.getElementById("trustedName").value;
  const number = document.getElementById("trustedNumber").value;

  if (!name || !number) {
    alert("Please fill both name and number");
    return;
  }

  localStorage.setItem("trustedName", name);
  localStorage.setItem("trustedNumber", number);

  document.getElementById("savedContact").innerText =
    "✅ Trusted contact saved safely";
}
function talkToAI() {
  const msg = document.getElementById("userMessage").value.toLowerCase();
  const responseBox = document.getElementById("aiChatResponse");

  if (!msg) {
    responseBox.innerText = "I’m here 💛 You can talk to me anytime.";
    return;
  }

  let response = "I’m listening 💛 Tell me more.";

  if (msg.includes("sad") || msg.includes("cry")) {
    response = "I’m really sorry you’re feeling this way 💙 You matter more than you know.";
  }
  else if (msg.includes("anxious") || msg.includes("panic")) {
    response = "Let’s slow down together 🌿 Try breathing in… and out… You are safe.";
  }
  else if (msg.includes("alone") || msg.includes("lonely")) {
    response = "You are not alone 🤍 I’m right here with you.";
  }
  else if (msg.includes("happy") || msg.includes("good")) {
    response = "That’s beautiful 🌈 I’m really glad to hear that!";
  }
  else if (msg.includes("die") || msg.includes("suicide")) {
    response = "You are important. Please reach out to a trusted person or helpline right now 💛 You deserve help.";
  }

  responseBox.innerText = response;
  document.getElementById("userMessage").value = "";
}

