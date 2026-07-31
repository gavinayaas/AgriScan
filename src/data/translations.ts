export interface TranslationDictionary {
  [key: string]: {
    appName: string;
    tagline: string;
    navScan: string;
    navAssistant: string;
    navHistory: string;
    navWeather: string;
    navDatabase: string;
    navOutbreaks: string;
    loginBtn: string;
    registerBtn: string;
    guestBtn: string;
    captureTab: string;
    uploadTab: string;
    sampleTab: string;
    analyzeBtn: string;
    analyzing: string;
    validatingImage: string;
    diseaseFound: string;
    healthyCrop: string;
    invalidImageWarning: string;
    rejectionTitle: string;
    rejectionSubtitle: string;
    symptoms: string;
    causes: string;
    chemicalTreatments: string;
    organicTreatments: string;
    preventiveMeasures: string;
    consultOfficer: string;
    downloadPDF: string;
    askAssistant: string;
    typeMessage: string;
    speakMessage: string;
    weatherRisk: string;
    diseaseRiskIndex: string;

    // Database UI
    databaseTitle: string;
    databaseSubtitle: string;
    indexedPathogens: string;
    searchDiseasePlaceholder: string;
    allCrops: string;
    allPathogens: string;
    primarySymptom: string;
    viewDetails: string;
    chemicalRemedies: string;
    organicRemedies: string;
    preventiveCare: string;
    closeBtn: string;

    // Weather UI
    weatherTitle: string;
    weatherSubtitle: string;
    liveSensorFeed: string;
    gpsLocate: string;
    searchCityPlaceholder: string;
    optimalSprayingWindow: string;
    temperature: string;
    humidity: string;
    rainfall: string;
    windSpeed: string;
    uvIndex: string;
    airQuality: string;
    fiveDayForecast: string;

    // Outbreaks UI
    outbreaksTitle: string;
    outbreaksSubtitle: string;
    alertLevel: string;
    affectedCrops: string;
    distanceAway: string;
    reportedDate: string;

    // Scan History UI
    historyTitle: string;
    historySubtitle: string;
    totalScans: string;
    searchScanPlaceholder: string;
    allSeverities: string;
    noScansFound: string;
    viewReport: string;
    deleteScan: string;
  };
}

export const TRANSLATIONS: TranslationDictionary = {
  English: {
    appName: 'Crop Disease Advisor',
    tagline: 'AI-Powered Smart Farming & Crop Health Platform',
    navScan: 'AI Scanner',
    navAssistant: 'Kisan AI Voice Assistant',
    navHistory: 'Scan History',
    navWeather: 'Weather & Disease Risk',
    navDatabase: 'Disease Library',
    navOutbreaks: 'Regional Alerts',
    loginBtn: 'Sign In',
    registerBtn: 'Create Account',
    guestBtn: 'Continue as Guest',
    captureTab: 'Camera Snap',
    uploadTab: 'Upload Photo',
    sampleTab: 'Sample Leaves',
    analyzeBtn: 'Diagnose Crop Health',
    analyzing: 'AI Analyzing Plant Health...',
    validatingImage: 'Validating image quality & plant tissue...',
    diseaseFound: 'Crop Disease Detected',
    healthyCrop: 'Healthy Crop Detected',
    invalidImageWarning: 'Invalid Image Detected',
    rejectionTitle: 'Not a Crop or Plant Image',
    rejectionSubtitle: 'Please upload a clear picture of a crop leaf, fruit, or plant tissue.',
    symptoms: 'Observed Symptoms',
    causes: 'Likely Causes',
    chemicalTreatments: 'Chemical Treatments',
    organicTreatments: 'Organic & Bio Treatments',
    preventiveMeasures: 'Preventive Actions',
    consultOfficer: 'Extension Officer Advisory',
    downloadPDF: 'Download PDF Report',
    askAssistant: 'Ask Kisan AI Assistant...',
    typeMessage: 'Type your farming question here...',
    speakMessage: 'Tap microphone to speak...',
    weatherRisk: 'Environmental Disease Risk',
    diseaseRiskIndex: 'Disease Outbreak Risk Index',

    databaseTitle: 'Crop Disease Library & Treatment Directory',
    databaseSubtitle: 'Search symptoms, biological pathogens, organic remedies, and chemical active ingredients across global crops.',
    indexedPathogens: 'Indexed Pathogens',
    searchDiseasePlaceholder: 'Search by disease name, crop, pathogen...',
    allCrops: 'All Crops',
    allPathogens: 'All Pathogens',
    primarySymptom: 'Primary Symptom',
    viewDetails: 'View Full Diagnostic Guide',
    chemicalRemedies: 'Chemical Treatments',
    organicRemedies: 'Organic & Bio Solutions',
    preventiveCare: 'Preventive Actions',
    closeBtn: 'Close Guide',

    weatherTitle: 'Weather & AI Disease Risk Dashboard',
    weatherSubtitle: 'Real-time environmental monitoring predicting fungal, bacterial, and pest infection risks.',
    liveSensorFeed: 'Live Weather Sensor Feed',
    gpsLocate: 'GPS Locate',
    searchCityPlaceholder: 'Search farm city/district...',
    optimalSprayingWindow: 'Optimal Spraying Window Today',
    temperature: 'Temperature',
    humidity: 'Humidity',
    rainfall: 'Rainfall',
    windSpeed: 'Wind Speed',
    uvIndex: 'UV Index',
    airQuality: 'Air Quality',
    fiveDayForecast: '5-Day Disease Forecast',

    outbreaksTitle: 'Regional Disease Outbreak Alerts',
    outbreaksSubtitle: 'Live geographic surveillance tracking crop epidemics reported by extension officers and AI scans.',
    alertLevel: 'Alert Level',
    affectedCrops: 'Target Crops',
    distanceAway: 'Distance Away',
    reportedDate: 'Report Date',

    historyTitle: 'Crop Health Scan Archive',
    historySubtitle: 'Historical diagnostic logs, seasonal pathogen tracking, and treatment history.',
    totalScans: 'Total Saved Scans',
    searchScanPlaceholder: 'Search past diagnostic records...',
    allSeverities: 'All Severity Levels',
    noScansFound: 'No scan reports match your criteria.',
    viewReport: 'View Detailed Report',
    deleteScan: 'Delete Log'
  },
  Tamil: {
    appName: 'பயிர் நோய் ஆலோசகர்',
    tagline: 'AI-ஆல் இயங்கும் நவீன விவசாயம் மற்றும் பயிர் ஆரோக்கிய தளம்',
    navScan: 'AI ஸ்கேனர்',
    navAssistant: 'கிசான் AI குரல் உதவியாளர்',
    navHistory: 'ஸ்கேன் வரலாறு',
    navWeather: 'வானிலை & நோய் ஆபத்து',
    navDatabase: 'நோய் நூலகம்',
    navOutbreaks: 'மண்டல எச்சரிக்கைகள்',
    loginBtn: 'உள்நுழைக',
    registerBtn: 'கணக்கு தொடங்க',
    guestBtn: 'விருந்தினராக தொடர',
    captureTab: 'கேமரா',
    uploadTab: 'படம் பதிவேற்ற',
    sampleTab: 'மாதிரி இலைகள்',
    analyzeBtn: 'பயிர் ஆரோக்கியத்தை பகுப்பாய்வு செய்க',
    analyzing: 'AI பயிர் ஆரோக்கியத்தை பகுப்பாய்வு செய்கிறது...',
    validatingImage: 'படத்தின் தரத்தை சரிபார்க்கிறது...',
    diseaseFound: 'பயிர் நோய் கண்டறியப்பட்டது',
    healthyCrop: 'ஆரோக்கியமான பயிர் கண்டறியப்பட்டது',
    invalidImageWarning: 'செல்லுபடியாகாத படம்',
    rejectionTitle: 'பயிர் அல்லது தாவர படம் அல்ல',
    rejectionSubtitle: 'தயவுசெய்து பயிர் இலை அல்லது தாவரத்தின் தெளிவான படத்தை பதிவேற்றவும்.',
    symptoms: 'கண்டறியப்பட்ட அறிகுறிகள்',
    causes: 'சாத்தியமான காரணங்கள்',
    chemicalTreatments: 'இரசாயன சிகிச்சைகள்',
    organicTreatments: 'இயற்கை & உயிர் சிகிச்சைகள்',
    preventiveMeasures: 'முன்னெச்சரிக்கை நடவடிக்கைகள்',
    consultOfficer: 'வேளாண்மை அதிகாரி ஆலோசனை',
    downloadPDF: 'PDF அறிக்கையை பதிவிறக்கு',
    askAssistant: 'கிசான் AI-யிடம் கேட்கவும்...',
    typeMessage: 'உங்கள் விவசாய கேள்வியை இங்கே தட்டச்சு செய்யவும்...',
    speakMessage: 'பேச மைக்ரோஃபோனை அழுத்தவும்...',
    weatherRisk: 'சுற்றுச்சூழல் நோய் ஆபத்து',
    diseaseRiskIndex: 'நோய் பரவல் ஆபத்து குறியீடு',

    databaseTitle: 'பயிர் நோய் நூலகம் & சிகிச்சை வழிகாட்டி',
    databaseSubtitle: 'பயிர் நோய்கள், அறிகுறிகள், இயற்கை மற்றும் இரசாயன தீர்வுகளை தேடவும்.',
    indexedPathogens: 'பதிவுசெய்யப்பட்ட நோய்கள்',
    searchDiseasePlaceholder: 'நோய் பெயர், பயிர் அல்லது கிருமியைத் தேடவும்...',
    allCrops: 'அனைத்து பயிர்களும்',
    allPathogens: 'அனைத்து நோய்களும்',
    primarySymptom: 'முக்கிய அறிகுறி',
    viewDetails: 'முழு வழிகாட்டியைப் பார்க்கவும்',
    chemicalRemedies: 'இரசாயன சிகிச்சைகள்',
    organicRemedies: 'இயற்கை மற்றும் உயிர் தீர்வுகள்',
    preventiveCare: 'முன்னெச்சரிக்கை முறைகள்',
    closeBtn: 'மூடுக',

    weatherTitle: 'வானிலை & AI நோய் ஆபத்து விவரங்கள்',
    weatherSubtitle: 'நேரலை சுற்றுச்சூழல் கண்காணிப்பு மற்றும் நோய் பரவல் கணிப்பு.',
    liveSensorFeed: 'நேரலை வானிலை தரவு',
    gpsLocate: 'GPS இருப்பிடம்',
    searchCityPlaceholder: 'நகரம் அல்லது மாவட்டத்தைத் தேடவும்...',
    optimalSprayingWindow: 'இன்றைய சிறந்த தெளிப்பு நேரம்',
    temperature: 'வெப்பநிலை',
    humidity: 'காற்றின் ஈரம்',
    rainfall: 'மழைப்பொழிவு',
    windSpeed: 'காற்றின் வேகம்',
    uvIndex: 'UV குறியீடு',
    airQuality: 'காற்றின் தரம்',
    fiveDayForecast: '5 நாள் நோய் முன்னறிவிப்பு',

    outbreaksTitle: 'மண்டல நோய் பரவல் எச்சரிக்கைகள்',
    outbreaksSubtitle: 'வேளாண் அதிகாரிகள் மற்றும் AI ஸ்கேன்கள் மூலம் பதிவுசெய்யப்பட்ட நோய்கள்.',
    alertLevel: 'எச்சரிக்கை நிலை',
    affectedCrops: 'பாதிக்கப்பட்ட பயிர்கள்',
    distanceAway: 'தொலைவு',
    reportedDate: 'அறிவிக்கப்பட்ட தேதி',

    historyTitle: 'பயிர் ஆரோக்கிய ஸ்கேன் காப்பகம்',
    historySubtitle: 'முந்தைய கண்டறிதல் பதிவுகள் மற்றும் சிகிச்சை வரலாறுகள்.',
    totalScans: 'மொத்த சேமிக்கப்பட்ட ஸ்கேன்கள்',
    searchScanPlaceholder: 'முந்தைய பதிவுகளை தேடவும்...',
    allSeverities: 'அனைத்து நிலைகளும்',
    noScansFound: 'பதிவுகள் எதுவும் கிடைக்கவில்லை.',
    viewReport: 'அறிக்கையைப் பார்க்கவும்',
    deleteScan: 'நீக்குக'
  },
  Hindi: {
    appName: 'फसल रोग सलाहकार',
    tagline: 'एआई-संचालित स्मार्ट कृषि और फसल स्वास्थ्य मंच',
    navScan: 'एआई स्कैनर',
    navAssistant: 'किसान एआई आवाज सहायक',
    navHistory: 'स्कैन इतिहास',
    navWeather: 'मौसम और रोग जोखिम',
    navDatabase: 'रोग पुस्तकालय',
    navOutbreaks: 'क्षेत्रीय चेतावनियाँ',
    loginBtn: 'साइन इन करें',
    registerBtn: 'खाता बनाएं',
    guestBtn: 'अतिथि के रूप में जारी रखें',
    captureTab: 'कैमरा',
    uploadTab: 'फोटो अपलोड करें',
    sampleTab: 'नमूना पत्तियां',
    analyzeBtn: 'फसल स्वास्थ्य का निदान करें',
    analyzing: 'एआई फसल स्वास्थ्य का विश्लेषण कर रहा है...',
    validatingImage: 'छवि की पुष्टि की जा रही है...',
    diseaseFound: 'फसल रोग का पता चला',
    healthyCrop: 'स्वस्थ फसल पाई गई',
    invalidImageWarning: 'अमान्य छवि पाई गई',
    rejectionTitle: 'फसल या पौधे की छवि नहीं है',
    rejectionSubtitle: 'कृपया किसी फसल की पत्ती या पौधे की स्पष्ट तस्वीर अपलोड करें।',
    symptoms: 'देखे गए लक्षण',
    causes: 'संभावित कारण',
    chemicalTreatments: 'रासायनिक उपचार',
    organicTreatments: 'जैविक और बायो उपचार',
    preventiveMeasures: 'निवारक उपाय',
    consultOfficer: 'कृषि अधिकारी सलाह',
    downloadPDF: 'पीडीएफ रिपोर्ट डाउनलोड करें',
    askAssistant: 'किसान एआई से पूछें...',
    typeMessage: 'अपना कृषि प्रश्न यहाँ टाइप करें...',
    speakMessage: 'बोलने के लिए माइक दबाएं...',
    weatherRisk: 'पर्यावरणीय रोग का खतरा',
    diseaseRiskIndex: 'रोग प्रकोप जोखिम सूचकांक',

    databaseTitle: 'फसल रोग पुस्तकालय और उपचार निर्देशिका',
    databaseSubtitle: 'लक्षणों, जैविक रोगजनकों, जैविक और रासायनिक उपचारों की खोज करें।',
    indexedPathogens: 'सूचीबद्ध रोगजनक',
    searchDiseasePlaceholder: 'रोग के नाम, फसल या रोगजनक द्वारा खोजें...',
    allCrops: 'सभी फसलें',
    allPathogens: 'सभी रोगजनक',
    primarySymptom: 'प्राथमिक लक्षण',
    viewDetails: 'पूर्ण निदान निर्देशिका देखें',
    chemicalRemedies: 'रासायनिक उपचार',
    organicRemedies: 'जैविक समाधान',
    preventiveCare: 'निवारक उपाय',
    closeBtn: 'बंद करें',

    weatherTitle: 'मौसम और एआई रोग जोखिम डैशबोर्ड',
    weatherSubtitle: 'वास्तविक समय में पर्यावरणीय निगरानी और कवक एवं कीट जोखिम पूर्वानुमान।',
    liveSensorFeed: 'लाइव मौसम सेंसर फ़ीड',
    gpsLocate: 'जीपीएस स्थान',
    searchCityPlaceholder: 'शहर या जिला खोजें...',
    optimalSprayingWindow: 'आज का अनुकूल छिड़काव समय',
    temperature: 'तापमान',
    humidity: 'आर्द्रता',
    rainfall: 'वर्षा',
    windSpeed: 'हवा की गति',
    uvIndex: 'यूवी इंडेक्स',
    airQuality: 'वायु गुणवत्ता',
    fiveDayForecast: '5-दिवसीय रोग पूर्वानुमान',

    outbreaksTitle: 'क्षेत्रीय रोग प्रकोप चेतावनियाँ',
    outbreaksSubtitle: 'कृषि अधिकारियों और एआई स्कैन द्वारा दर्ज महामारी ट्रैकिंग।',
    alertLevel: 'चेतावनी स्तर',
    affectedCrops: 'प्रभावित फसलें',
    distanceAway: 'दूरी',
    reportedDate: 'रिपोर्ट की तारीख',

    historyTitle: 'फसल स्वास्थ्य स्कैन संग्रह',
    historySubtitle: 'निदान रिकॉर्ड, मौसमी रोगजनक ट्रैकिंग और उपचार इतिहास।',
    totalScans: 'कुल सहेजे गए स्कैन',
    searchScanPlaceholder: 'पुराने रिकॉर्ड खोजें...',
    allSeverities: 'सभी गंभीरता स्तर',
    noScansFound: 'कोई स्कैन रिकॉर्ड नहीं मिला।',
    viewReport: 'विस्तृत रिपोर्ट देखें',
    deleteScan: 'हटाएं'
  },
  Spanish: {
    appName: 'Asesor de Enfermedades de Cultivos',
    tagline: 'Plataforma Agrícola Inteligente impulsada por IA',
    navScan: 'Escáner IA',
    navAssistant: 'Asistente de Voz IA',
    navHistory: 'Historial',
    navWeather: 'Clima y Riesgos',
    navDatabase: 'Biblioteca de Enfermedades',
    navOutbreaks: 'Alertas Regionales',
    loginBtn: 'Iniciar Sesión',
    registerBtn: 'Crear Cuenta',
    guestBtn: 'Continuar como Invitado',
    captureTab: 'Cámara',
    uploadTab: 'Subir Foto',
    sampleTab: 'Muestras',
    analyzeBtn: 'Diagnosticar Cultivo',
    analyzing: 'IA Analizando la salud del cultivo...',
    validatingImage: 'Validando calidad e imagen de la planta...',
    diseaseFound: 'Enfermedad Detectada',
    healthyCrop: 'Cultivo Sano',
    invalidImageWarning: 'Imagen No Válida',
    rejectionTitle: 'No es una imagen de cultivo',
    rejectionSubtitle: 'Por favor suba una foto clara de una hoja o planta agrícola.',
    symptoms: 'Síntomas Observados',
    causes: 'Causas Probables',
    chemicalTreatments: 'Tratamientos Químicos',
    organicTreatments: 'Tratamientos Orgánicos',
    preventiveMeasures: 'Medidas Preventivas',
    consultOfficer: 'Asesoría Agrónoma Local',
    downloadPDF: 'Descargar Informe PDF',
    askAssistant: 'Preguntar al Asistente IA...',
    typeMessage: 'Escriba su consulta agrícola...',
    speakMessage: 'Toque el micrófono para hablar...',
    weatherRisk: 'Riesgo Ambiental de Enfermedades',
    diseaseRiskIndex: 'Índice de Riesgo de Brotes',

    databaseTitle: 'Biblioteca de Enfermedades y Tratamientos',
    databaseSubtitle: 'Busque síntomas, patógenos biológicos y remedios agrícolas.',
    indexedPathogens: 'Patógenos Registrados',
    searchDiseasePlaceholder: 'Buscar por enfermedad, cultivo, patógeno...',
    allCrops: 'Todos los Cultivos',
    allPathogens: 'Todos los Patógenos',
    primarySymptom: 'Síntoma Principal',
    viewDetails: 'Ver Guía Completa',
    chemicalRemedies: 'Tratamientos Químicos',
    organicRemedies: 'Soluciones Orgánicas',
    preventiveCare: 'Acciones Preventivas',
    closeBtn: 'Cerrar',

    weatherTitle: 'Panel de Clima y Riesgo de Enfermedades',
    weatherSubtitle: 'Monitoreo ambiental en tiempo real y predicción de brotes.',
    liveSensorFeed: 'Datos Meteorológicos en Vivo',
    gpsLocate: 'Ubicación GPS',
    searchCityPlaceholder: 'Buscar ciudad o distrito...',
    optimalSprayingWindow: 'Ventana Óptima de Fumigación Hoy',
    temperature: 'Temperatura',
    humidity: 'Humedad',
    rainfall: 'Lluvia',
    windSpeed: 'Viento',
    uvIndex: 'Índice UV',
    airQuality: 'Calidad del Aire',
    fiveDayForecast: 'Pronóstico a 5 Días',

    outbreaksTitle: 'Alertas de Brotes Regionales',
    outbreaksSubtitle: 'Seguimiento de epidemias reportadas por técnicos agrícolas.',
    alertLevel: 'Nivel de Alerta',
    affectedCrops: 'Cultivos Afectados',
    distanceAway: 'Distancia',
    reportedDate: 'Fecha de Reporte',

    historyTitle: 'Archivo de Escaneos de Cultivos',
    historySubtitle: 'Registro de diagnósticos e historial de tratamientos.',
    totalScans: 'Escaneos Guardados',
    searchScanPlaceholder: 'Buscar registros anteriores...',
    allSeverities: 'Todos los Niveles',
    noScansFound: 'No se encontraron registros.',
    viewReport: 'Ver Reporte',
    deleteScan: 'Eliminar'
  },
  Swahili: {
    appName: 'Mshauri wa Magonjwa ya Mazao',
    tagline: 'Jukwaa la Kilimo Hifadhi na Akili Bandia',
    navScan: 'Kipima Akili Bandia',
    navAssistant: 'Msaidizi wa Sauti Kisan AI',
    navHistory: 'Kumbukumbu',
    navWeather: 'Hali ya Hewa na Hatari',
    navDatabase: 'Maktaba ya Magonjwa',
    navOutbreaks: 'Tahadhari za Eneo',
    loginBtn: 'Ingia',
    registerBtn: 'Fungua Akaunti',
    guestBtn: 'Endelea kama Mgeni',
    captureTab: 'Piga Picha',
    uploadTab: 'Pakia Picha',
    sampleTab: 'Sampuli',
    analyzeBtn: 'Pima Afya ya Zao',
    analyzing: 'Inachunguza afya ya zao...',
    validatingImage: 'Inahakiki picha ya mmea...',
    diseaseFound: 'Ugonjwa Umegunduliwa',
    healthyCrop: 'Zao Liko Salama',
    invalidImageWarning: 'Picha Siyo Sahihi',
    rejectionTitle: 'Siyo Picha ya Zao au Mmea',
    rejectionSubtitle: 'Tafadhali pakia picha ya jani au mmea wa kilimo.',
    symptoms: 'Dalili Zinazoonekana',
    causes: 'Visababishi',
    chemicalTreatments: 'Tiba za Kimatibabu',
    organicTreatments: 'Tiba za Asili',
    preventiveMeasures: 'Hatua za Kinga',
    consultOfficer: 'Ushauri wa Afisa Kilimo',
    downloadPDF: 'Pakua Ripoti ya PDF',
    askAssistant: 'Uliza Msaidizi wa AI...',
    typeMessage: 'Andika swali lako la kilimo hapa...',
    speakMessage: 'Bofya maikrofoni kuongea...',
    weatherRisk: 'Hatari ya Magonjwa na Hali ya Hewa',
    diseaseRiskIndex: 'Kiwango cha Hatari ya Magonjwa',

    databaseTitle: 'Maktaba ya Magonjwa ya Mazao na Matibabu',
    databaseSubtitle: 'Tafuta dalili, visababishi vya kibiolojia na tiba za kilimo.',
    indexedPathogens: 'Magonjwa Yaliyosajiliwa',
    searchDiseasePlaceholder: 'Tafuta kwa jina la ugonjwa au zao...',
    allCrops: 'Mazao Yote',
    allPathogens: 'Magonjwa Yote',
    primarySymptom: 'Dalili Kuu',
    viewDetails: 'Soma Mwongozo Kamili',
    chemicalRemedies: 'Tiba za Kimatibabu',
    organicRemedies: 'Tiba za Asili',
    preventiveCare: 'Hatua za Kinga',
    closeBtn: 'Funga',

    weatherTitle: 'Dashibodi ya Hali ya Hewa na Hatari',
    weatherSubtitle: 'Ufuatiliaji wa hali ya hewa na utabiri wa mlipuko wa magonjwa.',
    liveSensorFeed: 'Taarifa za Hali ya Hewa',
    gpsLocate: 'Eneo la GPS',
    searchCityPlaceholder: 'Tafuta mji au wilaya...',
    optimalSprayingWindow: 'Muda Bora wa Kupiga Dawa Leo',
    temperature: 'Joto',
    humidity: 'Unyevu wa Hewa',
    rainfall: 'Mvua',
    windSpeed: 'Kasi ya Upepo',
    uvIndex: 'Kiwango cha UV',
    airQuality: 'Ubora wa Hewa',
    fiveDayForecast: 'Utabiri wa Siku 5',

    outbreaksTitle: 'Tahadhari za Magonjwa Eneoni',
    outbreaksSubtitle: 'Ufuatiliaji wa magonjwa yaliyoripotiwa na maafisa kilimo.',
    alertLevel: 'Kiwango cha Tahadhari',
    affectedCrops: 'Mazao Yaliyoathirika',
    distanceAway: 'Umbali',
    reportedDate: 'Tarehe ya Taarifa',

    historyTitle: 'Kumbukumbu za Vipimo vya Mazao',
    historySubtitle: 'Taarifa za vipimo vilivyopita na matibabu.',
    totalScans: 'Jumla ya Vipimo',
    searchScanPlaceholder: 'Tafuta vipimo vya zamani...',
    allSeverities: 'Viwango Vyote',
    noScansFound: 'Hakuna taarifa zilizopatikana.',
    viewReport: 'Angalia Ripoti',
    deleteScan: 'Futa'
  },
  French: {
    appName: 'Conseiller Maladies des Cultures',
    tagline: 'Plateforme d\'Agriculture Intelligente par IA',
    navScan: 'Scanner IA',
    navAssistant: 'Assistant Vocal Kisan IA',
    navHistory: 'Historique',
    navWeather: 'Météo et Risques',
    navDatabase: 'Bibliothèque des Maladies',
    navOutbreaks: 'Alertes Régionales',
    loginBtn: 'Se Connecter',
    registerBtn: 'Créer un Compte',
    guestBtn: 'Continuer en Invité',
    captureTab: 'Caméra',
    uploadTab: 'Télécharger',
    sampleTab: 'Échantillons',
    analyzeBtn: 'Diagnostiquer la Culture',
    analyzing: 'L\'IA analyse la santé des plantes...',
    validatingImage: 'Validation de l\'image de la plante...',
    diseaseFound: 'Maladie Détectée',
    healthyCrop: 'Culture Saine',
    invalidImageWarning: 'Image Invalide',
    rejectionTitle: 'Image non conforme',
    rejectionSubtitle: 'Veuillez télécharger une photo claire d\'une feuille ou plante.',
    symptoms: 'Symptômes Observés',
    causes: 'Causes Probables',
    chemicalTreatments: 'Traitements Chimiques',
    organicTreatments: 'Traitements Biologiques',
    preventiveMeasures: 'Mesures Préventives',
    consultOfficer: 'Conseil de l\'Agent Agricole',
    downloadPDF: 'Télécharger Rapport PDF',
    askAssistant: 'Poser une question à l\'IA...',
    typeMessage: 'Tapez votre question agricole...',
    speakMessage: 'Appuyez sur le micro pour parler...',
    weatherRisk: 'Risque Environnemental de Maladie',
    diseaseRiskIndex: 'Indice de Risque d\'Épidémie',

    databaseTitle: 'Bibliothèque des Maladies & Traitements',
    databaseSubtitle: 'Recherchez symptômes, pathogènes et remèdes biologiques.',
    indexedPathogens: 'Pathogènes Répertoriés',
    searchDiseasePlaceholder: 'Rechercher par maladie, culture, pathogène...',
    allCrops: 'Toutes les Cultures',
    allPathogens: 'Tous les Pathogènes',
    primarySymptom: 'Symptôme Principal',
    viewDetails: 'Voir le Guide Complet',
    chemicalRemedies: 'Traitements Chimiques',
    organicRemedies: 'Solutions Biologiques',
    preventiveCare: 'Mesures Préventives',
    closeBtn: 'Fermer',

    weatherTitle: 'Tableau Météo & Risques épidémiques',
    weatherSubtitle: 'Suivi environnemental en temps réel et prévisions de risque.',
    liveSensorFeed: 'Données Météo en Direct',
    gpsLocate: 'Localisation GPS',
    searchCityPlaceholder: 'Rechercher ville ou région...',
    optimalSprayingWindow: 'Créneau Idéal de Traitement Aujourd\'hui',
    temperature: 'Température',
    humidity: 'Humidité',
    rainfall: 'Pluie',
    windSpeed: 'Vitesse du Vent',
    uvIndex: 'Indice UV',
    airQuality: 'Qualité de l\'Air',
    fiveDayForecast: 'Prévisions à 5 Jours',

    outbreaksTitle: 'Alertes d\'Épidémies Régionales',
    outbreaksSubtitle: 'Surveillance géographique des épidémies signalées.',
    alertLevel: 'Niveau d\'Alerte',
    affectedCrops: 'Cultures Touchées',
    distanceAway: 'Distance',
    reportedDate: 'Date de Signalement',

    historyTitle: 'Archives des Diagnostics Agricoles',
    historySubtitle: 'Historique des analyses et traitements enregistrés.',
    totalScans: 'Analyses Enregistrées',
    searchScanPlaceholder: 'Rechercher dans l\'historique...',
    allSeverities: 'Tous les Niveaux',
    noScansFound: 'Aucun résultat trouvé.',
    viewReport: 'Voir le Rapport',
    deleteScan: 'Supprimer'
  },
  Portuguese: {
    appName: 'Consultor de Doenças Agrícolas',
    tagline: 'Plataforma de Agricultura Inteligente com IA',
    navScan: 'Scanner IA',
    navAssistant: 'Assistente de Voz IA',
    navHistory: 'Histórico',
    navWeather: 'Clima e Riscos',
    navDatabase: 'Biblioteca de Doenças',
    navOutbreaks: 'Alertas Regionais',
    loginBtn: 'Entrar',
    registerBtn: 'Criar Conta',
    guestBtn: 'Continuar como Convidado',
    captureTab: 'Câmera',
    uploadTab: 'Enviar Foto',
    sampleTab: 'Amostras',
    analyzeBtn: 'Diagnosticar Cultura',
    analyzing: 'IA analisando a saúde da planta...',
    validatingImage: 'Validando imagem da planta...',
    diseaseFound: 'Doença Detectada',
    healthyCrop: 'Cultura Saudável',
    invalidImageWarning: 'Imagem Inválida',
    rejectionTitle: 'Não é uma imagem de planta',
    rejectionSubtitle: 'Por favor envie uma foto clara de uma folha ou planta agrícola.',
    symptoms: 'Sintomas Observados',
    causes: 'Causas Prováveis',
    chemicalTreatments: 'Tratamientos Químicos',
    organicTreatments: 'Tratamentos Orgânicos',
    preventiveMeasures: 'Medidas Preventivas',
    consultOfficer: 'Orientação do Técnico Agrícola',
    downloadPDF: 'Baixar Relatório PDF',
    askAssistant: 'Perguntar ao Assistente IA...',
    typeMessage: 'Digite sua pergunta agrícola...',
    speakMessage: 'Toque no microfone para falar...',
    weatherRisk: 'Risco Ambiental de Doenças',
    diseaseRiskIndex: 'Índice de Risco de Surtos',

    databaseTitle: 'Biblioteca de Doenças e Guia de Tratamentos',
    databaseSubtitle: 'Pesquise sintomas, patógenos e soluções agrícolas.',
    indexedPathogens: 'Patógenos Registrados',
    searchDiseasePlaceholder: 'Pesquisar por doença, cultura, patógeno...',
    allCrops: 'Todas as Culturas',
    allPathogens: 'Todos os Patógenos',
    primarySymptom: 'Sintoma Principal',
    viewDetails: 'Ver Guia Completo',
    chemicalRemedies: 'Tratamentos Químicos',
    organicRemedies: 'Soluções Orgânicas',
    preventiveCare: 'Ações Preventivas',
    closeBtn: 'Fechar',

    weatherTitle: 'Painel de Clima e Risco de Doenças',
    weatherSubtitle: 'Monitoramento ambiental em tempo real e previsão de surtos.',
    liveSensorFeed: 'Dados Meteorológicos em Tempo Real',
    gpsLocate: 'Localização GPS',
    searchCityPlaceholder: 'Pesquisar cidade ou região...',
    optimalSprayingWindow: 'Janela Ideal de Pulverização Hoje',
    temperature: 'Temperatura',
    humidity: 'Umidade',
    rainfall: 'Chuva',
    windSpeed: 'Vento',
    uvIndex: 'Índice UV',
    airQuality: 'Qualidade do Ar',
    fiveDayForecast: 'Previsão de 5 Dias',

    outbreaksTitle: 'Alertas de Surtos Regionais',
    outbreaksSubtitle: 'Acompanhamento de epidemias relatadas por agrônomos.',
    alertLevel: 'Nível de Alerta',
    affectedCrops: 'Culturas Afetadas',
    distanceAway: 'Distância',
    reportedDate: 'Data do Relatório',

    historyTitle: 'Arquivo de Diagnósticos Agrícolas',
    historySubtitle: 'Histórico de verificações e tratamentos salvos.',
    totalScans: 'Diagnósticos Salvos',
    searchScanPlaceholder: 'Pesquisar histórico...',
    allSeverities: 'Todos os Níveis',
    noScansFound: 'Nenhum registro encontrado.',
    viewReport: 'Ver Relatório',
    deleteScan: 'Excluir'
  }
};

export const CROP_TRANSLATIONS: Record<string, Record<string, string>> = {
  Tomato: {
    Tamil: 'தக்காளி',
    Hindi: 'टमाटर',
    Spanish: 'Tomate',
    Swahili: 'Nyanya',
    French: 'Tomate',
    Portuguese: 'Tomate'
  },
  'Rice (Paddy)': {
    Tamil: 'நெல் (அரிசி)',
    Hindi: 'चावल (धान)',
    Spanish: 'Arroz (Arrozal)',
    Swahili: 'Mchele',
    French: 'Riz (Paddy)',
    Portuguese: 'Arroz'
  },
  Potato: {
    Tamil: 'உருளைக்கிழங்கு',
    Hindi: 'आलू',
    Spanish: 'Patata',
    Swahili: 'Viazi',
    French: 'Pomme de terre',
    Portuguese: 'Batata'
  },
  Wheat: {
    Tamil: 'கோதுமை',
    Hindi: 'गेहूं',
    Spanish: 'Trigo',
    Swahili: 'Ngano',
    French: 'Blé',
    Portuguese: 'Trigo'
  },
  'Maize (Corn)': {
    Tamil: 'சோளம் (மக்காச்சோளம்)',
    Hindi: 'मक्का',
    Spanish: 'Maíz',
    Swahili: 'Mahindi',
    French: 'Maïs',
    Portuguese: 'Milho'
  },
  Cotton: {
    Tamil: 'பருத்தி',
    Hindi: 'कपास',
    Spanish: 'Algodón',
    Swahili: 'Pamba',
    French: 'Coton',
    Portuguese: 'Algodão'
  }
};

export const CATEGORY_TRANSLATIONS: Record<string, Record<string, string>> = {
  Fungal: {
    Tamil: 'பூஞ்சை நோய்',
    Hindi: 'फंगल (फफूंद)',
    Spanish: 'Fúngico',
    Swahili: 'Kuvu',
    French: 'Fongique',
    Portuguese: 'Fúngico'
  },
  Bacterial: {
    Tamil: 'பாக்டீரியா நோய்',
    Hindi: 'बैक्टीरियल (जीवाणु)',
    Spanish: 'Bacteriano',
    Swahili: 'Bakteria',
    French: 'Bactérien',
    Portuguese: 'Bacteriano'
  },
  Viral: {
    Tamil: 'வைரஸ் நோய்',
    Hindi: 'वायरल (विषाणु)',
    Spanish: 'Viral',
    Swahili: 'Virusi',
    French: 'Viral',
    Portuguese: 'Viral'
  },
  'Pest Damage': {
    Tamil: 'பூச்சி சேதம்',
    Hindi: 'कीट का प्रकोप',
    Spanish: 'Daño por Plagas',
    Swahili: 'Uharibifu wa Wadudu',
    French: 'Dégâts d\'Insectes',
    Portuguese: 'Dano por Pragas'
  }
};

export const DISEASE_TRANSLATIONS: Record<string, Record<string, string>> = {
  'Tomato Early Blight': {
    Tamil: 'தக்காளி ஆரம்பகால கரிதாள் நோய்',
    Hindi: 'टमाटर अगेती झुलसा रोग',
    Spanish: 'Tizón Temprano del Tomate',
    Swahili: 'Mnyopio wa Mapema wa Nyanya',
    French: 'Alternariose de la Tomate',
    Portuguese: 'Pinta Preta do Tomate'
  },
  'Tomato Leaf Curl Virus': {
    Tamil: 'தக்காளி இலை சுருள் வைரஸ்',
    Hindi: 'टमाटर पत्ती मोड़क वायरस',
    Spanish: 'Virus del Rizado del Tomate',
    Swahili: 'Virusi vya Kujikunja Majani ya Nyanya',
    French: 'Virus de l\'Enroulement de la Tomate',
    Portuguese: 'Vírus do Enrolamento do Tomate'
  },
  'Rice Blast': {
    Tamil: 'நெல் குலை நோய் (பிளாஸ்ட்)',
    Hindi: 'धान का ब्लास्ट रोग',
    Spanish: 'Piricularia del Arroz',
    Swahili: 'Kimeta cha Mchele',
    French: 'Pyriculariose du Riz',
    Portuguese: 'Brusone do Arroz'
  },
  'Bacterial Leaf Blight': {
    Tamil: 'பாக்டீரியா இலை கரிதாள் நோய்',
    Hindi: 'जीवाणु पत्ती झुलसा रोग',
    Spanish: 'Tizón Bacteriano de la Hoja',
    Swahili: 'Mnyopio wa Bakteria wa Majani',
    French: 'Brûlure Bactérienne des Feuilles',
    Portuguese: 'Crestamento Bacteriano'
  },
  'Potato Late Blight': {
    Tamil: 'உருளைக்கிழங்கு பின்தங்கிய பிளைட் நோய்',
    Hindi: 'आलू पछेती झुलसा रोग',
    Spanish: 'Tizón Tardío de la Patata',
    Swahili: 'Mnyopio wa Chelewa wa Viazi',
    French: 'Mildiou de la Pomme de Terre',
    Portuguese: 'Requeima da Batata'
  },
  'Wheat Rust (Puccinia)': {
    Tamil: 'கோதுமை துரு நோய்',
    Hindi: 'गेहूं का गेरूई/रस्ट रोग',
    Spanish: 'Roya del Trigo',
    Swahili: 'Rutu ya Ngano',
    French: 'Rouille du Blé',
    Portuguese: 'Ferrugem do Trigo'
  },
  'Fall Armyworm Damage': {
    Tamil: 'படைப்புழு தாக்குதல்',
    Hindi: 'फॉल आर्मीवर्म का प्रकोप',
    Spanish: 'Daño por Gusano Cogollero',
    Swahili: 'Uharibifu wa Viwavi Jeshi',
    French: 'Dégâts de Chenille Légionnaire',
    Portuguese: 'Dano da Lagarta-do-Cartucho'
  },
  'Cotton Bacterial Blight': {
    Tamil: 'பருத்தி பாக்டீரியா கரிதாள் நோய்',
    Hindi: 'कपास जीवाणु झुलसा रोग',
    Spanish: 'Tizón Bacteriano del Algodón',
    Swahili: 'Mnyopio wa Bakteria wa Pamba',
    French: 'Nécrose Bactérienne du Coton',
    Portuguese: 'Bacteriose do Algodão'
  },
  'Banana Black Sigatoka': {
    Tamil: 'வாழை கருப்பு சிகடோகா நோய்',
    Hindi: 'केला ब्लैक सिगाटोका रोग',
    Spanish: 'Sigatoka Negra del Plátano',
    Swahili: 'Ugonjwa wa Sigatoka Mweusi wa Ndizi',
    French: 'Maladie de Sigatoka Noir du Bananier',
    Portuguese: 'Mal-de-Sigatoka-Negra da Bananeira'
  },
  'Apple Scab': {
    Tamil: 'ஆப்பிள் சொறி நோய் (Scab)',
    Hindi: 'सेब का स्कैब रोग',
    Spanish: 'Sarna del Manzano',
    Swahili: 'Ukurutu wa Tofaa',
    French: 'Tavelure du Pommier',
    Portuguese: 'Sarna da Maçã'
  },
  'Banana Sigatoka Disease': {
    Tamil: 'வாழை சிகடோகா இலைப்புள்ளி நோய்',
    Hindi: 'केला सिगाटोका रोग',
    Spanish: 'Sigatoka del Plátano',
    Swahili: 'Ugonjwa wa Sigatoka wa Ndizi',
    French: 'Maladie de Sigatoka du Bananier',
    Portuguese: 'Mal-de-Sigatoka da Bananeira'
  },
  'Chilli Leaf Curl Virus': {
    Tamil: 'மிளகாய் இலை சுருள் வைரஸ்',
    Hindi: 'मिर्च पत्ती मोड़क रोग',
    Spanish: 'Virus del Rizado del Chile',
    Swahili: 'Virusi vya Kujikunja Majani ya Pilipili',
    French: 'Virus de l\'Enroulement du Piment',
    Portuguese: 'Vírus do Enrolamento da Pimenta'
  },
  'Citrus Canker': {
    Tamil: 'எலுமிச்சை கேங்கர் நோய்',
    Hindi: 'नींबू कैंकर रोग',
    Spanish: 'Cancro de los Cítricos',
    Swahili: 'Kansa ya Matunda ya Machungwa',
    French: 'Chancre des Agrumes',
    Portuguese: 'Cancro Cítrico'
  },
  'Mango Anthracnose': {
    Tamil: 'மாம்பழ ஆந்த்ராக்னோஸ் கருப்பு கறை நோய்',
    Hindi: 'आम एंथ्रेक्नोज रोग',
    Spanish: 'Antracnosis del Mango',
    Swahili: 'Kimeta cha Mwembe',
    French: 'Anthracnose du Manguier',
    Portuguese: 'Antracnose da Manga'
  },
  'Papaya Ringspot Virus': {
    Tamil: 'பப்பாளி வளையப்புள்ளி வைரஸ்',
    Hindi: 'पपीता रिंगस्पॉट रोग',
    Spanish: 'Virus de la Mancha Anular de la Papaya',
    Swahili: 'Virusi vya Madoa ya Papai',
    French: 'Virus des Taches Ring-spot de la Papaye',
    Portuguese: 'Vírus da Mancha Anular da Mamão'
  },
  'Sugarcane Red Rot': {
    Tamil: 'கரும்பு செவ்வழுகல் நோய்',
    Hindi: 'गन्ना लाल सड़न रोग',
    Spanish: 'Pudrición Roja de la Caña',
    Swahili: 'Oza Nyekundu ya Mwao',
    French: 'Pourriture Rouge de la Canne à Sucre',
    Portuguese: 'Podridão-Vermelha da Cana'
  },
  'Grape Powdery Mildew': {
    Tamil: 'திராட்சை சாம்பல் நோய் (Powdery Mildew)',
    Hindi: 'अंगूर पाउडर फफूंदी रोग',
    Spanish: 'Oídio de la Vid',
    Swahili: 'Ugonjwa wa Unga wa Zabibu',
    French: 'Oïdium de la Vigne',
    Portuguese: 'Oídio da Videira'
  },
  'Groundnut Tikka Leaf Spot': {
    Tamil: 'நிலக்கடலை டிக்கா இலைப்புள்ளி நோய்',
    Hindi: 'मूंगफली टिक्का रोग',
    Spanish: 'Mancha de Tikka del Cacahuate',
    Swahili: 'Madoa ya Tikka ya Karanga',
    French: 'Tikka de l\'Arachide',
    Portuguese: 'Mancha-Tikka do Amendoim'
  },
  'Tomato Late Blight Outbreak': {
    Tamil: 'தக்காளி பின்தங்கிய கரிதாள் நோய் பரவல்',
    Hindi: 'टमाटर पछेती झुलसा प्रकोप',
    Spanish: 'Brote de Tizón Tardío del Tomate',
    Swahili: 'Mlipuko wa Mnyopio wa Chelewa wa Nyanya',
    French: 'Épidémie de Mildiou de la Tomate',
    Portuguese: 'Surto de Requeima do Tomate'
  },
  'Tomato Late Blight (Phytophthora infestans)': {
    Tamil: 'தக்காளி பின்தங்கிய கரிதாள் நோய் (Phytophthora infestans)',
    Hindi: 'टमाटर पछेती झुलसा (Phytophthora infestans)',
    Spanish: 'Tizón Tardío del Tomate (Phytophthora infestans)',
    Swahili: 'Mnyopio wa Chelewa wa Nyanya (Phytophthora infestans)',
    French: 'Mildiou de la Tomate (Phytophthora infestans)',
    Portuguese: 'Requeima do Tomate (Phytophthora infestans)'
  },
  'Rice Blast Epidemic Alert': {
    Tamil: 'நெல் குலை நோய் அவசர எச்சரிக்கை',
    Hindi: 'धान का ब्लास्ट प्रकोप चेतावनी',
    Spanish: 'Alerta de Piricularia del Arroz',
    Swahili: 'Tahadhari ya Ugonjwa wa Mchele',
    French: 'Alerte Pyriculariose du Riz',
    Portuguese: 'Alerta de Brusone do Arroz'
  },
  'Rice Blast Disease (Magnaporthe oryzae)': {
    Tamil: 'நெல் குலை நோய் (Magnaporthe oryzae)',
    Hindi: 'धान का ब्लास्ट रोग (Magnaporthe oryzae)',
    Spanish: 'Piricularia del Arroz (Magnaporthe oryzae)',
    Swahili: 'Ugonjwa wa Mchele (Magnaporthe oryzae)',
    French: 'Pyriculariose du Riz (Magnaporthe oryzae)',
    Portuguese: 'Brusone do Arroz (Magnaporthe oryzae)'
  },
  'Fall Armyworm Infestation': {
    Tamil: 'படைப்புழு தாக்குதல் எச்சரிக்கை',
    Hindi: 'फॉल आर्मीवर्म का प्रकोप',
    Spanish: 'Infestación de Gusano Cogollero',
    Swahili: 'Uvamizi wa Viwavi Jeshi',
    French: 'Infestation de Chenille Légionnaire',
    Portuguese: 'Infestação da Lagarta-do-Cartucho'
  },
  'Fall Armyworm (Spodoptera frugiperda)': {
    Tamil: 'படைப்புழு (Spodoptera frugiperda)',
    Hindi: 'फॉल आर्मीवर्म (Spodoptera frugiperda)',
    Spanish: 'Gusano Cogollero (Spodoptera frugiperda)',
    Swahili: 'Kiwavi Jeshi (Spodoptera frugiperda)',
    French: 'Chenille Légionnaire (Spodoptera frugiperda)',
    Portuguese: 'Lagarta-do-Cartucho (Spodoptera frugiperda)'
  },
  'Rugose Spiraling Whitefly Alert': {
    Tamil: 'சுருள் வெள்ளை ஈ அவசர எச்சரிக்கை',
    Hindi: 'रुगोस स्पाइरलिंग सफेद मक्खी चेतावनी',
    Spanish: 'Alerta de Mosca Blanca Espiral',
    Swahili: 'Tahadhari ya Inzi Mweupe wa Spirali',
    French: 'Alerte Aleurode Du Cocotier',
    Portuguese: 'Alerta de Mosca-Branca-Espirala'
  },
  'Rugose Spiraling Whitefly (Aleurodicus rugioperculatus)': {
    Tamil: 'சுருள் வெள்ளை ஈ (Aleurodicus rugioperculatus)',
    Hindi: 'रुगोस स्पाइरलिंग सफेद मक्खी (Aleurodicus rugioperculatus)',
    Spanish: 'Mosca Blanca Espiral (Aleurodicus rugioperculatus)',
    Swahili: 'Inzi Mweupe wa Spirali (Aleurodicus rugioperculatus)',
    French: 'Aleurode Du Cocotier (Aleurodicus rugioperculatus)',
    Portuguese: 'Mosca-Branca-Espirala (Aleurodicus rugioperculatus)'
  },
  'Potato Early Blight Warning': {
    Tamil: 'உருளைக்கிழங்கு ஆரம்பகால கரிதாள் எச்சரிக்கை',
    Hindi: 'आलू अगेती झुलसा चेतावनी',
    Spanish: 'Advertencia de Tizón Temprano de la Patata',
    Swahili: 'Tahadhari ya Mnyopio wa Mapema wa Viazi',
    French: 'Alerte Alternariose de la Pomme de Terre',
    Portuguese: 'Aviso de Pinta Preta da Batata'
  },
  'Potato Early Blight (Alternaria solani)': {
    Tamil: 'உருளைக்கிழங்கு ஆரம்பகால கரிதாள் (Alternaria solani)',
    Hindi: 'आलू अगेती झुलसा (Alternaria solani)',
    Spanish: 'Tizón Temprano de la Patata (Alternaria solani)',
    Swahili: 'Mnyopio wa Mapema wa Viazi (Alternaria solani)',
    French: 'Alternariose de la Pomme de Terre (Alternaria solani)',
    Portuguese: 'Pinta Preta da Batata (Alternaria solani)'
  }
};

export function containsTamil(str?: string): boolean {
  if (!str) return false;
  return /[\u0B80-\u0BFF]/.test(str);
}

export function translateCropName(crop: string, lang: string): string {
  if (!crop) return 'Crop';

  if (lang === 'English' || !lang) {
    if (crop.includes('Apple') || crop.includes('ஆப்பிள்')) return 'Apple';
    if (crop.includes('Coconut') || crop.includes('தென்னை')) return 'Coconut';
    if (crop.includes('Tomato') || crop.includes('தக்காளி')) return 'Tomato';
    if (crop.includes('Rice') || crop.includes('Paddy') || crop.includes('நெல்')) return 'Rice (Paddy)';
    if (crop.includes('Potato') || crop.includes('உருளைக்கிழங்கு')) return 'Potato';
    if (crop.includes('Wheat') || crop.includes('கோதுமை')) return 'Wheat';
    if (crop.includes('Cotton') || crop.includes('பருத்தி')) return 'Cotton';
    if (crop.includes('Maize') || crop.includes('Corn') || crop.includes('சோளம்')) return 'Maize (Corn)';
    if (crop.includes('Banana') || crop.includes('வாழை')) return 'Banana';
    if (crop.includes('Chili') || crop.includes('Chilli') || crop.includes('மிளகாய்')) return 'Chili / Pepper';
    if (crop.includes('Citrus') || crop.includes('எலுமிச்சை')) return 'Citrus';
    if (crop.includes('Mango') || crop.includes('மாம்பழம்')) return 'Mango';
    if (crop.includes('Sugarcane') || crop.includes('கரும்பு')) return 'Sugarcane';

    for (const [engName, transMap] of Object.entries(CROP_TRANSLATIONS)) {
      for (const val of Object.values(transMap)) {
        if (crop.includes(val) || val.includes(crop)) return engName;
      }
    }
    const match = crop.match(/\(([^)]+)\)/);
    if (match && match[1]) return match[1];
    return crop;
  }

  let engKey = crop;
  if (crop.includes('Apple') || crop.includes('ஆப்பிள்')) engKey = 'Apple';
  else if (crop.includes('Coconut') || crop.includes('தென்னை')) engKey = 'Coconut';
  else if (crop.includes('Tomato') || crop.includes('தக்காளி')) engKey = 'Tomato';
  else if (crop.includes('Rice') || crop.includes('Paddy') || crop.includes('நெல்')) engKey = 'Rice (Paddy)';
  else if (crop.includes('Potato') || crop.includes('உருளைக்கிழங்கு')) engKey = 'Potato';
  else if (crop.includes('Wheat') || crop.includes('கோதுமை')) engKey = 'Wheat';

  if (CROP_TRANSLATIONS[engKey]?.[lang]) {
    return CROP_TRANSLATIONS[engKey][lang];
  }

  return CROP_TRANSLATIONS[crop]?.[lang] || crop;
}

export function translateCategory(category: string, lang: string): string {
  if (lang === 'English' || !lang) return category;
  return CATEGORY_TRANSLATIONS[category]?.[lang] || category;
}

export function translateDiseaseName(diseaseName: string, lang: string): string {
  if (!diseaseName) return 'Diagnostic Report';

  if (lang === 'English' || !lang) {
    const matchInParen = diseaseName.match(/\(([^)]+)\)/);
    if (matchInParen && matchInParen[1] && !containsTamil(matchInParen[1])) {
      return matchInParen[1].split('/')[0].trim();
    }

    if (diseaseName.includes('Rugose') || diseaseName.includes('Whitefly')) return 'Rugose Spiraling Whitefly';
    if (diseaseName.includes('Apple') || diseaseName.includes('ஆப்பிள்')) return 'Apple Leaf Blight';
    if (diseaseName.includes('Early Blight') || diseaseName.includes('ஆரம்பகால')) return 'Tomato Early Blight';
    if (diseaseName.includes('Leaf Curl') || diseaseName.includes('சுருள்')) return 'Leaf Curl Virus';
    if (diseaseName.includes('Rice Blast') || diseaseName.includes('குலை')) return 'Rice Blast';
    if (diseaseName.includes('Late Blight') || diseaseName.includes('பின்தங்கிய')) return 'Potato Late Blight';

    for (const [engName, transMap] of Object.entries(DISEASE_TRANSLATIONS)) {
      for (const val of Object.values(transMap)) {
        if (diseaseName.includes(val) || val.includes(diseaseName)) return engName;
      }
    }
    return diseaseName;
  }

  if (lang === 'Tamil' && containsTamil(diseaseName)) {
    return diseaseName;
  }

  let engKey = diseaseName;
  if (diseaseName.includes('Rugose') || diseaseName.includes('Whitefly')) engKey = 'Rugose Spiraling Whitefly';
  else if (diseaseName.includes('Apple') || diseaseName.includes('ஆப்பிள்')) engKey = 'Apple Leaf Blight';
  else if (diseaseName.includes('Early Blight')) engKey = 'Tomato Early Blight';
  else if (diseaseName.includes('Leaf Curl')) engKey = 'Tomato Leaf Curl Virus';
  else if (diseaseName.includes('Rice Blast')) engKey = 'Rice Blast';
  else if (diseaseName.includes('Late Blight')) engKey = 'Potato Late Blight';

  if (DISEASE_TRANSLATIONS[engKey]?.[lang]) {
    return DISEASE_TRANSLATIONS[engKey][lang];
  }

  return DISEASE_TRANSLATIONS[diseaseName]?.[lang] || diseaseName;
}

export function translateSeverity(severity: string, lang: string): string {
  if (lang === 'English' || !lang) return severity;
  const sevMap: Record<string, Record<string, string>> = {
    Critical: {
      Tamil: 'கொடிய ஆபத்து',
      Hindi: 'गंभीर',
      Spanish: 'Crítico',
      Swahili: 'Kikritikali',
      French: 'Critique',
      Portuguese: 'Crítico'
    },
    High: {
      Tamil: 'அதிக ஆபத்து',
      Hindi: 'उच्च',
      Spanish: 'Alto',
      Swahili: 'Juu',
      French: 'Élevé',
      Portuguese: 'Alto'
    },
    Moderate: {
      Tamil: 'மிதமான ஆபத்து',
      Hindi: 'मध्यम',
      Spanish: 'Moderado',
      Swahili: 'Kiasi',
      French: 'Modéré',
      Portuguese: 'Moderado'
    },
    Low: {
      Tamil: 'குறைந்த ஆபத்து',
      Hindi: 'कम',
      Spanish: 'Bajo',
      Swahili: 'Chini',
      French: 'Faible',
      Portuguese: 'Baixo'
    }
  };
  return sevMap[severity]?.[lang] || severity;
}

// Translates common English agricultural phrases, symptoms, and advisories to Tamil or target lang
export function translateText(text: string, lang: string): string {
  if (!text) return '';
  if (lang === 'English' || !lang) return text;
  if (lang === 'Tamil' && containsTamil(text)) return text;

  if (lang === 'Tamil') {
    const tamilDict: Record<string, string> = {
      // Tomato Early Blight
      'Dark brown to black target-like spots with concentric rings on leaves.': 'இலைகளில் வட்ட வடிவ கரும் புள்ளிகள் மற்றும் வளையங்கள் தோன்றுதல்.',
      'Yellow halo surrounding the leaf lesions.': 'இலை கறைகளைச் சுற்றி மஞ்சள் நிற வட்டம் காணப்படுதல்.',
      'Lower foliage dies off prematurely leaving fruits exposed to sunscald.': 'கீழ் இலைகள் முன்கூட்டியே உதிர்ந்து காய்கள் வெயிலில் காய்ந்து சேதமடைதல்.',
      'Spray Chlorothalonil 75 WP or Mancozeb 75 WP (2g / L water).': 'குளோரோதேலோனில் 75 WP அல்லது மான்கோசெப் 75 WP (2 கிராம்/லிட்டர் நீர்) தெளிக்கவும்.',
      'Apply Copper Oxychloride 50 WP during warm humid spells.': 'வெப்பமான ஈரப்பதமான காலத்தில் காப்பர் ஆக்ஸிகுளோரைடு 50 WP தெளிக்கவும்.',
      'Apply bio-fungicide containing Bacillus subtilis.': 'பாசில்லஸ் சப்டிலிஸ் அடங்கிய உயிரி பூஞ்சான்க்கொல்லியைப் பயன்படுத்தவும்.',
      'Neem oil foliar spray (5 ml/L water with mild soap emulsifier).': 'வேப்ப எண்ணெய் கரைசல் (5 மி.லி/லிட்டர் நீர்) இலைகளில் தெளிக்கவும்.',
      'Rotate crops with non-solanaceous plants for 3 years.': '3 ஆண்டுகளுக்கு தக்காளி குடும்பம் அல்லாத பயிர்களுடன் பயிர் சுழற்சி செய்யவும்.',
      'Use drip irrigation instead of overhead sprinklers.': 'தெளிப்பான் பாசனத்திற்கு பதிலாக சொட்டு நீர் பாசனத்தை பயன்படுத்தவும்.',
      'Mulch soil around plants to prevent soil-splash fungal transmission.': 'மண் மூலம் பூஞ்சை பரவுவதை தடுக்க பயிரைச் சுற்றி காய்ந்த இலைகளால் மூடாக்கு போடவும்.',

      // Tomato Leaf Curl Virus
      'Upward curling and puckering of leaf margins.': 'இலை விளிம்புகள் மேல்நோக்கி சுருண்டு சுருக்கம் அடைதல்.',
      'Severe stunting of plant growth and bushy appearance.': 'பயிரின் வளர்ச்சி கடுமையாக தடைபட்டு புதர் போன்று காணப்படுதல்.',
      'Flowers drop prematurely resulting in heavy yield loss.': 'பூக்கள் முன்கூட்டியே உதிர்ந்து மகசூல் கடுமையாக பாதிக்கப்படுதல்.',
      'Control whitefly vectors using Imidacloprid 17.8 SL (0.5 ml/L).': 'வெள்ளை ஈக்களைக் கட்டுப்படுத்த இமிடாக்ளோப்ரிட் 17.8 SL (0.5 மி.லி/லி) தெளிக்கவும்.',
      'Spray Thiamethoxam 25 WG at first vector sighting.': 'பூச்சிகள் தென்பட்டவுடன் தயாமெதோக்ஸாம் 25 WG தெளிக்கவும்.',
      'Yellow sticky traps (15-20 traps per acre) to trap whiteflies.': 'வெள்ளை ஈக்களை பிடிக்க ஏக்கருக்கு 15-20 மஞ்சள் ஒட்டும் பொறிகளை வைக்கவும்.',
      'Spray fish oil rosin soap or garlic oil extract.': 'மீன் எண்ணெய் சோப் கரைசல் அல்லது பூண்டு எண்ணெய் சாறு தெளிக்கவும்.',
      'Plant resistant hybrids (e.g. Arka Rakshak, Lakshmi).': 'நோய் எதிர்ப்பு திறன் கொண்ட அர்க்கா ரக்ஷக் போன்ற ரகங்களை பயிரிடவும்.',
      'Use fine 40-mesh insect-proof netting in nurseries.': 'நாற்றங்காலில் 40-மேஷ் பூச்சி தடுப்பு வலைகளை பயன்படுத்தவும்.',
      'Eradicate weed hosts around field borders.': 'வயல் வரப்புகளில் உள்ள களை தாவரங்களை முழுமையாக அழிக்கவும்.',

      // Rice Blast
      'Spindle-shaped or diamond-shaped lesions with grayish centers on leaves.': 'இலைகளில் சாம்பல் மையத்துடன் கூடிய வைரம்/கதிர் வடிவ புள்ளிகள்.',
      'Black neck rot causing entire tillers to break and white heads to form.': 'கழுத்து பகுதி கருகி கதிர்கள் உடைந்து சாவிகள் (White heads) உருவாகுதல்.',
      'Spray Tricyclazole 75 WP (0.6 g/L water) at early boot leaf stage.': 'கதிர் உருவாகும் முன் ட்ரைசைக்ளசோல் 75 WP (0.6 கிராம்/லி) தெளிக்கவும்.',
      'Apply Isoprothiolane 40 EC or Kasugamycin.': 'ஐசோப்ரோதியோலேன் 40 EC அல்லது கசுகாமைசின் தெளிக்கவும்.',
      'Foliar spray of Pseudomonas fluorescens bio-agent (10 g/L).': 'சூடோமோனாஸ் ஃபுளோரசன்ஸ் உயிரி காரணியை (10 கிராம்/லி) தெளிக்கவும்.',
      'Application of fermented cow urine and neem leaf extract solution.': 'புளித்த மாட்டு மூத்திரம் மற்றும் வேப்பிலை சாறு கரைசலை தெளிக்கவும்.',
      'Avoid excess nitrogen fertilizer application.': 'அதிகப்படியான நைட்ரஜன் (யூரியா) உரமிடுவதை தவிர்க்கவும்.',
      'Maintain continuous 5cm standing water during critical growth stages.': 'முக்கிய வளர்ச்சி நிலைகளில் வயலில் 5 செ.மீ நீர் தேக்கி வைக்கவும்.',
      'Treat seeds with Carbendazim before sowing.': 'விதைப்பதற்கு முன் கார்பண்டாசிம் கொண்டு விதை நேர்த்தி செய்யவும்.',

      // Bacterial Leaf Blight
      'Water-soaked to yellowish-green stripes along leaf margins.': 'இலை விளிம்புகளில் நீர் தோய்ந்த மஞ்சள்-பச்சை கோடுகள் தோன்றுதல்.',
      'Milky bacterial ooze droplets visible on young lesions in morning moisture.': 'காலை நேர ஈரப்பதத்தில் இலைகளில் பாக்டீரியா திரவத் துளிகள் காணப்படுதல்.',
      'Leaves dry up completely taking on a bleached straw appearance.': 'இலைகள் முழுமையாக காய்ந்து வைக்கோல் நிறத்தில் காய்ந்து விடுதல்.',
      'Spray Copper Hydroxide (2 g/L) mixed with Streptocycline (0.1 g/L).': 'காப்பர் ஹைட்ராக்சைடு (2 கிராம்/லி) + ஸ்ட்ரெப்டோசைக்ளின் (0.1 கிராம்/லி) கலந்து தெளிக்கவும்.',
      'Apply fresh cow dung extract supernatant (5%) as natural bactericide.': 'பசு மாட்டு சாண தெளிவு நீரை (5%) இயற்கையான பாக்டீரியா கொல்லியாக தெளிக்கவும்.',
      'Foliar spray of vermicompost tea.': 'மண்புழு உரக் கரைசலை (Vermicompost tea) இலைகளில் தெளிக்கவும்.',
      'Ensure proper drainage during heavy rainy periods.': 'கனமழை காலத்தில் வயலில் தேங்கும் நீரை உடனடியாக வடிக்கவும்.',
      'Grow resistant rice varieties.': 'நோய் எதிர்ப்பு திறன் கொண்ட நெல் ரகங்களை பயிரிடவும்.',
      'Avoid clip-transplanting nursery seedlings.': 'நாற்றுகளை நடும் போது நுனிகளை கிள்ளி நடு வதை தவிர்க்கவும்.',

      // Potato Late Blight
      'Water-soaked dark lesions on leaf tips and margins.': 'இலை நுனிகள் மற்றும் விளிம்புகளில் நீர் தோய்ந்த கரும் புள்ளிகள்.',
      'White cottony fungal growth on lower leaf surfaces during wet weather.': 'ஈரப்பதம் நிறைந்த வானிலையில் இலை அடியில் வெள்ளை பஞ்சு போன்ற பூஞ்சை வளர்ச்சி.',
      'Rapid rotting of tubers with reddish-brown dry rot.': 'கிழங்குகளில் சிவப்பு-பழுப்பு நிற அழுகல்ப்பட்டு விரைவில் அழுகிப்போதல்.',
      'Spray Metalaxyl + Mancozeb (2 g/L) or Dimethomorph 50 WP.': 'மெட்டாலாக்ஸில் + மான்கோசெப் (2 கிராம்/லி) அல்லது டைமெத்தோமார்ப் 50 WP தெளிக்கவும்.',
      'Apply Cymoxanil + Mancozeb as curative fungicide.': 'சைமோக்சானில் + மான்கோசெப் பூஞ்சான்க்கொல்லியை தெளிக்கவும்.',
      'Spray Bordeaux mixture (1%) as protective coating.': 'பாதுகாப்பு கவசமாக 1% போர்டோ கலவையை தெளிக்கவும்.',
      'Copper-based organic sprays.': 'தாமிரம் (காப்பர்) சார்ந்த இயற்கை தெளிப்பான்களை பயன்படுத்தவும்.',
      'Destroy volunteer potato plants and cull piles.': 'வயலிலும் சுற்றிலும் உள்ள தேவையற்ற உருளைக்கிழங்கு செடிகளை அழிக்கவும்.',
      'Earthing up soil around hills to shield tubers from spores.': 'கிழங்குகளை பூஞ்சை வித்துகளிலிருந்து பாதுகாக்க செடிகளைச் சுற்றி மண் அணைக்கவும்.',
      'Harvest only after vines are completely dead and dry.': 'கொடிகள் முற்றிலும் காய்ந்த பிறகே அறுவடை செய்யவும்.',

      // Wheat Rust
      'Orange-yellow or reddish-brown powdery pustules arranged in linear stripes on leaves and stems.': 'இலைகள் மற்றும் தண்டுகளில் ஆரஞ்சு-மஞ்சள் அல்லது சிவப்பு-பழுப்பு நிற பொடிப் புள்ளிகள்.',
      'Powder rubs off easily onto fingers.': 'விரல்களால் தொட்டால் அந்த பவுடர் எளிதில் ஒட்டிக் கொள்ளுதல்.',
      'Premature leaf drying leading to shriveled grain.': 'இலைகள் முன்கூட்டியே காய்ந்து தானியங்கள் சுருங்கிப் போதல்.',
      'Foliar spray of Propiconazole 25 EC (1 ml/L water).': 'புரோபிகோனசோல் 25 EC (1 மி.லி/லிட்டர் நீர்) இலைகளில் தெளிக்கவும்.',
      'Tebuconazole 250 EC at first pustule appearance.': 'துருப் புள்ளிகள் தென்பட்டவுடன் டெபுகோனசோல் 250 EC தெளிக்கவும்.',
      'Foliar application of sour buttermilk solution (10%).': 'புளித்த மோர்க் கரைசலை (10%) இலைகளில் தெளிக்கவும்.',
      'Spray garlic-chili spray as bio-fungicide.': 'பூண்டு-மிளகாய் சாறு கரைசலை இயற்கை பூஞ்சான்க்கொல்லியாக தெளிக்கவும்.',
      'Plant rust-resistant certified wheat seed strains.': 'சான்றளிக்கப்பட்ட துரு நோய் எதிர்ப்பு கோதுமை ரகங்களை பயிரிடவும்.',
      'Destroy barberry and alternate wild weed hosts near fields.': 'வயலுக்கு அருகில் உள்ள காட்டு களை தாவரங்களை அழிக்கவும்.',
      'Sow seeds early in season to escape high disease pressure.': 'நோய் தீவிரமடைவதற்கு முன் பருவத்தின் தொடக்கத்திலேயே விதைப்பு செய்யவும்.',

      // Fall Armyworm Damage
      'Ragged pinholes and irregular chewing holes on leaves.': 'இலைகளில் ஒழுங்கற்ற துளைகள் மற்றும் பெரிய கடிபட்ட சேதங்கள்.',
      'Sawdust-like yellowish moist frass accumulated in plant whorls.': 'இலை சுருள்களுக்குள் மரத்தூள் போன்ற மஞ்சள் நிற ஈரமான கழிவுகள் குவிதல்.',
      'Caterpillar visible inside central leaf spiral.': 'மைய இலைச் சுருளுக்குள் படைப்புழுக்கள் தென்படுதல்.',
      'Spray Emamectin Benzoate 5 SG (0.4 g/L) directly into whorls.': 'இலை சுருள்களுக்குள் நேரடியாக எமாமெக்டின் பென்சோயேட் 5 SG (0.4 கிராம்/லி) தெளிக்கவும்.',
      'Spinetoram 11.7 SC (0.5 ml/L water).': 'ஸ்பினெட்டோரம் 11.7 SC (0.5 மி.லி/லிட்டர் நீர்) தெளிக்கவும்.',
      'Apply neem cake powder into leaf whorls.': 'இலை சுருள்களுக்குள் வேப்பம் பிண்ணாக்கு பொடியை போடவும்.',
      'Deploy pheromone traps (5 per acre) and releases of Trichogramma wasps.': 'ஏக்கருக்கு 5 இனக்கவர்ச்சி பொறிகளை வைக்கவும் மற்றும் டிரைக்கோகிராம்மா குளவிகளை விடுவிக்கவும்.',
      'Deep autumn plowing to expose pupae to birds.': 'கூட்டுப்புழுக்களை பறவைகளுக்கு இரையாக்க ஆழ உழவு செய்யவும்.',
      'Intercrop maize with legume crops like cowpea or desmodium.': 'மக்காச்சோளத்துடன் தட்டப்பயறு போன்ற பயிர்களை ஊடுபயிராக சாகுபடி செய்யவும்.',
      'Maintain bird perches across fields.': 'வயல்களில் பறவைகள் அமர்வதற்காக கிளைகளை/தட்டிகளை நட்டு வைக்கவும்.',

      // Cotton Bacterial Blight
      'Angular dark brown to black water-soaked leaf spots bounded by veinlets.': 'இலை நரம்புகளுக்கு இடையே கோண வடிவிலான கருமையான நீர் தோய்ந்த புள்ளிகள்.',
      'Black arm lesions on young branches causing twig snap.': 'இளம் கிளைகளில் கருப்பு கறை தோன்றி கிளைகள் உடைந்து போதல்.',
      'Boll rot with dark sunken spots.': 'காய்களில் குழி விழுந்த கருப்பு கறைகளுடன் காய் அழுகல் ஏற்படுதல்.',
      'Spray Copper Oxychloride (2.5 g/L) + Streptocycline (0.1 g/L).': 'காப்பர் ஆக்ஸிகுளோரைடு (2.5 கிராம்/லி) + ஸ்ட்ரெப்டோசைக்ளின் (0.1 கிராம்/லி) கலந்து தெளிக்கவும்.',
      'Seed treatment with Pseudomonas fluorescens bio-formulation.': 'சூடோமோனாஸ் ஃபுளோரசன்ஸ் கொண்டு விதை நேர்த்தி செய்யவும்.',
      'Foliar spray of botanical leaf tea.': 'மூலிகை இலை சாறு கரைசலை இலைகளில் தெளிக்கவும்.',
      'Acid delinting of cotton seeds before sowing.': 'விதைப்பதற்கு முன் பருத்தி விதைகளை அமில நேர்த்தி (Acid delinting) செய்யவும்.',
      'Burn infected crop residue post-harvest.': 'அறுவடைக்குப் பின் பாதிக்கப்பட்ட பயிர் கழிவுகளை எரித்து அழிக்கவும்.',
      'Maintain wide row spacing for canopy aeration.': 'காற்றோட்டத்திற்கு ஏதுவாக பரந்த வரிசை இடைவெளியை பராமரிக்கவும்.',

      // Banana Black Sigatoka
      'Reddish-brown specks on leaf undersides expanding into dark streaks with yellow halos.': 'இலை அடியில் சிவப்பு-பழுப்பு புள்ளிகள் தோன்றி மஞ்சள் வளையங்களுடன் கரும் கோடுகளாக மாறுதல்.',
      'Large necrotic leaf areas drying out prematurely.': 'இலையின் பெரும் பகுதிகள் கருகி முன்கூட்டியே காய்ந்து விடுதல்.',
      'Reduced banana bunch weight and premature ripening.': 'வாழைத் தார் எடை குறைதல் மற்றும் காய்கள் முன்கூட்டியே பழுத்து விடுதல்.',
      'Spray Propiconazole 25 EC or Difenoconazole 25 EC.': 'புரோபிகோனசோல் 25 EC அல்லது டைஃபெனோகோனசோல் 25 EC தெளிக்கவும்.',
      'Rotate systemic fungicides with Mancozeb to prevent resistance.': 'நோய் எதிர்ப்பை தடுக்க மான்கோசெப் பூஞ்சான்க்கொல்லியை சுழற்சி முறையில் பயன்படுத்தவும்.',
      'Foliar application of mineral oil or neem seed oil emulsion.': 'மினரல் ஆயில் அல்லது வேப்ப எண்ணெய் கரைசலை இலைகளில் தெளிக்கவும்.',
      'Bio-control using Trichoderma viride ground drenching.': 'ட்ரைகோடெர்மா விரிடி உயிரி காரணியை வேர்ப்பகுதியில் ஊற்றவும்.',
      'De-trashing: prune and destroy spotted lower leaves weekly.': 'வாரந்தோறும் பாதிக்கப்பட்ட கீழ் இலைகளை வெட்டி எரித்து அழிக்கவும்.',
      'Maintain wide plant spacing (2.5m x 2.5m) for drainage.': 'நல்ல வடிகாலுக்கு 2.5 மீ x 2.5 மீ பயிர் இடைவெளியை பராமரிக்கவும்.',
      'Keep plantation weed-free.': 'வாழைத் தோட்டத்தை களைகள் இன்றி சுத்தமாக வைத்திருக்கவும்.',

      // Sugarcane Red Rot
      'Third or fourth leaf yellowing at canopy tips, followed by complete stalk wilting.': 'தோகையின் 3 அல்லது 4வது இலை நுனிகள் மஞ்சளாகி தண்டு முழுமையாக வாடிப் போதல்.',
      'Split internal stalk reveals red tissues with white cross bands.': 'தண்டை பிளந்து பார்த்தால் உட்பகுதி வெண்மையான குறுக்கு கோடுகளுடன் சிவப்பாக இருத்தல்.',
      'Alcoholic sour odor emanating from rotting cane pith.': 'அழுகும் கரும்பு சோகையிலிருந்து மது/புளிப்பு வாடை வீசுதல்.',
      'Setts dipping in Carbendazim 50 WP (1g/L water) for 15 minutes before planting.': 'நடுவதற்கு முன் கரும்பு கரணைகளை கார்பண்டாசிம் (1 கிராம்/லி) கரைசலில் 15 நிமிடம் ஊறவைக்கவும்.',
      'Drench soil with Triadimefon 25 WP.': 'ட்ரையடைமிஃபோன் 25 WP கரைசலை வேர்ப்பகுதியில் ஊற்றவும்.',
      'Treat seed setts with Trichoderma harzianum formulation.': 'டிரைகோடெர்மா ஹார்சியானம் கொண்டு கரும்பு கரணைகளை நேர்த்தி செய்யவும்.',
      'Apply neem cake (150 kg/acre) during basal field preparation.': 'நில தயாரிப்பின் போது ஏக்கருக்கு 150 கிலோ வேப்பம் பிண்ணாக்கு இடவும்.',
      'Use certified disease-free tissue culture planting setts.': 'நோயற்ற சான்றளிக்கப்பட்ட திசு வளர்ப்பு கரணைகளை பயன்படுத்தவும்.',
      'Avoid flood irrigation from infected sugarcane fields.': 'பாதிக்கப்பட்ட வயல்களிலிருந்து பாயும் பாசன நீரை தவிர்க்கவும்.',
      'Burn stubble after harvesting infected crop.': 'அறுவடைக்குப் பின் எஞ்சிய தூறுகளை எரித்து அழிக்கவும்.',

      // Chilli Leaf Curl Virus
      'Inward boat-shaped rolling and curling of leaves.': 'இலைகள் படகு வடிவில் உள்நோக்கி சுருண்டு கூடுதல்.',
      'Thickened leaf veins and puckered wrinkled surface.': 'இலை நரம்புகள் தடித்து இலை பரப்பு சுருக்கமடைதல்.',
      'Stunted plant canopy with tiny malformed chili pods.': 'செடி குட்டையாகி சிறிய உருமாறிய மிளகாய்கள் மட்டுமே காய்த்தல்.',
      'Spray Spiromesifen 22.9 SC (1 ml/L) or Diafenthiuron 50 WP for thrips/whitefly vectors.': 'ஸ்பைரோமேசிஃபென் (1 மி.லி/லி) அல்லது டயஃபெந்தியுரான் 50 WP தெளிக்கவும்.',
      'Apply Acetamiprid 20 SP (0.2 g/L).': 'அசிடாமிப்ரிட் 20 SP (0.2 கிராம்/லி) தெளிக்கவும்.',
      'Erect blue and yellow sticky traps (20 per acre).': 'ஏக்கருக்கு 20 நீலம் மற்றும் மஞ்சள் ஒட்டும் பொறிகளை அமைக்கவும்.',
      'Spray 5% Neem Seed Kernel Extract (NSKE) every 10 days.': '10 நாட்களுக்கு ஒருமுறை 5% வேப்பங்கொட்டை சாறு (NSKE) தெளிக்கவும்.',
      'Grow vector-tolerant chilli cultivars.': 'நோய் மற்றும் பூச்சி தாங்கும் மிளகாய் ரகங்களை பயிரிடவும்.',
      'Intercrop chilli with 2 rows of maize or sorghum as live barrier.': 'மக்காச்சோளம் அல்லது சோளத்தை 2 வரிசைகளில் எல்லை பயிராக வளர்க்கவும்.',
      'Mulch soil with silver reflective plastic sheets.': 'வெள்ளி நிற பிளாஸ்டிக் மூடாக்கு தாள்களை பயன்படுத்தவும்.',

      // Citrus Canker
      'Raised corky tan-to-brown lesions on leaves, twigs, and fruits.': 'இலைகள், கிளைகள் மற்றும் காய்களில் உப்பிய மரப்பல் போன்ற பழுப்பு புண்கள்.',
      'Oily water-soaked margin surrounded by a yellow halo on foliage.': 'புண்களைச் சுற்றி மஞ்சள் வளையத்துடன் கூடிய எண்ணெய் பசையான நீர் தோய்ந்த விளிம்பு.',
      'Fruit drop and skin blemishes reducing commercial market value.': 'காய்கள் உதிர்வதுடன் தோலில் தழும்புகள் ஏற்பட்டு சந்தை மதிப்பு குறைதல்.',
      'Spray Copper Oxychloride 50 WP (3g/L) + Streptocycline (100 ppm).': 'காப்பர் ஆக்ஸிகுளோரைடு 50 WP (3 கிராம்/லி) + ஸ்ட்ரெப்டோசைக்ளின் கலந்து தெளிக்கவும்.',
      'Apply Copper Hydroxide during spring shoot flush.': 'இளந்தளிர் உருவாகும் காலத்தில் காப்பர் ஹைட்ராக்சைடு தெளிக்கவும்.',
      'Foliar spray of Panchagavya (3%) or vermicompost extract.': '3% பஞ்சகவ்யா அல்லது மண்புழு உரச்சாறு இலைகளில் தெளிக்கவும்.',
      'Prune infected twigs during dry winter months.': 'காய்ந்த குளிர்காலத்தில் பாதிக்கப்பட்ட கிளைகளை கவாத்து செய்யவும்.',
      'Plant windbreaks around citrus orchards to reduce windborne bacterial splash.': 'தோட்டத்தைச் சுற்றி காற்று தடுப்பு மரங்களை நட்டு பாக்டீரியா பரவலைத் தடுக்கவும்.',
      'Disinfect pruning tools with 70% alcohol or bleach between trees.': 'கவாத்து கருவிகளை 70% ஆல்கஹால் கொண்டு கிருமி நீக்கம் செய்யவும்.',
      'Control leafminer insect larvae that create bacterial entry wounds.': 'பாக்டீரியா நுழைய வழிவகுக்கும் இலை சுரங்கப் பூச்சிகளை கட்டுப்படுத்தவும்.',

      // Mango Anthracnose
      'Dark brown to black teardrop spots on blossom panicles and young fruitlets.': 'பூங்கொத்துகள் மற்றும் பிஞ்சுகளில் கருப்பு-பழுப்பு நிற துளி வடிவ புள்ளிகள்.',
      'Premature flower drop and severe fruit rot post-harvest.': 'பூக்கள் உதிர்வதுடன் அறுவடைக்குப் பின் மாம்பழங்கள் அழுகிப்போதல்.',
      'Shot-hole necrotic spots on young tender mango foliage.': 'இளம் மாந்தளிர்களில் துளைகள் போன்ற கருகல் புள்ளிகள் தோன்றுதல்.',
      'Spray Carbendazim 50 WP (1g/L) or Azoxystrobin 23 SC (1ml/L) at flower emergence.': 'பூக்கும் தருணத்தில் கார்பண்டாசிம் 50 WP (1 கிராம்/லி) அல்லது அஸாக்ஸிஸ்ட்ரோபின் தெளிக்கவும்.',
      'Apply Prochloraz or Copper Fungicide.': 'ப்ரோக்ளோராஸ் அல்லது காப்பர் பூஞ்சான்க்கொல்லி தெளிக்கவும்.',
      'Hot water fruit dip (52°C for 5 minutes) post-harvest to kill latent spores.': 'அறுவடைக்குப் பின் மாம்பழங்களை 52°C வெந்நீரில் 5 நிமிடம் முக்கி எடுக்கவும்.',
      'Foliar spray of bio-fungicide Bacillus subtilis.': 'பாசில்லஸ் சப்டிலிஸ் உயிரி பூஞ்சான்க்கொல்லியை தெளிக்கவும்.',
      'Prune dead branches to open up orchard canopy for sunlight penetration.': 'சூரிய ஒளி நன்கு பட ஏதுவாக காய்ந்த கிளைகளை கவாத்து செய்யவும்.',
      'Collect and destroy fallen leaf litter beneath trees.': 'மரத்தின் அடியில் விழும் காய்ந்த இலைகளை கூட்டி எரித்து அழிக்கவும்.',
      'Avoid harvesting fruit in wet rain conditions.': 'மழைக்காலத்தில் பழங்களை அறுவடை செய்வதை தவிர்க்கவும்.',

      // Papaya Ringspot Virus
      'Yellow mosaic mottling and shoe-string distortion of leaf lobes.': 'இலைகளில் மஞ்சள் நிற தேமல் மற்றும் இலைகள் நூல் போல் சுருங்குதல்.',
      'Dark green water-soaked oily rings on green fruit skin.': 'காயின் தோலில் அடர் பச்சை நிற எண்ணெய் பசையுள்ள வளையப்புள்ளிகள்.',
      'Plant stunting with severe decline in sugar content and fruit yield.': 'செடி வளர்ச்சி குன்றி பழங்களின் இனிப்புத்தன்மை மற்றும் மகசூல் குறைதல்.',
      'Vector control using Dimethoate 30 EC (1.5 ml/L) or Imidacloprid.': 'அஃபிட்ஸ் பூச்சிகளைக் கட்டுப்படுத்த டைமெத்தோயேட் 30 EC (1.5 மி.லி/லி) தெளிக்கவும்.',
      'Spray systemic aphidicide at early nursery stage.': 'நாற்றங்கால் பருவத்திலேயே அஃபிட்ஸ் பூச்சிக்கொல்லி தெளிக்கவும்.',
      'Intercrop papaya with border crops like maize or mustard.': 'மக்காச்சோளம் அல்லது கடுகு பயிரை எல்லைப் பயிராக சாகுபடி செய்யவும்.',
      'Spray neem oil emulsified spray (5 ml/L) weekly.': 'வாரந்தோறும் வேப்ப எண்ணெய் கரைசல் (5 மி.லி/லி) தெளிக்கவும்.',
      'Plant transgenic PRSV-resistant papaya cultivars where available.': 'வைரஸ் எதிர்ப்பு திறன் கொண்ட பப்பாளி ரகங்களை பயிரிடவும்.',
      'Immediately rogue out and burn infected papaya trees.': 'பாதிக்கப்பட்ட பப்பாளி மரங்களை உடனடியாக வேரோடு பிடுங்கி எரிக்கவும்.',
      'Keep surrounding areas free of cucurbit weed hosts.': 'சுற்றியுள்ள பகுதிகளில் சுரைக்காய் குடும்ப களைகள் இல்லாமல் பார்க்கவும்.',

      // Apple Scab
      'Olive-green velvet spots on leaves turning brown and corky.': 'இலைகளில் ஆலிவ்-பச்சை நிற வேலினக் கறைகள் தோன்றி பழுப்பு நிறமாக மாறுதல்.',
      'Deformed, cracked, and scabby spots on apple fruits.': 'ஆப்பிள் பழங்களில் வடிவமிழந்த வெடிப்புகள் மற்றும் சொறி புள்ளிகள்.',
      'Early leaf drop causing tree weakness across seasons.': 'இலைகள் முன்கூட்டியே உதிர்ந்து மரம் பலவீனமடைதல்.',
      'Spray Myclobutanil 10 WP or Difenoconazole 25 EC.': 'மைக்ளோபுடானில் 10 WP அல்லது டைஃபெனோகோனசோல் 25 EC தெளிக்கவும்.',
      'Apply Captan 50 WP or Mancozeb as protective spray at green tip stage.': 'துளிர்விடும் பருவத்தில் கேப்டான் 50 WP அல்லது மான்கோசெப் தெளிக்கவும்.',
      'Spray liquid sulfur or Bordeaux mixture during bud break.': 'மொட்டு விடுதலின் போது திரவ சல்ஃபர் அல்லது போர்டோ கலவை தெளிக்கவும்.',
      'Foliar application of potassium bicarbonate solution.': 'பொட்டாசியம் பைகார்பனேட் கரைசலை இலைகளில் தெளிக்கவும்.',
      'Rake and compost fallen leaves in winter to destroy overwintering scab perithecia.': 'குளிர்காலத்தில் கீழே விழும் இலைகளை சேகரித்து எரித்து பூஞ்சையை அழிக்கவும்.',
      'Prune tree canopy for rapid leaf drying after rain.': 'மழைக்குப் பின் இலைகள் விரைவில் காய மரக் கிளையை சீரமைக்கவும்.',
      'Plant scab-resistant cultivars like Liberty or Prima.': 'சொறி நோய் எதிர்ப்பு திறன் கொண்ட ஆப்பிள் ரகங்களை பயிரிடவும்.',

      // Coffee Leaf Rust
      'Powdery orange-yellow spots on the underside of coffee leaves.': 'காபி இலைகளின் அடியில் ஆரஞ்சு-மஞ்சள் நிற பொடிப் புள்ளிகள்.',
      'Chlorotic yellow spots visible on upper leaf surface corresponding to lower lesions.': 'மேல் இலை பரப்பில் பச்சையமிழந்த மஞ்சள் புள்ளிகள் தோன்றுதல்.',
      'Massive defoliation leading to dieback of bearing branches.': 'அதிகளவில் இலைகள் உதிர்ந்து காய் காய்க்கும் கிளைகள் பட்டுப்போதல்.',
      'Spray Copper Oxychloride 50 WP (0.5%) before monsoon season.': 'பருவமழைக்கு முன் காப்பர் ஆக்ஸிகுளோரைடு 50 WP (0.5%) தெளிக்கவும்.',
      'Apply Triadimefon 25 WP (0.05%) or Cyproconazole.': 'ட்ரையடைமிஃபோன் 25 WP அல்லது சிப்ரோகோனசோல் தெளிக்கவும்.',
      'Foliar application of bio-agent Verticillium lecanii spores.': 'வெர்ட்டிசிலியம் லேகானி உயிரி பூஞ்சானை இலைகளில் தெளிக்கவும்.',
      'Apply Bordeaux mixture (1%) during post-monsoon flush.': 'பருவமழைக்குப் பின் 1% போர்டோ கலவை தெளிக்கவும்.',
      'Grow rust-resistant Arabica selections (e.g. Chandragiri, S.795).': 'துரு நோய் எதிர்ப்பு அரபிகா காபி ரகங்களை பயிரிடவும்.',
      'Manage shade tree canopy to ensure 50-60% sunlight penetration.': '50-60% சூரிய ஒளி பட ஏதுவாக நிழல் மரங்களை சீரமைக்கவும்.',
      'Maintain adequate soil potassium and nitrogen balance.': 'மண்ணில் பொட்டாசியம் மற்றும் நைட்ரஜன் உரங்களை சரியான அளவில் பராமரிக்கவும்.',

      // Grape Powdery Mildew
      'White flour-like powdery growth on leaf surfaces, shoots, and fruit clusters.': 'இலைகள், கொடிகள் மற்றும் திராட்சைக் குலைகளில் வெள்ளை மாவு போன்ற பூஞ்சை படலம்.',
      'Berries crack open exposing seeds, making them susceptible to secondary rot.': 'திராட்சை பழங்கள் வெடித்து விதைகள் வெளியே தெரிந்து அழுகுதல்.',
      'Musty odor in vineyard and scarred brownish shoot canes.': 'தோட்டத்தில் பூஞ்சை வாடை வீசுவதுடன் கொடிகளில் பழுப்பு தழும்புகள் ஏற்படுதல்.',
      'Spray Wettable Sulfur 80 WP (3g/L) or Penconazole 10 EC (0.5ml/L).': 'நனையும் கந்தகம் 80 WP (3 கிராம்/லி) அல்லது பென்கோனசோல் தெளிக்கவும்.',
      'Apply Azoxystrobin or Tebuconazole.': 'அஸாக்ஸிஸ்ட்ரோபின் அல்லது டெபுகோனசோல் தெளிக்கவும்.',
      'Foliar spray of diluted cow milk (10%) or potassium bicarbonate (4g/L).': 'நீர்த்த பசும்பால் (10%) அல்லது பொட்டாசியம் பைகார்பனேட் கரைசல் தெளிக்கவும்.',
      'Spray Ampelomyces quisqualis bio-fungicide.': 'ஆம்பெலோமைசஸ் உயிரி பூஞ்சான்க்கொல்லியை தெளிக்கவும்.',
      'Canopy management: leaf pulling around fruit zones to increase airflow.': 'பழக் கொத்துகளைச் சுற்றி காற்றோட்டத்திற்கு இலைகளை நீக்கி பராமரிக்கவும்.',
      'Avoid high shade and overhead watering in vineyards.': 'அதிக நிழல் மற்றும் மேலிருந்து நீர் பாய்ச்சுவதை தவிர்க்கவும்.',
      'Prune and destroy infected canes in winter.': 'குளிர்காலத்தில் பாதிக்கப்பட்ட கொடிகளை வெட்டி அழிக்கவும்.',

      // Groundnut Tikka Leaf Spot
      'Circular reddish-brown to black spots with yellow halos on lower leaves.': 'கீழ் இலைகளில் மஞ்சள் வளையத்துடன் கூடிய வட்ட வடிவ சிவப்பு-பழுப்பு/கருப்பு புள்ளிகள்.',
      'Severe defoliation leading to premature pod harvesting and weight loss.': 'கடுமையான இலை உதிர்வு ஏற்பட்டு நிலக்கடலை காய்கள் எடை குறைதல்.',
      'Lesions on stems and petioles causing vine weakening.': 'தண்டுகள் மற்றும் இலைக்காம்புகளில் புண்கள் தோன்றி கொடி பலவீனமடைதல்.',
      'Spray Carbendazim 50 WP (1g/L) + Mancozeb 75 WP (2g/L).': 'கார்பண்டாசிம் 50 WP (1 கிராம்/லி) + மான்கோசெப் 75 WP (2 கிராம்/லி) கலந்து தெளிக்கவும்.',
      'Apply Tebuconazole 250 EC at first leaf spot sighting.': 'இலைப்புள்ளி தென்பட்டவுடன் டெபுகோனசோல் 250 EC தெளிக்கவும்.',
      'Foliar spray of 5% Neem Leaf Extract or Panchagavya.': '5% வேப்பிலை சாறு அல்லது பஞ்சகவ்யா கரைசலை தெளிக்கவும்.',
      'Bio-control with Trichoderma harzianum soil application.': 'டிரைகோடெர்மா ஹார்சியானம் பூஞ்சானை மண்ணில் இடவும்.',
      'Deep plowing after harvest to bury crop residues.': 'அறுவடைக்குப் பின் பயிர் கழிவுகளை மண்ணில் புதைக்க ஆழ உழவு செய்யவும்.',
      'Crop rotation with cereal crops like sorghum or pearl millet.': 'சோளம் அல்லது கம்பு போன்ற தானியப் பயிர்களுடன் பயிர் சுழற்சி செய்யவும்.',
      'Treat seed pods with Thiram or Trichoderma before sowing.': 'விதைப்பதற்கு முன் தைராம் அல்லது டிரைகோடெர்மா கொண்டு விதை நேர்த்தி செய்யவும்.'
    };

    if (tamilDict[text]) {
      return tamilDict[text];
    }

    // Exact sentence or phrase matches
    if (text.includes('Apply Chlorothalonil 75 WP @ 2g/L at first appearance of target spots')) {
      return 'இலைகளில் கருகல் புள்ளிகள் கண்டறியப்பட்டவுடன் குளோரோதேலோனில் 75 WP (2 கிராம்/லிட்டர் நீரில்) தெளிக்கவும்.';
    }
    if (text.includes('Apply Chlorothalonil 75 WP or Mancozeb 75 WP')) {
      return 'குளோரோதேலோனில் 75 WP அல்லது மான்கோசெப் 75 WP (2 கிராம்/லிட்டர் நீரில்) தெளிக்கவும்.';
    }
    if (text.includes('Apply Mancozeb 75% WP @ 2g/L or Copper Oxychloride 50 WP immediately')) {
      return 'உடனடியாக மான்கோசெப் 75% WP (2 கிராம்/லி) அல்லது காப்பர் ஆக்ஸிகுளோரைடு 50 WP தெளிக்கவும். ஈரப்பதமான மாலையில் தெளிப்பான் பாசனத்தை தவிர்க்கவும்.';
    }
    if (text.includes('Maintain 5cm standing water in paddy fields and spray Tricyclazole')) {
      return 'நெல் வயல்களில் 5 செ.மீ நீர் தேக்கி வைக்கவும் மற்றும் ட்ரைசைக்ளசோல் 75 WP (0.6 கிராம்/லிட்டர்) தெளிக்கவும்.';
    }
    if (text.includes('Apply Emamectin Benzoate 5% SG @ 0.4g/L directly into leaf whorls')) {
      return 'இலை சுருள்களில் நேரடியாக எமாமெக்டின் பென்சோயேட் 5% SG (0.4 கிராம்/லிட்டர்) தெளிக்கவும். ஏக்கருக்கு 5 இனக்கவர்ச்சி பொறிகளை வைக்கவும்.';
    }
    if (text.includes('Spray water jets or Neem oil emulsion (5ml/L water) on frond undersides')) {
      return 'ஓலைகளின் அடியில் நீர் பாய்ச்சவும் அல்லது வேப்ப எண்ணெய் கரைசல் (5 மி.லி/லிட்டர்) தெளிக்கவும். ஒட்டுண்ணி குளவிகளை பாதுகாக்கவும்.';
    }
    if (text.includes('Destroy infected leaf debris and maintain proper plant spacing')) {
      return 'பாதிக்கப்பட்ட இலை கழிவுகளை அழித்து, முறையான பயிர் இடைவெளியை பராமரிக்கவும்.';
    }
    if (text.includes('Refrain from excessive top-dressing of urea nitrogen fertilizers')) {
      return 'பனிமூட்டமான வானிலையின் போது அதிகப்படியான யூரியா நைட்ரஜன் உரங்களை இடுவதை தவிர்க்கவும்.';
    }
    if (text.includes('Deep winter plowing to expose overwintering pupae')) {
      return 'மண்ணில் உள்ள கூட்டுப்புழுக்களை அழிக்க ஆழ உழவு செய்யவும்.';
    }
    if (text.includes('Avoid spraying non-selective chemical insecticides')) {
      return 'நன்மை செய்யும் பூச்சிகளை அழிக்கும் வீரியமிக்க இரசாயன பூச்சிக்கொல்லிகளை தெளிப்பதைத் தவிர்க்கவும்.';
    }
    if (text.includes('Practice 3-year crop rotation with non-solanaceous crops like legumes or cereals')) {
      return 'பருப்பு வகைகள் அல்லது தானியங்கள் போன்ற பயிர்களுடன் 3 ஆண்டுகள் பயிர் சுழற்சி முறை பின்பற்றவும்.';
    }

    // Symptoms translation rules
    let translated = text;
    translated = translated
      .replace(/Dark water-soaked leaf lesions/g, 'இலைகளில் நீர் தோய்ந்த கரும் புள்ளிகள்')
      .replace(/White fungal growth under leaf surfaces/g, 'இலை அடியில் வெள்ளை பூஞ்சை வளர்ச்சி')
      .replace(/Stem blackening and fruit rot/g, 'தண்டு கருகுதல் மற்றும் காய் அழுகல்')
      .replace(/Spindle-shaped leaf spots with gray center/g, 'சாம்பல் மையத்துடன் கூடிய வைரம் போன்ற இலைப்புள்ளிகள்')
      .replace(/Node rot/g, 'கணு அழுகல்')
      .replace(/Neck blast on grain panicles/g, 'நெல் கதிர்களில் கழுத்து நோய் (Neck Blast)')
      .replace(/Sawdust-like frass inside central leaf whorls/g, 'இலை சுருள்களுக்குள் மரத்தூள் போன்ற கழிவுகள்')
      .replace(/Parallel ragged holes on leaf blades/g, 'இலைகளில் சீரற்ற துளைகள்')
      .replace(/Tassel feeding/g, 'பூங் கொத்து சேதம்')
      .replace(/Waxy white spiraling residue on frond undersides/g, 'ஓலை அடியில் வெள்ளை மெழுகு சுருள் புள்ளிகள்')
      .replace(/Heavy sooty mold black coating on upper fronds/g, 'மேல் ஓலைகளில் கருப்பு பூஞ்சை படலம்')
      .replace(/Nut drop/g, 'காய் உதிர்தல்')
      .replace(/Concentric ring target spots on lower leaves/g, 'கீழ் இலைகளில் வட்ட வடிவ கருகல் புள்ளிகள்')
      .replace(/Yellowing of surrounding leaf tissue/g, 'இலைகள் மஞ்சள் நிறமாக மாறுதல்')
      .replace(/Premature defoliation/g, 'முன்கூட்டியே இலைகள் உதிர்தல்');

    return translated;
  }

  return text;
}

// Localizes any ScanReport object to the requested user language
export function localizeScanReport(scan: any, lang: string): any {
  if (!scan) return scan;

  const isEnglish = lang === 'English' || !lang;
  const isTamil = lang === 'Tamil';

  const localizedCrop = translateCropName(scan.cropName, lang);
  const localizedDisease = translateDiseaseName(scan.diseaseName, lang);

  let newSummary = scan.summary || '';
  let newSymptoms: string[] = Array.isArray(scan.symptoms) ? [...scan.symptoms] : [];
  let newChemical: string[] = Array.isArray(scan.chemicalTreatments) ? [...scan.chemicalTreatments] : [];
  let newOrganic: string[] = Array.isArray(scan.organicTreatments) ? [...scan.organicTreatments] : [];
  let newPreventive: string[] = Array.isArray(scan.preventiveMeasures) ? [...scan.preventiveMeasures] : [];

  if (isEnglish) {
    if (containsTamil(newSummary)) {
      if (scan.diseaseName?.includes('Rugose') || scan.summary?.includes('வெள்ளை') || scan.cropName?.includes('Coconut')) {
        newSummary = 'White waxy spiraling spots and honey-dew residue observed on coconut palm fronds caused by Rugose Spiraling Whitefly.';
      } else if (scan.diseaseName?.includes('Apple') || scan.summary?.includes('ஆப்பிள்') || scan.cropName?.includes('Apple')) {
        newSummary = 'Large necrotic brown leaf spots with yellow halo borders observed on foliage caused by Apple Leaf Blight.';
      } else {
        newSummary = `Pathological leaf lesions and foliage discoloration observed on ${localizedCrop}, indicating active infection.`;
      }
    }

    newChemical = newChemical.map((c) => {
      if (containsTamil(c)) {
        if (c.includes('Thiamethoxam') || c.includes('தையமீதோக்ஸாம்')) return 'Thiamethoxam 25% WG @ 0.5g/L water spray';
        if (c.includes('Mancozeb') || c.includes('மான்கோசெப்')) return 'Mancozeb 75% WP @ 2g/L water spray';
        if (c.includes('Chlorothalonil') || c.includes('குளோரோதேலோனில்')) return 'Chlorothalonil 75 WP @ 2g/L water';
        if (c.includes('Copper') || c.includes('காப்பர்')) return 'Copper Oxychloride 50 WP @ 2.5g/L water';
        return 'Apply targeted chemical fungicide / insecticide per agronomist dosage.';
      }
      return c;
    });

    newOrganic = newOrganic.map((o) => {
      if (containsTamil(o)) {
        if (o.includes('வேப்ப') || o.includes('Neem')) return 'Neem oil foliar spray (5ml/L water with mild soap emulsifier)';
        if (o.includes('சூடோமோனாஸ்') || o.includes('Pseudomonas')) return 'Pseudomonas fluorescens bio-fungicide (10g/L)';
        if (o.includes('ட்ரைக்கோடர்மா') || o.includes('Trichoderma')) return 'Trichoderma viride bio-agent application';
        return 'Apply organic bio-pesticide and botanical leaf extract spray.';
      }
      return o;
    });

    newSymptoms = newSymptoms.map((s) => {
      if (containsTamil(s)) {
        if (s.includes('ஓலை') || s.includes('வெள்ளை')) return 'White waxy spiraling marks on leaf undersides';
        if (s.includes('விளிம்புகள்') || s.includes('பழுப்பு')) return 'Brown necrotic leaf margin blights with chlorotic yellowing';
        return 'Foliar spot discoloration and leaf tissue wilting';
      }
      return s;
    });

    newPreventive = newPreventive.map((p) => {
      if (containsTamil(p)) {
        return 'Ensure proper field drainage, crop rotation, and destruction of infected leaf debris.';
      }
      return p;
    });
  } else if (isTamil) {
    if (!containsTamil(newSummary)) {
      if (scan.cropName?.includes('Coconut') || scan.diseaseName?.includes('Whitefly')) {
        newSummary = 'தென்னை ஓலைகளில் வெள்ளை நிற மெழுகு போன்ற புள்ளிகள் மற்றும் சுருள் வடிவ அடையாளங்கள் காணப்படுகின்றன.';
      } else if (scan.cropName?.includes('Apple') || scan.diseaseName?.includes('Apple')) {
        newSummary = 'இலைகளின் விளிம்புகள் மற்றும் மேற்பரப்பில் பெரிய பழுப்பு நிற கருகல் கறைகள் காணப்படுகின்றன.';
      } else if (scan.cropName?.includes('Tomato')) {
        newSummary = 'தக்காளி கீழ் இலைகளில் வட்ட வடிவ பழுப்பு நிற கருகல் புள்ளிகள் மற்றும் மஞ்சள் வளையங்கள் தென்படுகின்றன.';
      } else if (scan.cropName?.includes('Rice')) {
        newSummary = 'நெல் இலைகளில் வைரம் போன்ற சாம்பல் மையக் கறைகள் காணப்படுகின்றன.';
      } else {
        newSummary = `${localizedCrop} பயிரில் இலை நோய் கறைகள் மற்றும் கருகல் அறிகுறிகள் தென்படுகின்றன.`;
      }
    }

    newChemical = newChemical.map((c) => {
      if (!containsTamil(c)) {
        if (c.includes('Thiamethoxam')) return 'தையமீதோக்ஸாம் (Thiamethoxam 25% WG) 0.5 கிராம்/லிட்டர் நீரில் தெளிக்கவும்';
        if (c.includes('Mancozeb')) return 'மான்கோசெப் (Mancozeb 75% WP) - 2 கிராம்/லிட்டர் தண்ணீரில் கலந்து தெளிக்கவும்';
        if (c.includes('Chlorothalonil')) return 'குளோரோதேலோனில் 75 WP (2 கிராம்/லிட்டர்) தெளிக்கவும்';
        if (c.includes('Copper')) return 'காப்பர் ஆக்ஸிகுளோரைடு 50 WP (2.5 கிராம்/லிட்டர்) தெளிக்கவும்';
        return 'பரிந்துரைக்கப்பட்ட அளவு இரசாயன பூஞ்சைக் கொல்லி / பூச்சிக்கொல்லி தெளிக்கவும்.';
      }
      return c;
    });

    newOrganic = newOrganic.map((o) => {
      if (!containsTamil(o)) {
        if (o.includes('Neem')) return 'வேப்ப எண்ணெய் (5 மி.லி/லிட்டர்) சோப்பு நீர் கரைசலுடன் தெளிக்கவும்';
        if (o.includes('Pseudomonas')) return 'சூடோமோனாஸ் புளோரசன்ஸ் (10 கிராம்/லிட்டர்) தெளிக்கவும்';
        if (o.includes('Trichoderma')) return 'ட்ரைக்கோடர்மா விரிடி உயிரியல் காரணி பயன்படுத்தவும்';
        return 'இயற்கை வேப்ப எண்ணெய் மற்றும் மூலிகை பூச்சிக்கொல்லி தெளிக்கவும்.';
      }
      return o;
    });

    newSymptoms = newSymptoms.map((s) => {
      if (!containsTamil(s)) {
        if (s.includes('White') || s.includes('spiraling')) return 'இலைகளின் அடியில் வெள்ளை மெழுகு போன்ற சுருள் புள்ளிகள்';
        if (s.includes('Brown') || s.includes('margin')) return 'இலை விளிம்புகளில் பழுப்பு நிற கருகல் கறைகள்';
        return 'இலைகளில் கருகல் புள்ளிகள் மற்றும் நிறமாற்றம்';
      }
      return s;
    });

    newPreventive = newPreventive.map((p) => {
      if (!containsTamil(p)) {
        return 'முறையான நீர் வடிகால் வசதி, பயிர் சுழற்சி மற்றும் பாதிக்கப்பட்ட இலைகளை அகற்றுதல்.';
      }
      return p;
    });
  }

  return {
    ...scan,
    cropName: localizedCrop,
    diseaseName: localizedDisease,
    summary: newSummary,
    symptoms: newSymptoms,
    chemicalTreatments: newChemical,
    organicTreatments: newOrganic,
    preventiveMeasures: newPreventive
  };
}
