function hamburg() {
  document.querySelector(".dropdown").classList.add("active");
}

function cancel() {
  document.querySelector(".dropdown").classList.remove("active");
}

const texts = ["Renewable Energy Engineer", "IoT & Embedded Systems Developer", "Electronics Technician"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
  if (count === texts.length) {
    count = 0;
  }
  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  document.querySelector(".typewriter-text").textContent = letter;
  if (letter.length === currentText.length) {
    count++;
    index = 0;
    setTimeout(type, 5000); // Wait 2 seconds before switching
  } else {
    setTimeout(type, 50); // Typing speed
  }
})();

// Translations for English and French
const translations = {
    en: {
        nav: ["Home", "About", "Skills", "Services", "Contact"],
        hire: "Hire Me",
        downloadCV: "Download CV",
        chat: "Let's Chat",
        aboutTitle: "About Me",
        aboutText: "I am a Renewable Energy and Energy Systems graduate with hands-on experience in solar installations, IoT systems, remote monitoring, and electronic prototyping. I have worked on multiple projects involving Arduino, ESP32/ESP8266, RTC modules, sensors, and solar control systems. I am passionate about designing smart energy solutions, automation systems, and renewable-energy-powered devices. My goal is to create innovative technologies that make energy more accessible, efficient, and sustainable."
    },
    fr: {
        nav: ["Accueil", "À propos", "Compétences", "Services", "Contact"],
        hire: "Engagez-moi",
        downloadCV: "Télécharger CV",
        chat: "Discutons",
        aboutTitle: "À propos de moi",
        aboutText: "Je suis diplômé en énergie renouvelable et systèmes énergétiques avec une expérience pratique dans les installations solaires, les systèmes IoT, la surveillance à distance et le prototypage électronique. J'ai travaillé sur plusieurs projets impliquant Arduino, ESP32/ESP8266, modules RTC, capteurs et systèmes de contrôle solaire. Je suis passionné par la conception de solutions énergétiques intelligentes, de systèmes automatisés et de dispositifs fonctionnant à l'énergie renouvelable. Mon objectif est de créer des technologies innovantes rendant l'énergie plus accessible, efficace et durable."
    }
};
const userLang = navigator.language.slice(0, 2); // e.g., "en" or "fr"
const lang = translations[userLang] ? userLang : 'en'; // fallback to English

// Update navigation links
document.querySelectorAll('nav .links a').forEach((link, index) => {
    if(translations[lang].nav[index]) link.textContent = translations[lang].nav[index];
});

// Update dropdown menu links
document.querySelectorAll('.dropdown .links a').forEach((link, index) => {
    if(translations[lang].nav[index]) link.textContent = translations[lang].nav[index];
});

// Update buttons
document.querySelectorAll('.btn button').forEach(btn => {
    const text = btn.textContent.toLowerCase();
    if(text.includes("hire") || text.includes("engagez")) btn.textContent = translations[lang].hire;
    if(text.includes("cv") || text.includes("télécharger")) btn.textContent = translations[lang].downloadCV;
    if(text.includes("chat") || text.includes("discutons")) btn.textContent = translations[lang].chat;
});

// Update About section
document.querySelector('.about .title span').textContent = translations[lang].aboutTitle;
document.querySelector('.about-details .right p').textContent = translations[lang].aboutText;
