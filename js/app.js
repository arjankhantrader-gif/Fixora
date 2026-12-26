
document.addEventListener("DOMContentLoaded", () => {

  // Add language button automatically
  const nav = document.querySelector(".nav");

  if (!nav) return;

  const languageButton = document.createElement("button");
  languageButton.id = "languageSwitch";
  languageButton.type = "button";
  languageButton.textContent = "हिंदी";
  languageButton.style.cssText = `
    background:#c5a46d;
    color:#0b1830;
    border:0;
    padding:10px 16px;
    border-radius:7px;
    font-weight:bold;
    cursor:pointer;
    font-size:14px;
  `;

  nav.appendChild(languageButton);

  const translations = {
    en: {
      ".nav-links a[href='#services']": "Services",
      ".nav-links a[href='#booking']": "Booking",
      ".nav-links a[href='#reviews']": "Reviews",
      ".nav-links a[href='#contact']": "Contact",

      ".eyebrow": [
        "REPAIR. RESTORE. RELAX.",
        "WHAT WE REPAIR",
        "THE FIXORA PROMISE",
        "BOOK YOUR SERVICE",
        "CUSTOMER EXPERIENCES",
        "OUR WORK",
        "WE ARE HERE TO HELP"
      ],

      ".hero h1": "Premium Home Appliance Repair",
      ".hero p": "Professional AC, refrigerator and washing machine repair services at your doorstep. Quality care for the appliances that make your home comfortable.",

      ".hero-actions .btn:first-child": "Book a Service",
      ".hero-actions .btn-outline": "WhatsApp Us",

      ".section-heading h2": [
        "Our Premium Services",
        "Why Choose FIXORA?",
        "Get Your Appliance Repaired",
        "What Our Customers Say",
        "Repair Gallery"
      ],

      "#services .section-heading p": "Expert care for your essential home appliances.",

      ".service-content h3": [
        "AC Repair",
        "Refrigerator Repair",
        "Washing Machine Repair"
      ],

      ".service-content p": [
        "AC servicing, cooling problems, installation, maintenance and repair.",
        "Fridge cooling issues, unusual sounds, electrical faults and maintenance.",
        "Washing machine repair, water leakage, drum issues and maintenance."
      ],

      ".service-content a": [
        "Book AC Service →",
        "Book Fridge Service →",
        "Book Washing Machine Service →"
      ],

      ".feature h3": [
        "Professional Repair",
        "Doorstep Service",
        "Customer Support"
      ],

      ".feature p": [
        "Careful attention to your appliance repair needs.",
        "Book a repair request from the comfort of your home.",
        "Contact our team for booking and service updates."
      ],

      ".booking-section .section-heading p": "Submit your details and our team will contact you.",

      ".booking-box label": [
        "Full Name",
        "Mobile Number",
        "Select Service",
        "Full Address",
        "Describe Your Problem"
      ],

      ".booking-box button": "SUBMIT BOOKING",

      "#customerName": "Your name",
      "#customerPhone": "10 digit mobile number",
      "#customerAddress": "Your full address",
      "#customerProblem": "Describe your appliance problem",

      "#customerService option[value='']": "Choose your service",
      "#customerService option[value='AC Repair']": "AC Repair",
      "#customerService option[value='Refrigerator Repair']": "Refrigerator Repair",
      "#customerService option[value='Washing Machine Repair']": "Washing Machine Repair",

      "#reviews .section-heading p": "Feedback shared by our customers.",
      "#reviews .btn": "Write a Review",

      "body > main > section:not(.why):not(.booking-section):not(.contact) .section-heading p": "A look at appliance repair work.",

      ".contact h2": "Need a Repair?",
      ".contact > .container > p:first-of-type": "Contact FIXORA for your appliance repair requirements.",

      ".contact .btn:first-of-type": "CALL FIXORA",
      ".contact .btn-outline": "WHATSAPP",

      "footer p:last-child": "Repair. Restore. Relax.",
      ".whatsapp-float": "WhatsApp"
    },

    hi: {
      ".nav-links a[href='#services']": "सेवाएँ",
      ".nav-links a[href='#booking']": "बुकिंग",
      ".nav-links a[href='#reviews']": "रिव्यू",
      ".nav-links a[href='#contact']": "संपर्क",

      ".eyebrow": [
        "मरम्मत। सुधार। सुकून।",
        "हमारी सेवाएँ",
        "FIXORA का वादा",
        "अपनी सर्विस बुक करें",
        "ग्राहकों का अनुभव",
        "हमारा काम",
        "हम आपकी मदद के लिए हैं"
      ],

      ".hero h1": "घर के उपकरणों की प्रीमियम मरम्मत",
      ".hero p": "AC, फ्रिज और वॉशिंग मशीन की प्रोफेशनल रिपेयर सर्विस अब आपके घर पर। अपने घरेलू उपकरणों की बेहतर देखभाल करवाएँ।",

      ".hero-actions .btn:first-child": "सर्विस बुक करें",
      ".hero-actions .btn-outline": "WhatsApp करें",

      ".section-heading h2": [
        "हमारी प्रीमियम सेवाएँ",
        "FIXORA ही क्यों चुनें?",
        "अपने उपकरण की मरम्मत करवाएँ",
        "हमारे ग्राहक क्या कहते हैं",
        "रिपेयर गैलरी"
      ],

      "#services .section-heading p": "आपके जरूरी घरेलू उपकरणों की विशेषज्ञ देखभाल।",

      ".service-content h3": [
        "AC रिपेयर",
        "फ्रिज रिपेयर",
        "वॉशिंग मशीन रिपेयर"
      ],

      ".service-content p": [
        "AC सर्विसिंग, कूलिंग की समस्या, इंस्टॉलेशन और मरम्मत।",
        "फ्रिज की कूलिंग, आवाज और इलेक्ट्रिकल समस्याओं की मरम्मत।",
        "वॉशिंग मशीन, पानी लीकेज और ड्रम की समस्याओं की मरम्मत।"
      ],

      ".service-content a": [
        "AC सर्विस बुक करें →",
        "फ्रिज सर्विस बुक करें →",
        "वॉशिंग मशीन सर्विस बुक करें →"
      ],

      ".feature h3": [
        "प्रोफेशनल रिपेयर",
        "घर पर सर्विस",
        "ग्राहक सहायता"
      ],

      ".feature p": [
        "आपके उपकरण की मरम्मत पर पूरा ध्यान।",
        "घर बैठे अपनी रिपेयर रिक्वेस्ट बुक करें।",
        "बुकिंग और सर्विस अपडेट के लिए हमसे संपर्क करें।"
      ],

      ".booking-section .section-heading p": "अपनी जानकारी भेजें, हमारी टीम आपसे संपर्क करेगी।",

      ".booking-box label": [
        "पूरा नाम",
        "मोबाइल नंबर",
        "सर्विस चुनें",
        "पूरा पता",
        "समस्या बताएं"
      ],

      ".booking-box button": "बुकिंग सबमिट करें",

      "#customerName": "अपना नाम लिखें",
      "#customerPhone": "10 अंकों का मोबाइल नंबर",
      "#customerAddress": "अपना पूरा पता लिखें",
      "#customerProblem": "अपने उपकरण की समस्या बताएं",

      "#customerService option[value='']": "अपनी सर्विस चुनें",
      "#customerService option[value='AC Repair']": "AC रिपेयर",
      "#customerService option[value='Refrigerator Repair']": "फ्रिज रिपेयर",
      "#customerService option[value='Washing Machine Repair']": "वॉशिंग मशीन रिपेयर",

      "#reviews .section-heading p": "हमारे ग्राहकों द्वारा साझा की गई राय।",
      "#reviews .btn": "रिव्यू लिखें",

      "body > main > section:not(.why):not(.booking-section):not(.contact) .section-heading p": "हमारे रिपेयर कार्य की एक झलक।",

      ".contact h2": "मरम्मत करवानी है?",
      ".contact > .container > p:first-of-type": "अपने उपकरण की मरम्मत के लिए FIXORA से संपर्क करें।",

      ".contact .btn:first-of-type": "FIXORA को कॉल करें",
      ".contact .btn-outline": "WHATSAPP करें",

      "footer p:last-child": "मरम्मत। सुधार। सुकून।",
      ".whatsapp-float": "WhatsApp"
    }
  };

  function applyLanguage(language) {

    const dictionary = translations[language];

    Object.entries(dictionary).forEach(([selector, values]) => {

      const elements = document.querySelectorAll(selector);
      const list = Array.isArray(values) ? values : [values];

      elements.forEach((element, index) => {

        const value = list[index];

        if (value === undefined) return;

        if (element.tagName === "INPUT" ||
            element.tagName === "TEXTAREA") {
          element.placeholder = value;
        } else if (element.tagName === "SELECT") {
          element.textContent = value;
        } else {
          element.textContent = value;
        }
      });
    });

    // Preserve the original meaning of the hero heading
    const heroHeading = document.querySelector(".hero h1");

    if (heroHeading) {
      heroHeading.innerHTML = language === "hi"
        ? 'घर के उपकरणों की <span>प्रीमियम</span> मरम्मत'
        : 'Premium Home <span>Appliance</span> Repair';
    }

    languageButton.textContent =
      language === "en" ? "हिंदी" : "English";

    document.documentElement.lang = language;

    localStorage.setItem("fixoraLanguage", language);
  }

  const savedLanguage = localStorage.getItem("fixoraLanguage") || "en";

  applyLanguage(savedLanguage);

  languageButton.addEventListener("click", () => {
    const currentLanguage =
      localStorage.getItem("fixoraLanguage") || "en";

    applyLanguage(currentLanguage === "en" ? "hi" : "en");
  });

});
