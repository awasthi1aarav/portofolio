export type LangCode =
  | 'en'
  | 'hi'
  | 'bn'
  | 'ta'
  | 'te'
  | 'mr'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'pa'
  | 'ur'
  | 'es'
  | 'fr'
  | 'de'
  | 'it'
  | 'pt'
  | 'ru'
  | 'ar'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'tr'
  | 'vi'
  | 'id';

export interface SiteStrings {
  code: LangCode;
  englishName: string;
  nativeName: string;
  shortCode: string;
  rtl?: boolean;
  nav: {
    about: string;
    highlights: string;
    projects: string;
    contact: string;
  };
  modes: {
    plain: string;
    scroll3d: string;
    overview: string;
  };
  hero: {
    line1: string;
    line2: string;
    subline: string;
    scrollCue: string;
    contactCta: string;
    telemetryRight: string;
  };
  about: {
    heading: string;
    paragraph: string;
  };
  highlights: {
    heading: string;
  };
  projects: {
    kicker: string;
    heading: string;
    inspectSpec: string;
    engineeringNote: string;
  };
  contact: {
    kicker: string;
    heading: string;
  };
  audio: {
    on: string;
    off: string;
  };
}

export const TRANSLATIONS: Record<LangCode, SiteStrings> = {
  en: {
    code: 'en',
    englishName: 'English',
    nativeName: 'English',
    shortCode: 'EN',
    nav: { about: 'About', highlights: 'Highlights', projects: 'Projects', contact: 'Contact' },
    modes: { plain: 'Plain', scroll3d: '3D Scroll', overview: 'Overview' },
    hero: {
      line1: "HI, I'M",
      line2: 'AARAV',
      subline: 'embedded hardware, space software, and full-stack systems built in lucknow',
      scrollCue: 'SCROLL TO EXPLORE',
      contactCta: 'Contact Me',
      telemetryRight: 'HARDWARE · SPACE SOFTWARE · FULL-STACK',
    },
    about: {
      heading: 'ABOUT',
      paragraph:
        "I got into tech back in 2020 after accidentally booting Ubuntu on my uncle's laptop and watching a firewall script run in Notepad++. Since then, I've built SecureX (a military-base security simulation I showed at MICFEST 2025 for Naferion), ESP32 safety wearables, NASA Space Apps projects with Orbital Five, and cloud and web apps. Outside code and circuits, I run YouTube channels with 86K+ subscribers, play piano, lead NCC initiatives with NACT, and spend time out on trails around Lucknow.",
    },
    highlights: { heading: 'HIGHLIGHTS' },
    projects: {
      kicker: 'SELECTED BUILDS',
      heading: 'PROJECTS',
      inspectSpec: 'View Details',
      engineeringNote: 'Build note:',
    },
    contact: {
      kicker: 'DIRECT CONTACT // LUCKNOW, INDIA',
      heading: 'Inspect a circuit, run a live repo, or talk systems.',
    },
    audio: { on: 'Sound On', off: 'Sound' },
  },
  hi: {
    code: 'hi',
    englishName: 'Hindi',
    nativeName: 'हिन्दी',
    shortCode: 'HI',
    nav: { about: 'परिचय', highlights: 'उपलब्धियाँ', projects: 'प्रोजेक्ट्स', contact: 'संपर्क' },
    modes: { plain: 'प्लेन', scroll3d: '3D स्क्रॉल', overview: 'संक्षिप्त' },
    hero: {
      line1: 'नमस्ते, मैं हूँ',
      line2: 'आरव',
      subline: 'लखनऊ में निर्मित एम्बेडेड हार्डवेयर, स्पेस सॉफ्टवेयर और फुल-स्टैक सिस्टम',
      scrollCue: 'नीचे स्क्रॉल करें',
      contactCta: 'संपर्क करें',
      telemetryRight: 'हार्डवेयर · स्पेस सॉफ्टवेयर · फुल-स्टैक',
    },
    about: {
      heading: 'परिचय',
      paragraph:
        'शुरुआत 2020 में हुई जब गलती से उबंटू बूट हुआ और नोटपैड++ में फ़ायरवॉल स्क्रिप्ट चलते देखा। आज काम SecureX (MICFEST 2025 और Naferion में प्रदर्शित मिलिट्री-बेस सुरक्षा सिमुलेशन), ESP32 सेफ्टी डिवाइस, Orbital Five के साथ NASA Space Apps प्रोजेक्ट्स, क्लाउड आर्किटेक्चर और 86K+ YouTube ऑडियंस तक फैला है—साथ में पियानो और NACT के साथ NCC नेतृत्व।',
    },
    highlights: { heading: 'उपलब्धियाँ' },
    projects: {
      kicker: 'चुनिंदा प्रोजेक्ट्स // स्क्रॉल करके देखें',
      heading: 'प्रोजेक्ट्स',
      inspectSpec: 'विवरण देखें',
      engineeringNote: 'इंजीनियरिंग नोट:',
    },
    contact: {
      kicker: 'सीधा संपर्क // लखनऊ, भारत',
      heading: 'सर्किट देखना हो, लाइव रेपो चलाना हो या सिस्टम पर बात करनी हो।',
    },
    audio: { on: 'संगीत चालू', off: 'संगीत' },
  },
  bn: {
    code: 'bn',
    englishName: 'Bengali',
    nativeName: 'বাংলা',
    shortCode: 'BN',
    nav: { about: 'পরিচিতি', highlights: 'অর্জন', projects: 'প্রজেক্ট', contact: 'যোগাযোগ' },
    modes: { plain: 'সাধারণ', scroll3d: '3D স্ক্রল', overview: 'সংক্ষিপ্ত' },
    hero: {
      line1: 'নমস্কার, আমি',
      line2: 'আরভ',
      subline: 'লখনউয়ে তৈরি এমবেডেড হার্ডওয়্যার, স্পেস সফটওয়্যার এবং ফুল-স্ট্যাক সিস্টেম',
      scrollCue: 'স্ক্রল করুন',
      contactCta: 'যোগাযোগ করুন',
      telemetryRight: 'হার্ডওয়্যার · স্পেস সফটওয়্যার · ফুল-স্ট্যাক',
    },
    about: {
      heading: 'পরিচিতি',
      paragraph:
        '২০২০ সালে হঠাৎ উবুন্টু বুট করার মাধ্যমে শুরু। আজ কাজ ছড়িয়ে আছে SecureX (MICFEST 2025 ও Naferion-এ প্রদর্শিত সামরিক ঘাঁটি নিরাপত্তা সিমুলেশন), ESP32 সেফটি ডিভাইস, Orbital Five-এর সাথে NASA Space Apps প্রজেক্ট, ক্লাউড আর্কিটেকচার এবং ৮৬K+ ইউটিউব দর্শকের মাঝে।',
    },
    highlights: { heading: 'অর্জন' },
    projects: {
      kicker: 'নির্বাচিত প্রজেক্ট // স্ক্রল করুন',
      heading: 'প্রজেক্ট',
      inspectSpec: 'বিস্তারিত দেখুন',
      engineeringNote: 'ইঞ্জিনিয়ারিং নোট:',
    },
    contact: {
      kicker: 'সরাসরি যোগাযোগ // লখনউ, ভারত',
      heading: 'সার্কিট দেখুন, লাইভ রেপো চালান বা সিস্টেম নিয়ে কথা বলুন।',
    },
    audio: { on: 'সাউন্ড চালু', off: 'সাউন্ড' },
  },
  ta: {
    code: 'ta',
    englishName: 'Tamil',
    nativeName: 'தமிழ்',
    shortCode: 'TA',
    nav: { about: 'பற்றி', highlights: 'சாதனைகள்', projects: 'திட்டங்கள்', contact: 'தொடர்பு' },
    modes: { plain: 'சாதாரணம்', scroll3d: '3D', overview: 'சுருக்கம்' },
    hero: {
      line1: 'வணக்கம், நான்',
      line2: 'ஆரவ்',
      subline: 'லக்னோவில் உருவாக்கப்பட்ட வன்பொருள், விண்வெளி மென்பொருள் மற்றும் ஃபுல்-ஸ்டாக் அமைப்புகள்',
      scrollCue: 'கீழே உருட்டவும்',
      contactCta: 'தொடர்பு கொள்ள',
      telemetryRight: 'வன்பொருள் · விண்வெளி · ஃபுல்-ஸ்டாக்',
    },
    about: {
      heading: 'பற்றி',
      paragraph:
        '2020-ல் உபுண்டு தொடங்கியதிலிருந்து இன்று வரை: MICFEST 2025 (Naferion) இல் காட்சிப்படுத்தப்பட்ட SecureX ராணுவ பாதுகாப்பு சிமுலேஷன், ESP32 பாதுகாப்பு சாதனம், Orbital Five உடன் NASA Space Apps திட்டங்கள், Oracle Cloud மற்றும் 86K+ யூடியூப் பார்வையாளர்கள்.',
    },
    highlights: { heading: 'சாதனைகள்' },
    projects: {
      kicker: 'தேர்ந்தெடுக்கப்பட்ட திட்டங்கள்',
      heading: 'திட்டங்கள்',
      inspectSpec: 'விவரம் காண்க',
      engineeringNote: 'பொறியியல் குறிப்பு:',
    },
    contact: {
      kicker: 'நேரடி தொடர்பு // லக்னோ, இந்தியா',
      heading: 'சர்க்யூட், நேரடி ரெப்போ அல்லது சிஸ்டம் பற்றி பேச.',
    },
    audio: { on: 'இசை ON', off: 'இசை' },
  },
  te: {
    code: 'te',
    englishName: 'Telugu',
    nativeName: 'తెలుగు',
    shortCode: 'TE',
    nav: { about: 'పరిచయం', highlights: 'విజయాలు', projects: 'ప్రాజెక్ట్స్', contact: 'సంప్రదింపు' },
    modes: { plain: 'ప్లెయిన్', scroll3d: '3D', overview: 'సారాంశం' },
    hero: {
      line1: 'నమస్తే, నేను',
      line2: 'ఆరవ్',
      subline: 'లక్నోలో రూపొందించిన ఎంబెడెడ్ హార్డ్‌వేర్, స్పేస్ సాఫ్ట్‌వేర్ మరియు ఫుల్-స్టాక్ సిస్టమ్స్',
      scrollCue: 'స్క్రోల్ చేయండి',
      contactCta: 'సంప్రదించండి',
      telemetryRight: 'హార్డ్‌వేర్ · స్పేస్ · ఫుల్-స్టాక్',
    },
    about: {
      heading: 'పరిచయం',
      paragraph:
        '2020లో ఉబుంటు ద్వారా ప్రారంభమై, నేడు SecureX (MICFEST 2025 & Naferion మిలిటరీ బేస్ సెక్యూరిటీ సిమ్యులేషన్), ESP32 సేఫ్టీ పరికరాలు, Orbital Five తో NASA Space Apps ప్రాజెక్టులు, Oracle Cloud మరియు 86K+ YouTube ప్రేక్షకులతో కొనసాగుతోంది.',
    },
    highlights: { heading: 'విజయాలు' },
    projects: {
      kicker: 'ఎంపిక చేసిన ప్రాజెక్టులు',
      heading: 'ప్రాజెక్ట్స్',
      inspectSpec: 'వివరాలు',
      engineeringNote: 'ఇంజనీరింగ్ నోట్:',
    },
    contact: {
      kicker: 'నేరుగా సంప్రదించండి // లక్నో',
      heading: 'సర్క్యూట్, లైవ్ రెపో లేదా సిస్టమ్స్ గురించి మాట్లాడండి.',
    },
    audio: { on: 'సౌండ్ ON', off: 'సౌండ్' },
  },
  mr: {
    code: 'mr',
    englishName: 'Marathi',
    nativeName: 'मराठी',
    shortCode: 'MR',
    nav: { about: 'परिचय', highlights: 'कामगिरी', projects: 'प्रकल्प', contact: 'संपर्क' },
    modes: { plain: 'साधे', scroll3d: '3D स्क्रोल', overview: 'सारांश' },
    hero: {
      line1: 'नमस्कार, मी',
      line2: 'आरव',
      subline: 'लखनौमध्ये तयार केलेले एम्बेडेड हार्डवेअर, स्पेस सॉफ्टवेअर आणि फुल-स्टॅक सिस्टम्स',
      scrollCue: 'खाली स्क्रोल करा',
      contactCta: 'संपर्क साधा',
      telemetryRight: 'हार्डवेअर · स्पेस · फुल-स्टॅक',
    },
    about: {
      heading: 'परिचय',
      paragraph:
        '2020 मध्ये उबंटू बूट झाल्यापासून सुरुवात. आज SecureX (MICFEST 2025 आणि Naferion मधील मिलिटरी-बेस सुरक्षा सिम्युलेशन), ESP32 सेफ्टी उपकरणे, Orbital Five सोबत NASA Space Apps प्रकल्प, Oracle Cloud आणि 86K+ YouTube प्रेक्षक.',
    },
    highlights: { heading: 'कामगिरी' },
    projects: {
      kicker: 'निवडक प्रकल्प // स्क्रोल करा',
      heading: 'प्रकल्प',
      inspectSpec: 'तपशील पहा',
      engineeringNote: 'अभियांत्रिकी नोंद:',
    },
    contact: {
      kicker: 'थेट संपर्क // लखनौ, भारत',
      heading: 'सर्किट पहा, लाईव्ह रेपो चालवा किंवा सिस्टम्सवर बोला.',
    },
    audio: { on: 'संगीत चालू', off: 'संगीत' },
  },
  gu: {
    code: 'gu',
    englishName: 'Gujarati',
    nativeName: 'ગુજરાતી',
    shortCode: 'GU',
    nav: { about: 'પરિચય', highlights: 'સિદ્ધિઓ', projects: 'પ્રોજેક્ટ્સ', contact: 'સંપર્ક' },
    modes: { plain: 'પ્લેન', scroll3d: '3D', overview: 'સારાંશ' },
    hero: {
      line1: 'નમસ્તે, હું',
      line2: 'આરવ',
      subline: 'લખનૌમાં બનેલા એમ્બેડેડ હાર્ડવેર, સ્પેસ સોફ્ટવેર અને ફુલ-સ્ટેક સિસ્ટમ્સ',
      scrollCue: 'સ્ક્રોલ કરો',
      contactCta: 'સંપર્ક કરો',
      telemetryRight: 'હાર્ડવેર · સ્પેસ · ફુલ-સ્ટેક',
    },
    about: {
      heading: 'પરિચય',
      paragraph:
        '2020માં ઉબુન્ટુથી શરૂઆત થઈ. આજે SecureX (MICFEST 2025 અને Naferion મિલિટરી-બેઝ સિક્યુરિટી સિમ્યુલેશન), ESP32 સેફ્ટી હાર્ડવેર, Orbital Five સાથે NASA Space Apps અને 86K+ YouTube ઓડિયન્સ.',
    },
    highlights: { heading: 'સિદ્ધિઓ' },
    projects: {
      kicker: 'પસંદ કરેલા પ્રોજેક્ટ્સ',
      heading: 'પ્રોજેક્ટ્સ',
      inspectSpec: 'વિગતો જુઓ',
      engineeringNote: 'એન્જિનિયરિંગ નોંધ:',
    },
    contact: {
      kicker: 'સીધો સંપર્ક // લખનૌ',
      heading: 'સર્કિટ, લાઈવ રેપો અથવા સિસ્ટમ્સ વિશે વાત કરો.',
    },
    audio: { on: 'સાઉન્ડ ON', off: 'સાઉન્ડ' },
  },
  kn: {
    code: 'kn',
    englishName: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    shortCode: 'KN',
    nav: { about: 'ಪರಿಚಯ', highlights: 'ಸಾಧನೆಗಳು', projects: 'ಪ್ರಾಜೆಕ್ಟ್ಸ್', contact: 'ಸಂಪರ್ಕ' },
    modes: { plain: 'ಪ್ಲೇನ್', scroll3d: '3D', overview: 'ಸಾರಾಂಶ' },
    hero: {
      line1: 'ನಮಸ್ಕಾರ, ನಾನು',
      line2: 'ಆರವ್',
      subline: 'ಲಕ್ನೋದಲ್ಲಿ ನಿರ್ಮಿಸಿದ ಎಂಬೆಡೆಡ್ ಹಾರ್ಡ್‌ವೇರ್, ಸ್ಪೇಸ್ ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಫುಲ್-ಸ್ಟ್ಯಾಕ್ ಸಿಸ್ಟಮ್ಸ್',
      scrollCue: 'ಸ್ಕ್ರೋಲ್ ಮಾಡಿ',
      contactCta: 'ಸಂಪರ್ಕಿಸಿ',
      telemetryRight: 'ಹಾರ್ಡ್‌ವೇರ್ · ಸ್ಪೇಸ್ · ಫುಲ್-ಸ್ಟ್ಯಾಕ್',
    },
    about: {
      heading: 'ಪರಿಚಯ',
      paragraph:
        '2020ರಲ್ಲಿ ಉಬುಂಟು ಮೂಲಕ ಆರಂಭ. ಇಂದು SecureX (MICFEST 2025 & Naferion ಮಿಲಿಟರಿ-ಬೇಸ್ ಸೆಕ್ಯುರಿಟಿ ಸಿಮ್ಯುಲೇಶನ್), ESP32 ಸುರಕ್ಷತಾ ಸಾಧನ, Orbital Five ಜೊತೆ NASA Space Apps ಮತ್ತು 86K+ YouTube ಪ್ರೇಕ್ಷಕರು.',
    },
    highlights: { heading: 'ಸಾಧನೆಗಳು' },
    projects: {
      kicker: 'ಆಯ್ದ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು',
      heading: 'ಪ್ರಾಜೆಕ್ಟ್ಸ್',
      inspectSpec: 'ವಿವರ ನೋಡಿ',
      engineeringNote: 'ತಾಂತ್ರಿಕ ಟಿಪ್ಪಣಿ:',
    },
    contact: {
      kicker: 'ನೇರ ಸಂಪರ್ಕ // ಲಕ್ನೋ',
      heading: 'ಸರ್ಕ್ಯೂಟ್, ಲೈವ್ ರೆಪೊ ಅಥವಾ ಸಿಸ್ಟಮ್ಸ್ ಬಗ್ಗೆ ಮಾತನಾಡಿ.',
    },
    audio: { on: 'ಧ್ವನಿ ON', off: 'ಧ್ವನಿ' },
  },
  ml: {
    code: 'ml',
    englishName: 'Malayalam',
    nativeName: 'മലയാളം',
    shortCode: 'ML',
    nav: { about: 'പരിചയം', highlights: 'നേട്ടങ്ങൾ', projects: 'പ്രൊജക്റ്റുകൾ', contact: 'ബന്ധപ്പെടുക' },
    modes: { plain: 'പ്ലെയിൻ', scroll3d: '3D', overview: 'ചുരുക്കം' },
    hero: {
      line1: 'നമസ്കാരം, ഞാൻ',
      line2: 'ആരവ്',
      subline: 'ലഖ്നൗവിൽ നിർമ്മിച്ച എംബഡഡ് ഹാർഡ്‌വെയർ, സ്പേസ് സോഫ്റ്റ്‌വെയർ, ഫുൾ-സ്റ്റാക്ക് സിസ്റ്റങ്ങൾ',
      scrollCue: 'സ്ക്രോൾ ചെയ്യുക',
      contactCta: 'ബന്ധപ്പെടുക',
      telemetryRight: 'ഹാർഡ്‌വെയർ · സ്പേസ് · ഫുൾ-സ്റ്റാക്ക്',
    },
    about: {
      heading: 'പരിചയം',
      paragraph:
        '2020-ൽ ഉബുണ്ടുവിൽ തുടക്കം. ഇന്ന് SecureX (MICFEST 2025 & Naferion മിലിട്ടറി-ബേസ് സുരക്ഷാ സിമുലേഷൻ), ESP32 സുരക്ഷാ ഉപകരണം, Orbital Five-നൊപ്പം NASA Space Apps, 86K+ YouTube പ്രേക്ഷകർ.',
    },
    highlights: { heading: 'നേട്ടങ്ങൾ' },
    projects: {
      kicker: 'തിരഞ്ഞെടുത്ത പ്രൊജക്റ്റുകൾ',
      heading: 'പ്രൊജക്റ്റുകൾ',
      inspectSpec: 'വിശദാംശങ്ങൾ',
      engineeringNote: 'സാങ്കേതിക കുറിപ്പ്:',
    },
    contact: {
      kicker: 'നേരിട്ട് ബന്ധപ്പെടുക // ലഖ്നൗ',
      heading: 'സർക്യൂട്ട്, ലൈവ് റെപ്പോ അല്ലെങ്കിൽ സിസ്റ്റങ്ങളെക്കുറിച്ച് സംസാരിക്കാം.',
    },
    audio: { on: 'സൗണ്ട് ON', off: 'സൗണ്ട്' },
  },
  pa: {
    code: 'pa',
    englishName: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    shortCode: 'PA',
    nav: { about: 'ਜਾਣ-ਪਛਾਣ', highlights: 'ਪ੍ਰਾਪਤੀਆਂ', projects: 'ਪ੍ਰੋਜੈਕਟ', contact: 'ਸੰਪਰਕ' },
    modes: { plain: 'ਪਲੇਨ', scroll3d: '3D', overview: 'ਸੰਖੇਪ' },
    hero: {
      line1: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ',
      line2: 'ਆਰਵ',
      subline: 'ਲਖਨਊ ਵਿੱਚ ਬਣੇ ਐਮਬੈਡਡ ਹਾਰਡਵੇਅਰ, ਸਪੇਸ ਸਾਫਟਵੇਅਰ ਅਤੇ ਫੁੱਲ-ਸਟੈਕ ਸਿਸਟਮ',
      scrollCue: 'ਸਕ੍ਰੋਲ ਕਰੋ',
      contactCta: 'ਸੰਪਰਕ ਕਰੋ',
      telemetryRight: 'ਹਾਰਡਵੇਅਰ · ਸਪੇਸ · ਫੁੱਲ-ਸਟੈਕ',
    },
    about: {
      heading: 'ਜਾਣ-ਪਛਾਣ',
      paragraph:
        '2020 ਵਿੱਚ ਉਬੁੰਟੂ ਨਾਲ ਸ਼ੁਰੂਆਤ ਹੋਈ। ਅੱਜ SecureX (MICFEST 2025 ਅਤੇ Naferion ਮਿਲਟਰੀ-ਬੇਸ ਸੁਰੱਖਿਆ ਸਿਮੂਲੇਸ਼ਨ), ESP32 ਸੇਫਟੀ ਹਾਰਡਵੇਅਰ, Orbital Five ਨਾਲ NASA Space Apps ਅਤੇ 86K+ YouTube ਦਰਸ਼ਕ।',
    },
    highlights: { heading: 'ਪ੍ਰਾਪਤੀਆਂ' },
    projects: {
      kicker: 'ਚੋਣਵੇਂ ਪ੍ਰੋਜੈਕਟ',
      heading: 'ਪ੍ਰੋਜੈਕਟ',
      inspectSpec: 'ਵੇਰਵਾ ਦੇਖੋ',
      engineeringNote: 'ਇੰਜੀਨੀਅਰਿੰਗ ਨੋਟ:',
    },
    contact: {
      kicker: 'ਸਿੱਧਾ ਸੰਪਰਕ // ਲਖਨਊ',
      heading: 'ਸਰਕਟ, ਲਾਈਵ ਰੈਪੋ ਜਾਂ ਸਿਸਟਮ ਬਾਰੇ ਗੱਲ ਕਰੋ।',
    },
    audio: { on: 'ਸੰਗੀਤ ON', off: 'ਸੰਗੀਤ' },
  },
  ur: {
    code: 'ur',
    englishName: 'Urdu',
    nativeName: 'اردو',
    shortCode: 'UR',
    rtl: true,
    nav: { about: 'تعارف', highlights: 'نمایاں کامیابیاں', projects: 'پروجیکٹس', contact: 'رابطہ' },
    modes: { plain: 'سادہ', scroll3d: '3D', overview: 'خلاصہ' },
    hero: {
      line1: 'سلام، میں ہوں',
      line2: 'آرو',
      subline: 'لکھنؤ میں تیار کردہ ایمبیڈڈ ہارڈویئر، اسپیس سافٹ ویئر اور فل اسٹیک سسٹمز',
      scrollCue: 'نیچے اسکرول کریں',
      contactCta: 'رابطہ کریں',
      telemetryRight: 'ہارڈویئر · اسپیس · فل اسٹیک',
    },
    about: {
      heading: 'تعارف',
      paragraph:
        '2020 میں اوبنٹو سے آغاز ہوا۔ آج SecureX (MICFEST 2025 اور Naferion ملٹری بیس سیکیورٹی سمولیشن)، ESP32 سیفٹی ڈیوائسز، Orbital Five کے ساتھ NASA Space Apps، کلاؤڈ اور 86K+ یوٹیوب آڈینس پر کام جاری ہے۔',
    },
    highlights: { heading: 'نمایاں کامیابیاں' },
    projects: {
      kicker: 'منتخب پروجیکٹس',
      heading: 'پروجیکٹس',
      inspectSpec: 'تفصیل دیکھیں',
      engineeringNote: 'انجینئرنگ نوٹ:',
    },
    contact: {
      kicker: 'براہِ راست رابطہ // لکھنؤ، بھارت',
      heading: 'سرکٹ دیکھیں، لائیو ریپو چلائیں یا سسٹمز پر بات کریں۔',
    },
    audio: { on: 'آواز آن', off: 'آواز' },
  },
  es: {
    code: 'es',
    englishName: 'Spanish',
    nativeName: 'Español',
    shortCode: 'ES',
    nav: { about: 'Sobre mí', highlights: 'Logros', projects: 'Proyectos', contact: 'Contacto' },
    modes: { plain: 'Simple', scroll3d: '3D Scroll', overview: 'Resumen' },
    hero: {
      line1: 'HOLA, SOY',
      line2: 'AARAV',
      subline: 'hardware embebido, software espacial y sistemas full-stack hechos en lucknow',
      scrollCue: 'DESPLAZA PARA EXPLORAR',
      contactCta: 'Contactar',
      telemetryRight: 'HARDWARE · ESPACIO · FULL-STACK',
    },
    about: {
      heading: 'SOBRE MÍ',
      paragraph:
        'Todo comenzó en 2020 al iniciar Ubuntu por accidente y ver un firewall en Notepad++. Hoy el trabajo abarca SecureX (simulación de seguridad de base militar presentada en MICFEST 2025 para Naferion), wearables ESP32, proyectos de NASA Space Apps con Orbital Five, nube Oracle y una audiencia de 86K+ en YouTube.',
    },
    highlights: { heading: 'LOGROS' },
    projects: {
      kicker: 'PROYECTOS SELECCIONADOS // DESPLAZA',
      heading: 'PROYECTOS',
      inspectSpec: 'Ver detalles',
      engineeringNote: 'Nota técnica:',
    },
    contact: {
      kicker: 'CONTACTO DIRECTO // LUCKNOW, INDIA',
      heading: 'Inspeccionar un circuito, probar un repo o hablar de sistemas.',
    },
    audio: { on: 'Sonido ON', off: 'Sonido' },
  },
  fr: {
    code: 'fr',
    englishName: 'French',
    nativeName: 'Français',
    shortCode: 'FR',
    nav: { about: 'À propos', highlights: 'Parcours', projects: 'Projets', contact: 'Contact' },
    modes: { plain: 'Simple', scroll3d: '3D Scroll', overview: 'Résumé' },
    hero: {
      line1: 'SALUT, JE SUIS',
      line2: 'AARAV',
      subline: 'matériel embarqué, logiciels spatiaux et systèmes full-stack conçus à lucknow',
      scrollCue: 'FAIRE DÉFILER',
      contactCta: 'Me contacter',
      telemetryRight: 'MATÉRIEL · SPATIAL · FULL-STACK',
    },
    about: {
      heading: 'À PROPOS',
      paragraph:
        'Tout a commencé en 2020 en démarrant par hasard Ubuntu devant un script pare-feu dans Notepad++. Aujourd’hui : SecureX (simulation de sécurité de base militaire présentée à MICFEST 2025 pour Naferion), matériel ESP32, projets NASA Space Apps avec Orbital Five, cloud Oracle et 86K+ abonnés YouTube.',
    },
    highlights: { heading: 'PARCOURS' },
    projects: {
      kicker: 'PROJETS SÉLECTIONNÉS // DÉFILER',
      heading: 'PROJETS',
      inspectSpec: 'Voir les specs',
      engineeringNote: 'Note technique :',
    },
    contact: {
      kicker: 'CONTACT DIRECT // LUCKNOW, INDE',
      heading: 'Inspecter un circuit, tester un dépôt ou parler systèmes.',
    },
    audio: { on: 'Son actif', off: 'Son' },
  },
  de: {
    code: 'de',
    englishName: 'German',
    nativeName: 'Deutsch',
    shortCode: 'DE',
    nav: { about: 'Über', highlights: 'Highlights', projects: 'Projekte', contact: 'Kontakt' },
    modes: { plain: 'Klar', scroll3d: '3D Scroll', overview: 'Überblick' },
    hero: {
      line1: 'HALLO, ICH BIN',
      line2: 'AARAV',
      subline: 'embedded hardware, raumfahrt-software und full-stack-systeme aus lucknow',
      scrollCue: 'ZUM ENTDECKEN SCROLLEN',
      contactCta: 'Kontakt',
      telemetryRight: 'HARDWARE · RAUMFAHRT · FULL-STACK',
    },
    about: {
      heading: 'ÜBER',
      paragraph:
        'Begonnen 2020 mit einem zufälligen Ubuntu-Start. Heute umfasst die Arbeit SecureX (Militärbasis-Sicherheitssimulation auf der MICFEST 2025 für Naferion), ESP32-Sicherheits-Hardware, NASA Space Apps mit Orbital Five, Oracle Cloud und 86K+ YouTube-Abonnenten.',
    },
    highlights: { heading: 'HIGHLIGHTS' },
    projects: {
      kicker: 'AUSGEWÄHLTE PROJEKTE // SCROLLEN',
      heading: 'PROJEKTE',
      inspectSpec: 'Details ansehen',
      engineeringNote: 'Technischer Hinweis:',
    },
    contact: {
      kicker: 'DIREKTER KONTAKT // LUCKNOW, INDIEN',
      heading: 'Schaltkreise prüfen, Live-Repos testen oder über Systeme sprechen.',
    },
    audio: { on: 'Ton AN', off: 'Ton' },
  },
  it: {
    code: 'it',
    englishName: 'Italian',
    nativeName: 'Italiano',
    shortCode: 'IT',
    nav: { about: 'Chi sono', highlights: 'Traguardi', projects: 'Progetti', contact: 'Contatti' },
    modes: { plain: 'Semplice', scroll3d: '3D Scroll', overview: 'Sintesi' },
    hero: {
      line1: 'CIAO, SONO',
      line2: 'AARAV',
      subline: 'hardware embedded, software spaziale e sistemi full-stack creati a lucknow',
      scrollCue: 'SCORRI PER ESPLORARE',
      contactCta: 'Contattami',
      telemetryRight: 'HARDWARE · SPAZIO · FULL-STACK',
    },
    about: {
      heading: 'CHI SONO',
      paragraph:
        'Iniziato nel 2020 avviando per caso Ubuntu. Oggi il lavoro spazia da SecureX (simulazione di sicurezza di una base militare presentata al MICFEST 2025 per Naferion), dispositivi ESP32, NASA Space Apps con Orbital Five, Oracle Cloud e 86K+ iscritti su YouTube.',
    },
    highlights: { heading: 'TRAGUARDI' },
    projects: {
      kicker: 'PROGETTI SELEZIONATI // SCORRI',
      heading: 'PROGETTI',
      inspectSpec: 'Vedi specifiche',
      engineeringNote: 'Nota tecnica:',
    },
    contact: {
      kicker: 'CONTATTO DIRETTO // LUCKNOW, INDIA',
      heading: 'Esplora un circuito, prova una repo o parliamo di sistemi.',
    },
    audio: { on: 'Audio ON', off: 'Audio' },
  },
  pt: {
    code: 'pt',
    englishName: 'Portuguese',
    nativeName: 'Português',
    shortCode: 'PT',
    nav: { about: 'Sobre', highlights: 'Destaques', projects: 'Projetos', contact: 'Contato' },
    modes: { plain: 'Simples', scroll3d: '3D Scroll', overview: 'Resumo' },
    hero: {
      line1: 'OLÁ, EU SOU',
      line2: 'AARAV',
      subline: 'hardware embarcado, software espacial e sistemas full-stack criados em lucknow',
      scrollCue: 'ROLE PARA EXPLORAR',
      contactCta: 'Contato',
      telemetryRight: 'HARDWARE · ESPAÇO · FULL-STACK',
    },
    about: {
      heading: 'SOBRE',
      paragraph:
        'Começou em 2020 ao iniciar o Ubuntu por acaso. Hoje o trabalho inclui SecureX (simulação de segurança de base militar apresentada no MICFEST 2025 para Naferion), dispositivos ESP32, NASA Space Apps com Orbital Five, Oracle Cloud e 86K+ inscritos no YouTube.',
    },
    highlights: { heading: 'DESTAQUES' },
    projects: {
      kicker: 'PROJETOS SELECIONADOS // ROLE',
      heading: 'PROJETOS',
      inspectSpec: 'Ver specs',
      engineeringNote: 'Nota técnica:',
    },
    contact: {
      kicker: 'CONTATO DIRETO // LUCKNOW, ÍNDIA',
      heading: 'Inspecione um circuito, rode um repo ou converse sobre sistemas.',
    },
    audio: { on: 'Som ON', off: 'Som' },
  },
  ru: {
    code: 'ru',
    englishName: 'Russian',
    nativeName: 'Русский',
    shortCode: 'RU',
    nav: { about: 'О себе', highlights: 'Достижения', projects: 'Проекты', contact: 'Контакт' },
    modes: { plain: 'Обычный', scroll3d: '3D Скролл', overview: 'Кратко' },
    hero: {
      line1: 'ПРИВЕТ, Я',
      line2: 'ААРАВ',
      subline: 'встраиваемое железо, космический софт и full-stack системы из лакхнау',
      scrollCue: 'ЛИСТАЙТЕ ВНИЗ',
      contactCta: 'Связаться',
      telemetryRight: 'ЖЕЛЕЗО · КОСМОС · FULL-STACK',
    },
    about: {
      heading: 'О СЕБЕ',
      paragraph:
        'Всё началось в 2020 году со случайного запуска Ubuntu. Сегодня в фокусе — SecureX (симуляция безопасности военной базы для MICFEST 2025 и Naferion), устройства на ESP32, проекты NASA Space Apps с Orbital Five, облако Oracle и аудитория 86K+ на YouTube.',
    },
    highlights: { heading: 'ДОСТИЖЕНИЯ' },
    projects: {
      kicker: 'ИЗБРАННЫЕ ПРОЕКТЫ // ЛИСТАЙТЕ',
      heading: 'ПРОЕКТЫ',
      inspectSpec: 'Подробнее',
      engineeringNote: 'Инженерная заметка:',
    },
    contact: {
      kicker: 'ПРЯМОЙ КОНТАКТ // ЛАКХНАУ, ИНДИЯ',
      heading: 'Изучить схему, запустить репозиторий или обсудить системы.',
    },
    audio: { on: 'Звук ВКЛ', off: 'Звук' },
  },
  ar: {
    code: 'ar',
    englishName: 'Arabic',
    nativeName: 'العربية',
    shortCode: 'AR',
    rtl: true,
    nav: { about: 'نبذة', highlights: 'الإنجازات', projects: 'المشاريع', contact: 'تواصل' },
    modes: { plain: 'عادي', scroll3d: '3D', overview: 'ملخص' },
    hero: {
      line1: 'مرحباً، أنا',
      line2: 'آراف',
      subline: 'عتاد مدمج وبرمجيات فضائية وأنظمة متكاملة مبنية في لكناو',
      scrollCue: 'مرر للاستكشاف',
      contactCta: 'تواصل معي',
      telemetryRight: 'عتاد · فضاء · أنظمة متكاملة',
    },
    about: {
      heading: 'نبذة',
      paragraph:
        'بدأت الرحلة في 2020 بتشغيل أوبونتو بالصدفة. اليوم يشمل العمل SecureX (محاكاة أمن قاعدة عسكرية عُرضت في MICFEST 2025 لمسابقة Naferion)، أجهزة ESP32 للسلامة، مشاريع NASA Space Apps مع Orbital Five، سحابة Oracle، وجمهور 86K+ على يوتيوب.',
    },
    highlights: { heading: 'الإنجازات' },
    projects: {
      kicker: 'مشاريع مختارة // مرر للتصفح',
      heading: 'المشاريع',
      inspectSpec: 'عرض المواصفات',
      engineeringNote: 'ملاحظة هندسية:',
    },
    contact: {
      kicker: 'تواصل مباشر // لكناو، الهند',
      heading: 'افحص دائرة إلكترونية، جرّب مستودعاً حياً، أو تحدث عن الأنظمة.',
    },
    audio: { on: 'الصوت يعمل', off: 'الصوت' },
  },
  zh: {
    code: 'zh',
    englishName: 'Chinese',
    nativeName: '中文',
    shortCode: 'ZH',
    nav: { about: '关于', highlights: '亮点', projects: '项目', contact: '联系' },
    modes: { plain: '简洁', scroll3d: '3D 滚动', overview: '概览' },
    hero: {
      line1: '你好，我是',
      line2: 'AARAV',
      subline: '来自勒克瑙的嵌入式硬件、航天软件与全栈系统工程',
      scrollCue: '向下滚动探索',
      contactCta: '联系我',
      telemetryRight: '硬件 · 航天软件 · 全栈',
    },
    about: {
      heading: '关于',
      paragraph:
        '始于2020年偶然启动Ubuntu并看到Notepad++中的防火墙脚本。如今涵盖SecureX（在MICFEST 2025为Naferion展示的军事基地安全模拟系统）、ESP32安全硬件、与Orbital Five合作的NASA Space Apps项目、Oracle云认证以及86K+ YouTube观众。',
    },
    highlights: { heading: '亮点' },
    projects: {
      kicker: '精选项目 // 滚动浏览',
      heading: '项目',
      inspectSpec: '查看详情',
      engineeringNote: '工程笔记：',
    },
    contact: {
      kicker: '直接联系 // 印度勒克瑙',
      heading: '查看电路、运行在线仓库或交流系统工程。',
    },
    audio: { on: '音乐 开', off: '音乐' },
  },
  ja: {
    code: 'ja',
    englishName: 'Japanese',
    nativeName: '日本語',
    shortCode: 'JA',
    nav: { about: '概要', highlights: '実績', projects: '制作物', contact: '連絡先' },
    modes: { plain: '通常', scroll3d: '3D', overview: '要約' },
    hero: {
      line1: 'こんにちは、',
      line2: 'AARAV',
      subline: 'インド・ラクナウ発の組み込みハードウェア、宇宙ソフトウェア、フルスタック開発',
      scrollCue: 'スクロールして探索',
      contactCta: '連絡する',
      telemetryRight: 'ハードウェア · 宇宙ソフト · フルスタック',
    },
    about: {
      heading: '概要',
      paragraph:
        '2020年、偶然Ubuntuを起動しNotepad++のファイアウォールコードを見たことが原点。現在はMICFEST 2025（Naferion）で発表した軍事基地セキュリティシミュレーション「SecureX」、ESP32安全ウェアラブル、Orbital FiveでのNASA Space Apps開発、Oracle Cloud認定、86K+のYouTube運営に取り組んでいます。',
    },
    highlights: { heading: '実績' },
    projects: {
      kicker: '主な制作物 // スクロールで移動',
      heading: '制作物',
      inspectSpec: '仕様を見る',
      engineeringNote: '技術メモ:',
    },
    contact: {
      kicker: 'お問い合わせ // ラクナウ・インド',
      heading: '回路の確認、リポジトリの実行、システム設計の相談はこちら。',
    },
    audio: { on: '音楽 ON', off: '音楽' },
  },
  ko: {
    code: 'ko',
    englishName: 'Korean',
    nativeName: '한국어',
    shortCode: 'KO',
    nav: { about: '소개', highlights: '성과', projects: '프로젝트', contact: '연락처' },
    modes: { plain: '일반', scroll3d: '3D', overview: '요약' },
    hero: {
      line1: '안녕하세요,',
      line2: 'AARAV',
      subline: '인도 러크나우에서 만든 임베디드 하드웨어, 우주 소프트웨어, 풀스택 시스템',
      scrollCue: '스크롤하여 탐색',
      contactCta: '연락하기',
      telemetryRight: '하드웨어 · 우주 · 풀스택',
    },
    about: {
      heading: '소개',
      paragraph:
        '2020년 우연히 Ubuntu를 부팅하며 시작했습니다. 현재 MICFEST 2025(Naferion)에서 발표한 군사 기지 보안 시뮬레이션 SecureX, ESP32 안전 웨어러블, Orbital Five와 함께한 NASA Space Apps, Oracle Cloud, 그리고 86K+ 유튜브 채널을 운영하고 있습니다.',
    },
    highlights: { heading: '성과' },
    projects: {
      kicker: '주요 프로젝트 // 스크롤',
      heading: '프로젝트',
      inspectSpec: '상세 보기',
      engineeringNote: '엔지니어링 노트:',
    },
    contact: {
      kicker: '직접 연락 // 인도 러크나우',
      heading: '회로 확인, 라이브 저장소 실행, 시스템 이야기를 나눠보세요.',
    },
    audio: { on: '음악 ON', off: '음악' },
  },
  tr: {
    code: 'tr',
    englishName: 'Turkish',
    nativeName: 'Türkçe',
    shortCode: 'TR',
    nav: { about: 'Hakkında', highlights: 'Öne Çıkanlar', projects: 'Projeler', contact: 'İletişim' },
    modes: { plain: 'Sade', scroll3d: '3D', overview: 'Özet' },
    hero: {
      line1: 'MERHABA, BEN',
      line2: 'AARAV',
      subline: 'lucknow’da geliştirilen gömülü donanım, uzay yazılımları ve full-stack sistemler',
      scrollCue: 'KEŞFETMEK İÇİN KAYDIR',
      contactCta: 'İletişim',
      telemetryRight: 'DONANIM · UZAY · FULL-STACK',
    },
    about: {
      heading: 'HAKKINDA',
      paragraph:
        '2020’de yanlışlıkla Ubuntu başlatmakla başladı. Bugün MICFEST 2025’te Naferion için sergilenen askeri üs güvenlik simülasyonu SecureX, ESP32 güvenlik donanımı, Orbital Five ile NASA Space Apps projeleri, Oracle Cloud ve 86K+ YouTube kitlesini kapsıyor.',
    },
    highlights: { heading: 'ÖNE ÇIKANLAR' },
    projects: {
      kicker: 'SEÇİLİ PROJELER // KAYDIR',
      heading: 'PROJELER',
      inspectSpec: 'Detayları Gör',
      engineeringNote: 'Mühendislik notu:',
    },
    contact: {
      kicker: 'DOĞRUDAN İLETİŞİM // LUCKNOW, HİNDİSTAN',
      heading: 'Bir devreyi inceleyin, canlı repoyu çalıştırın veya sistemleri konuşalım.',
    },
    audio: { on: 'Ses AÇIK', off: 'Ses' },
  },
  vi: {
    code: 'vi',
    englishName: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    shortCode: 'VI',
    nav: { about: 'Giới thiệu', highlights: 'Thành tựu', projects: 'Dự án', contact: 'Liên hệ' },
    modes: { plain: 'Thường', scroll3d: '3D', overview: 'Tóm tắt' },
    hero: {
      line1: 'XIN CHÀO, TÔI LÀ',
      line2: 'AARAV',
      subline: 'phần cứng nhúng, phần mềm không gian và hệ thống full-stack từ lucknow',
      scrollCue: 'CUỘN ĐỂ KHÁM PHÁ',
      contactCta: 'Liên hệ',
      telemetryRight: 'PHẦN CỨNG · KHÔNG GIAN · FULL-STACK',
    },
    about: {
      heading: 'GIỚI THIỆU',
      paragraph:
        'Bắt đầu từ năm 2020 khi tình cờ khởi động Ubuntu. Hiện tại tập trung vào SecureX (mô phỏng an ninh căn cứ quân sự tại MICFEST 2025 cho Naferion), thiết bị an toàn ESP32, NASA Space Apps cùng Orbital Five, Oracle Cloud và kênh YouTube 86K+.',
    },
    highlights: { heading: 'THÀNH TỰU' },
    projects: {
      kicker: 'DỰ ÁN TIÊU BIỂU // CUỘN',
      heading: 'DỰ ÁN',
      inspectSpec: 'Xem chi tiết',
      engineeringNote: 'Ghi chú kỹ thuật:',
    },
    contact: {
      kicker: 'LIÊN HỆ TRỰC TIẾP // LUCKNOW, ẤN ĐỘ',
      heading: 'Kiểm tra mạch điện, chạy repo trực tiếp hoặc trao đổi về hệ thống.',
    },
    audio: { on: 'Nhạc BẬT', off: 'Nhạc' },
  },
  id: {
    code: 'id',
    englishName: 'Indonesian',
    nativeName: 'Bahasa Indonesia',
    shortCode: 'ID',
    nav: { about: 'Tentang', highlights: 'Sorotan', projects: 'Proyek', contact: 'Kontak' },
    modes: { plain: 'Biasa', scroll3d: '3D', overview: 'Ringkas' },
    hero: {
      line1: 'HALO, SAYA',
      line2: 'AARAV',
      subline: 'perangkat keras tertanam, perangkat lunak antariksa, dan sistem full-stack dari lucknow',
      scrollCue: 'GULIR UNTUK JELAJAH',
      contactCta: 'Hubungi',
      telemetryRight: 'HARDWARE · ANTARIKSA · FULL-STACK',
    },
    about: {
      heading: 'TENTANG',
      paragraph:
        'Dimulai tahun 2020 saat tak sengaja membuka Ubuntu. Kini mencakup SecureX (simulasi keamanan pangkalan militer di MICFEST 2025 untuk Naferion), perangkat ESP32, NASA Space Apps bersama Orbital Five, Oracle Cloud, dan 86K+ pelanggan YouTube.',
    },
    highlights: { heading: 'SOROTAN' },
    projects: {
      kicker: 'PROYEK PILIHAN // GULIR',
      heading: 'PROYEK',
      inspectSpec: 'Lihat Detail',
      engineeringNote: 'Catatan teknis:',
    },
    contact: {
      kicker: 'KONTAK LANGSUNG // LUCKNOW, INDIA',
      heading: 'Periksa rangkaian, jalankan repo langsung, atau diskusikan sistem.',
    },
    audio: { on: 'Suara ON', off: 'Suara' },
  },
};

export const LANGUAGE_LIST: SiteStrings[] = Object.values(TRANSLATIONS);
