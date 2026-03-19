function generate() {
  let name = document.getElementById("name").value;
  let skills = document.getElementById("skills").value.toLowerCase();
  let photo = document.getElementById("photo").value;

  // Validation
  if (name === "" || skills === "") {
    alert("Please fill all details!");
    return;
  }

  let career = "";
  let advice = "";

  // AI-like logic
  if (skills.includes("html") || skills.includes("css")) {
    career = "Frontend Developer";
    advice = "Learn JavaScript, React, and Tailwind CSS";
  } 
  else if (skills.includes("java")) {
    career = "Backend Developer";
    advice = "Learn Spring Boot and APIs";
  } 
  else if (skills.includes("python")) {
    career = "AI / Data Science";
    advice = "Learn ML, Pandas, and Projects";
  } 
  else {
    career = "Explore IT Field";
    advice = "Start with basic programming";
  }

  // Default photo
  if (!photo.startsWith("http")) {
    photo = "https://i.pravatar.cc/150";
  }

  // Skill tags
  let skillArray = skills.split(" ");
  let skillHTML = skillArray.map(s => 
    `<span style="background:#ff9800;padding:5px 10px;margin:5px;border-radius:10px;">${s}</span>`
  ).join("");

  // Output
  let output = `
    <h2>👤 ${name}</h2>
    <img src="${photo}" width="120" style="border-radius:50%">
    <p>🎯 Career: ${career}</p>
    <p>📈 Advice: ${advice}</p>

    <hr>

    <h2>🌐 Your Portfolio</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Skills:</b> ${skillHTML}</p>
    <p><b>Role:</b> ${career}</p>
  `;

  // Loader show
  document.getElementById("loader").style.display = "block";
  document.getElementById("result").innerHTML = "";

  // Delay + result
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    document.getElementById("result").innerHTML = output;

    playSound();

    // Voice output
    let speechText = `Hello ${name}, your career option is ${career}. ${advice}`;
    speak(speechText);

  }, 1500);
}


// Dark mode
function toggleMode() {
  document.body.classList.toggle("dark");
}


// Voice speak
function speak(text) {
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}


// Download portfolio
function downloadPortfolio() {
  let content = document.getElementById("result").innerHTML;

  let blob = new Blob([content], { type: "text/html" });
  let a = document.createElement("a");

  a.href = URL.createObjectURL(blob);
  a.download = "portfolio.html";
  a.click();
}


// Sound
function playSound() {
  let audio = new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3");
  audio.play();
}


// Voice input (safe)
function startListening() {
  if (!('webkitSpeechRecognition' in window)) {
    alert("Voice feature not supported");
    return;
  }

  let recognition = new webkitSpeechRecognition();

  recognition.onstart = function() {
    alert("Speak now...");
  };

  recognition.onresult = function(event) {
    let speech = event.results[0][0].transcript;
    document.getElementById("skills").value = speech;
  };

  recognition.start();
}