import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Strict real-time initialization using local environment variables.
// Ensure your .env file contains these exact VITE_ keys.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase Application
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore for live data syncing
export const db = getFirestore(app);

// Initialize Firebase Authentication for strict admin gates
export const auth = getAuth(app);

// Initialize Google Auth Provider for admin OAuth flows
export const googleProvider = new GoogleAuthProvider();

// Export app instance for shared use across mv-main
export { app };

// Real-time check to verify live project keys are present
export const isFirebaseReady = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);

// Built-in 15-language simple connection messages (no separate language files)
export const CONNECTION_MESSAGES = {
  en: {
    online: "Connected. Live updates are active.",
    offline: "No internet. Your form is saved on this phone and will send when internet returns.",
    missing: "Service setup is incomplete. Please try again later."
  },
  hi: {
    online: "जुड़ा हुआ है। लाइव अपडेट चालू हैं।",
    offline: "इंटरनेट नहीं है। आपका फॉर्म इस फोन में सेव है और इंटरनेट आने पर भेज दिया जाएगा।",
    missing: "सेवा की सेटिंग अधूरी है। कृपया बाद में कोशिश करें।"
  },
  hinglish: {
    online: "Connected hai. Live updates chalu hain.",
    offline: "Internet nahi hai. Aapka form is phone mein save hai, internet aane par bhej diya jayega.",
    missing: "Service setup adhura hai. Kripya baad mein try karein."
  },
  mr: {
    online: "जोडलेले आहे. थेट माहिती सुरू आहे.",
    offline: "इंटरनेट नाही. तुमचा फॉर्म या फोनमध्ये जतन केला आहे, इंटरनेट आल्यावर पाठवला जाईल.",
    missing: "सेवा सेटअप अपूर्ण आहे. कृपया नंतर प्रयत्न करा."
  },
  gu: {
    online: "જોડાયેલ છે. લાઇવ અપડેટ ચાલુ છે.",
    offline: "ઇન્ટરનેટ નથી. તમારું ફોર્મ આ ફોનમાં સાચવેલ છે, ઇન્ટરનેટ આવતા મોકલવામાં આવશે.",
    missing: "સેવા સેટઅપ અધૂરું છે. કૃપા કરીને પછી પ્રયાસ કરો."
  },
  te: {
    online: "కనెక్ట్ అయింది. లైవ్ అప్‌డేట్స్ అందుబాటులో ఉన్నాయి.",
    offline: "ఇంటర్నెట్ లేదు. మీ ఫారమ్ ఈ ఫోన్‌లో సేవ్ చేయబడింది, ఇంటర్నెట్ రాగానే పంపబడుతుంది.",
    missing: "సేవ సెటప్ పూర్తి కాలేదు. దయచేసి తర్వాత ప్రయత్నించండి."
  },
  ta: {
    online: "இணைக்கப்பட்டுள்ளது. நேரடி தகவல்கள் செயல்பாட்டில் உள்ளன.",
    offline: "இணையம் இல்லை. உங்கள் படிவம் இந்த போனில் சேமிக்கப்பட்டுள்ளது, இணையம் வந்ததும் அனுப்பப்படும்.",
    missing: "சேவை அமைப்பு முழுமையடையவில்லை. பின்னர் முயற்சிக்கவும்."
  },
  kn: {
    online: "ಸಂಪರ್ಕಗೊಂಡಿದೆ. ಲೈವ್ ಮಾಹಿತಿ ಚಾಲ್ತಿಯಲ್ಲಿದೆ.",
    offline: "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ. ನಿಮ್ಮ ಫಾರ್ಮ್ ಈ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಇಂಟರ್ನೆಟ್ ಬಂದಾಗ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",
    missing: "ಸೇವೆಯ ಸೆಟಪ್ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಪ್ರಯತ್ನಿಸಿ."
  },
  ml: {
    online: "ബന്ധിപ്പിച്ചു. തത്സമയ വിവരങ്ങൾ ലഭ്യമാണ്.",
    offline: "ഇന്റർനെറ്റ് ഇല്ല. നിങ്ങളുടെ ഫോം ഈ ഫോണിൽ സേവ് ചെയ്തിട്ടുണ്ട്, ഇന്റർനെറ്റ് വരുമ്പോൾ അയയ്ക്കും.",
    missing: "സേവന ക്രമീകരണം പൂർത്തിയായിട്ടില്ല. ദയവായി പിന്നീട് ശ്രമിക്കുക."
  },
  bn: {
    online: "সংযুক্ত আছে। লাইভ আপডেট চালু আছে।",
    offline: "ইন্টারনেট নেই। আপনার ফর্ম এই ফোনে সেভ করা আছে, ইন্টারনেট এলে পাঠানো হবে।",
    missing: "সেবার সেটআপ অসম্পূর্ণ। অনুগ্রহ করে পরে চেষ্টা করুন।"
  },
  pa: {
    online: "ਜੁੜਿਆ ਹੋਇਆ ਹੈ। ਲਾਈਵ ਅੱਪਡੇਟ ਚਾਲੂ ਹਨ।",
    offline: "ਇੰਟਰਨੈੱਟ ਨਹੀਂ ਹੈ। ਤੁਹਾਡਾ ਫਾਰਮ ਇਸ ਫੋਨ ਵਿੱਚ ਸੇਵ ਹੈ, ਇੰਟਰਨੈੱਟ ਆਉਣ 'ਤੇ ਭੇਜਿਆ ਜਾਵੇਗਾ।",
    missing: "ਸੇਵਾ ਸੈੱਟਅੱਪ ਅਧੂਰਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"
  },
  or: {
    online: "ସଂଯୁକ୍ତ ଅଛି। ଲାଇଭ୍ ଅପଡେଟ୍ ଚାଲୁ ଅଛି।",
    offline: "ଇଣ୍ଟରନେଟ୍ ନାହିଁ। ଆପଣଙ୍କ ଫର୍ମ ଏହି ଫୋନରେ ସେଭ୍ ଅଛି, ଇଣ୍ଟରନେଟ୍ ଆସିଲେ ପଠାଯିବ।",
    missing: "ସେବା ସେଟଅପ୍ ଅସମ୍ପୂର୍ଣ୍ଣ। ଦୟାକରି ପରେ ଚେଷ୍ଟା କରନ୍ତୁ।"
  },
  as: {
    online: "সংযুক্ত হৈছে। লাইভ আপডেট চলি আছে।",
    offline: "ইণ্টাৰনেট নাই। আপোনাৰ ফৰ্ম এই ফোনত চেভ কৰা আছে, ইণ্টাৰনেট আহিলে পঠিওৱা হ'ব।",
    missing: "সেৱাৰ ছেটআপ অসম্পূৰ্ণ। অনুগ্ৰহ কৰি পাছত চেষ্টা কৰক।"
  },
  ur: {
    online: "کنیکٹ ہو گیا ہے۔ لائیو اپ ڈیٹس جاری ہیں۔",
    offline: "انٹرنیٹ نہیں ہے۔ آپ کا فارم اس فون میں محفوظ ہے، انٹرنیٹ آنے پر بھیج دیا جائے گا۔",
    missing: "سروس کا سیٹ اپ نامکمل ہے۔ براہ کرم بعد میں کوشش کریں۔"
  },
  bho: {
    online: "जुड़ गइल बा। लाइव अपडेट चालू बा।",
    offline: "इंटरनेट नइखे। राउर फॉर्म एह फोन में सेव बा, इंटरनेट अइला पर भेज दिहल जाई।",
    missing: "सेवा के सेटिंग अधूरा बा। कृपया बाद में कोशिश करीं।"
  }
};

// Helper to get the right message in the user's selected language
export const getConnectionMessage = (lang = "en", status = "online") => {
  const pack = CONNECTION_MESSAGES[lang] || CONNECTION_MESSAGES.en;
  return pack[status] || CONNECTION_MESSAGES.en.online;
};