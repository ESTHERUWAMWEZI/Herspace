export type Lang = 'en' | 'rw';

const t = {
  en: {
    // Navbar
    nav_home: 'Home',
    nav_learn: 'Learn',
    nav_ask: 'Ask',
    nav_track: 'Track My Cycle',

    // Home
    hero_title: 'Your Safe Space for Health & Wellness',
    hero_subtitle:
      'Learn about your body, get answers to your questions, and track your cycle — in a private, non-judgmental space made just for you.',
    hero_cta_learn: 'Start Learning',
    hero_cta_ask: 'Ask a Question',
    feature_learn_title: 'Learn',
    feature_learn_desc:
      'Explore topics about your body, safe choices, HIV prevention, and your menstrual cycle.',
    feature_ask_title: 'Ask',
    feature_ask_desc:
      'Get private, non-judgmental answers from our AI health guide — in English or Kinyarwanda.',
    feature_track_title: 'Track My Cycle',
    feature_track_desc:
      'Understand your cycle phases, fertile window, and predict your next period accurately.',

    // Learn
    learn_title: 'Health Library',
    learn_subtitle: 'Tap any topic to start learning',
    book1_title: 'Understanding Your Body',
    book1_desc: "Puberty, anatomy, and what's normal",
    book2_title: 'Safe Choices',
    book2_desc: 'Consent, relationships, and staying safe',
    book3_title: 'Know HIV Know Power',
    book3_desc: 'Prevention, testing, and treatment',
    book4_title: 'My Cycle My Calendar',
    book4_desc: 'Menstruation, tracking, and cycle health',

    // Ask
    ask_title: 'Ask HerSpace',
    ask_subtitle: 'Ask anything about your health — private & non-judgmental',
    ask_placeholder: 'Type your question…',
    ask_send: 'Send',
    ask_thinking: 'Thinking…',
    ask_emergency: 'Emergency? Call Isange: 3512 or RBC: 114',
    ask_welcome:
      "Hello! I'm HerSpace, your health guide. Ask me anything about your body, cycle, relationships, or health. Everything here is private and non-judgmental. 💜",

    // Tracker
    tracker_title: 'My Cycle Tracker',
    tracker_subtitle: 'Accurate Flo-style predictions tailored to your cycle',
    last_period: 'First day of your last period',
    cycle_length: 'Cycle length',
    period_length: 'Period length',
    days: 'days',
    predict_btn: 'Predict My Cycle',
    confirm_title: 'Confirm Your Details',
    confirm_msg: 'Please verify before predicting:',
    edit_btn: 'Edit',
    confirm_btn: 'Confirm & Predict',
    next_period: 'Next Period',
    ovulation_day: 'Ovulation Day',
    fertile_window: 'Fertile Window',
    phase_menstrual: 'Menstrual',
    phase_follicular: 'Follicular',
    phase_ovulation: 'Ovulation',
    phase_luteal: 'Luteal',
    safe_days: 'Today is a safer day (lower pregnancy risk)',
    danger_days: 'Today is in your fertile window (higher pregnancy risk)',
    today_is: 'Today you are on day',
    of_cycle: 'of your cycle',
    read_aloud: 'Read Aloud',
    voice_listen: '🎙 Listening…',
    voice_tap: 'Voice Input',
    voice_help: 'Say "predict", "read", or a number (21–40) for cycle length',

    // Footer
    emergency_title: 'Emergency Lines',
    isange: 'Isange One Stop Centre: 3512',
    rbc: 'Rwanda Biomedical Centre: 114',
    footer_tagline: 'A safe space for every young woman in Rwanda',
  },
  rw: {
    // Navbar
    nav_home: 'Ahabanza',
    nav_learn: 'Menya',
    nav_ask: 'Baza',
    nav_track: 'Kurikirana Isahure',

    // Home
    hero_title: 'Ahantu Heza ho Ubuzima no Kwitaho',
    hero_subtitle:
      "Menya ibijyanye n'umubiri wawe, baza ibibazo, maze ukurikire isahure yawe — ahantu heza, hatarimo gucira urubanza, hakozwemo uwe.",
    hero_cta_learn: 'Tangira Kwiga',
    hero_cta_ask: 'Baza Ikibazo',
    feature_learn_title: 'Menya',
    feature_learn_desc:
      "Shakisha amakuru y'umubiri wawe, amahitamo abogema, kwirinda HIV, n'isahure yawe.",
    feature_ask_title: 'Baza',
    feature_ask_desc:
      "Bonera ibisubizo by'ibanga ku bibazo byawe by'ubuzima bivuye ku ngenderwaho yacu ya AI.",
    feature_track_title: 'Kurikirana Isahure',
    feature_track_desc:
      "Menya inzira z'isahure yawe, igihe cyo gusenga, n'igenamigambi ry'akazi ka mbuto gukurikira.",

    // Learn
    learn_title: "Ibibazo by'Ubuzima",
    learn_subtitle: 'Kanda ku kibazo ukunde kwiga',
    book1_title: 'Kumva Umubiri Wawe',
    book1_desc: "Gukura, imiterere, n'ibisanzwe",
    book2_title: 'Amahitamo Abogema',
    book2_desc: 'Kwemera, imibanire, no kumara amahoro',
    book3_title: 'Menya HIV Ufite Ububasha',
    book3_desc: 'Kwirinda, gupima, no kuvurwa',
    book4_title: 'Isahure Yanjye Kalande Yanjye',
    book4_desc: "Akazi ka mbuto, gukurikirana, n'ubuzima bw'isahure",

    // Ask
    ask_title: 'Baza HerSpace',
    ask_subtitle: "Baza ikintu cyose ku buzima bwawe — ibanga & hatarimo gucira urubanza",
    ask_placeholder: 'Andika ikibazo cyawe…',
    ask_send: 'Ohereza',
    ask_thinking: 'Ndatekereza…',
    ask_emergency: 'Guhungabana? Hamagara Isange: 3512 cyangwa RBC: 114',
    ask_welcome:
      "Muraho! Ndi HerSpace, umujyanama wawe w'ubuzima. Mbaza ikintu cyose ku mubiri wawe, isahure, imibanire, cyangwa ubuzima. Byose hano ni ibanga kandi hatarimo gucira urubanza. 💜",

    // Tracker
    tracker_title: 'Kurikirana Isahure Yanjye',
    tracker_subtitle: "Igenamigambi ryizewe nk'iya Flo, ryoroshye kuri we",
    last_period: "Umunsi wa mbere w'akazi ka mbuto gushize",
    cycle_length: "Uburebure bw'isahure",
    period_length: "Uburebure bw'akazi ka mbuto",
    days: 'iminsi',
    predict_btn: 'Menya Isahure Yanjye',
    confirm_title: 'Emeza Amakuru Yawe',
    confirm_msg: 'Reba neza mbere yo gusuzuma:',
    edit_btn: 'Hindura',
    confirm_btn: 'Emeza & Suzuma',
    next_period: 'Akazi ka Mbuto Gakurikira',
    ovulation_day: 'Umunsi wo Gutanga Inigi',
    fertile_window: 'Igihe Cyo Gusama',
    phase_menstrual: 'Igihe cya Mbuto',
    phase_follicular: 'Igihe cya Follicular',
    phase_ovulation: 'Gutanga Inigi',
    phase_luteal: 'Igihe cya Luteal',
    safe_days: "Uyu munsi ni mwiza (ubushobozi bwo gutwita buke)",
    danger_days: "Uri mu gihe cyo gusama (ubushobozi bwo gutwita burenze)",
    today_is: 'Uyu munsi uri ku munsi wa',
    of_cycle: "w'isahure yawe",
    read_aloud: 'Soma Mu Magambo',
    voice_listen: '🎙 Numva…',
    voice_tap: 'Injiza Ijwi',
    voice_help: 'Vuga "suzuma", "soma", cyangwa inomero (21–40)',

    // Footer
    emergency_title: "Nimeri z'Ihutirwa",
    isange: 'Isange One Stop Centre: 3512',
    rbc: 'Rwanda Biomedical Centre: 114',
    footer_tagline: "Ahantu heza ku bana b'abakobwa bose mu Rwanda",
  },
} as const;

export default t;
export type TranslationKeys = keyof typeof t.en;
