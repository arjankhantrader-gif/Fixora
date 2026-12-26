
const translations = {
  en: {
    language: "हिंदी",
    heroTitle: "Expert Home Appliance Repair",
    heroText: "Reliable repair services for your AC, Refrigerator and Washing Machine.",
    serviceTitle: "Our Services",
    acTitle: "AC Repair",
    acText: "AC repair and maintenance services.",
    fridgeTitle: "Refrigerator Repair",
    fridgeText: "Fridge cooling and repair services.",
    washerTitle: "Washing Machine Repair",
    washerText: "Washing machine repair and service.",
    contactTitle: "Need a Repair?",
    contactText: "Contact FIXORA for home appliance repair."
  },

  hi: {
    language: "English",
    heroTitle: "घरेलू उपकरणों की विशेषज्ञ मरम्मत",
    heroText: "AC, फ्रिज और वॉशिंग मशीन की भरोसेमंद मरम्मत सेवा।",
    serviceTitle: "हमारी सेवाएँ",
    acTitle: "AC की मरम्मत",
    acText: "AC की मरम्मत और सर्विस की सुविधा।",
    fridgeTitle: "फ्रिज की मरम्मत",
    fridgeText: "फ्रिज की कूलिंग और मरम्मत सेवा।",
    washerTitle: "वॉशिंग मशीन की मरम्मत",
    washerText: "वॉशिंग मशीन की मरम्मत और सर्विस।",
    contactTitle: "क्या आपको मरम्मत चाहिए?",
    contactText: "घरेलू उपकरणों की मरम्मत के लिए FIXORA से संपर्क करें।"
  }
};

let currentLanguage = "en";

function toggleLanguage() {
  currentLanguage =
    currentLanguage === "en" ? "hi" : "en";

  const t = translations[currentLanguage];

  document.getElementById("languageBtn").textContent = t.language;
  document.getElementById("heroTitle").textContent = t.heroTitle;
  document.getElementById("heroText").textContent = t.heroText;
  document.getElementById("serviceTitle").textContent = t.serviceTitle;
  document.getElementById("acTitle").textContent = t.acTitle;
  document.getElementById("acText").textContent = t.acText;
  document.getElementById("fridgeTitle").textContent = t.fridgeTitle;
  document.getElementById("fridgeText").textContent = t.fridgeText;
  document.getElementById("washerTitle").textContent = t.washerTitle;
  document.getElementById("washerText").textContent = t.washerText;
  document.getElementById("contactTitle").textContent = t.contactTitle;
  document.getElementById("contactText").textContent = t.contactText;
}

