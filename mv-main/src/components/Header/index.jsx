import React, { useState, useEffect } from 'react';
import { Globe, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

/**
 * ============================================================================
 * MODULE: PREMIUM HEADER NAVIGATION (mv-main)
 * Architecture: Dark-themed shell matching reference imagery.
 * Features: Custom SVG icons, Login/Signup dropdowns with 6+ roles,
 * Live Firebase Account detection, Full-screen 16-Language Modal saved
 * on device with RTL support, Find Help button, Mobile Two-Line Menu.
 * Strict Zero Emoji policy.
 * ============================================================================
 */

// ============================================================================
// CUSTOM ICONS (Pixel-perfect line vectors)
// ============================================================================

const IconRide = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="18" r="2.5" fill="currentColor" stroke="none" />
    <rect x="15" y="4" width="5" height="5" rx="1" fill="currentColor" stroke="none" />
    <path d="M6 15v-1a4 4 0 0 1 4-4h3a4 4 0 0 0 4-4V7" />
  </svg>
);

const IconDrive = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    <path d="M12 15v6" />
    <path d="M9.5 10.5L4.5 6.5" />
    <path d="M14.5 10.5L19.5 6.5" />
  </svg>
);

const IconBusiness = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8l1.5-4h15L21 8" />
    <path d="M3 8v2a3 3 0 0 0 6 0v-2" />
    <path d="M9 8v2a3 3 0 0 0 6 0v-2" />
    <path d="M15 8v2a3 3 0 0 0 6 0v-2" />
    <path d="M4 10v10h16V10" />
    <rect x="10" y="14" width="4" height="6" fill="currentColor" stroke="none" />
  </svg>
);

const IconAdmin = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);

const IconVendor = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const IconInvestor = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const TwoLineMenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="3" y1="15" x2="21" y2="15" />
  </svg>
);

// Built-in 16-language directory (15 Indian + Arabic, no external JSON files)
const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', rtl: false },
  { code: 'hi', label: 'हिन्दी', short: 'HI', rtl: false },
  { code: 'hinglish', label: 'Hinglish', short: 'HIN', rtl: false },
  { code: 'mr', label: 'मराठी', short: 'MR', rtl: false },
  { code: 'bn', label: 'বাংলা', short: 'BN', rtl: false },
  { code: 'te', label: 'తెలుగు', short: 'TE', rtl: false },
  { code: 'ta', label: 'தமிழ்', short: 'TA', rtl: false },
  { code: 'gu', label: 'ગુજરાતી', short: 'GU', rtl: false },
  { code: 'kn', label: 'ಕನ್ನಡ', short: 'KN', rtl: false },
  { code: 'ml', label: 'മലയാളം', short: 'ML', rtl: false },
  { code: 'pa', label: 'ਪੰਜਾਬੀ', short: 'PA', rtl: false },
  { code: 'or', label: 'ଓଡ଼ିଆ', short: 'OR', rtl: false },
  { code: 'as', label: 'অসমীয়া', short: 'AS', rtl: false },
  { code: 'bho', label: 'भोजपुरी', short: 'BHO', rtl: false },
  { code: 'ur', label: 'اردو', short: 'UR', rtl: true },
  { code: 'ar', label: 'العربية', short: 'AR', rtl: true }
];

// Built-in simple translations for every button and link in the header
const TEXT = {
  en: {
    products: 'Products', organizations: 'Organizations', volunteers: 'Volunteers', report: 'Report Issue', about: 'About',
    findHelp: 'Find Help', help: 'Support', login: 'Log in', signup: 'Sign up', account: 'My Account',
    signInPortal: 'Sign in to portal', createAccount: 'Create Account', accessPortals: 'Access Portals',
    chooseLang: 'Choose your language'
  },
  hi: {
    products: 'उत्पाद', organizations: 'संस्थाएं', volunteers: 'स्वयंसेवक', report: 'समस्या बताएं', about: 'हमारे बारे में',
    findHelp: 'मदद पाएं', help: 'सहायता', login: 'लॉग इन', signup: 'खाता बनाएं', account: 'मेरा खाता',
    signInPortal: 'पोर्टल में लॉग इन करें', createAccount: 'नया खाता बनाएं', accessPortals: 'सभी पोर्टल',
    chooseLang: 'अपनी भाषा चुनें'
  },
  hinglish: {
    products: 'Products', organizations: 'Sanstha', volunteers: 'Volunteers', report: 'Problem Batayein', about: 'About',
    findHelp: 'Madad Paayein', help: 'Support', login: 'Log in', signup: 'Sign up', account: 'Mera Account',
    signInPortal: 'Portal mein login karein', createAccount: 'Naya Account Banayein', accessPortals: 'Sabhi Portals',
    chooseLang: 'Apni bhasha chunein'
  },
  mr: {
    products: 'उत्पादने', organizations: 'संस्था', volunteers: 'स्वयंसेवक', report: 'समस्या नोंदवा', about: 'आमच्याबद्दल',
    findHelp: 'मदत मिळवा', help: 'सहाय्य', login: 'लॉग इन', signup: 'खाते उघडा', account: 'माझे खाते',
    signInPortal: 'पोर्टलवर लॉग इन करा', createAccount: 'नवीन खाते तयार करा', accessPortals: 'सर्व पोर्टल',
    chooseLang: 'तुमची भाषा निवडा'
  },
  bn: {
    products: 'পণ্য', organizations: 'সংস্থা', volunteers: 'স্বেচ্ছাসেবক', report: 'সমস্যা জানান', about: 'আমাদের সম্পর্কে',
    findHelp: 'সাহায্য পান', help: 'সহায়তা', login: 'লগ ইন', signup: 'অ্যাকাউন্ট খুলুন', account: 'আমার অ্যাকাউন্ট',
    signInPortal: 'পোর্টালে লগ ইন করুন', createAccount: 'নতুন অ্যাকাউন্ট তৈরি করুন', accessPortals: 'সব পোর্টাল',
    chooseLang: 'আপনার ভাষা বেছে নিন'
  },
  te: {
    products: 'ఉత్పత్తులు', organizations: 'సంస్థలు', volunteers: 'వాలంటీర్లు', report: 'సమస్య చెప్పండి', about: 'మా గురించి',
    findHelp: 'సహాయం పొందండి', help: 'మద్దతు', login: 'లాగ్ ఇన్', signup: 'ఖాతా తెరవండి', account: 'నా ఖాతా',
    signInPortal: 'పోర్టల్‌లో లాగ్ ఇన్ చేయండి', createAccount: 'కొత్త ఖాతా తెరవండి', accessPortals: 'అన్ని పోర్టల్స్',
    chooseLang: 'మీ భాషను ఎంచుకోండి'
  },
  ta: {
    products: 'தயாரிப்புகள்', organizations: 'நிறுவனங்கள்', volunteers: 'தன்னார்வலர்கள்', report: 'புகார் அளிக்க', about: 'எங்களை பற்றி',
    findHelp: 'உதவி பெறுக', help: 'ஆதரவு', login: 'உள்நுழை', signup: 'கணக்கு தொடங்கு', account: 'என் கணக்கு',
    signInPortal: 'போர்ட்டலில் உள்நுழையவும்', createAccount: 'புதிய கணக்கு உருவாக்கவும்', accessPortals: 'அனைத்து போர்ட்டல்கள்',
    chooseLang: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்'
  },
  gu: {
    products: 'ઉત્પાદનો', organizations: 'સંસ્થાઓ', volunteers: 'સ્વયંસેવકો', report: 'સમસ્યા જણાવો', about: 'અમારા વિશે',
    findHelp: 'મદદ મેળવો', help: 'સહાય', login: 'લોગ ઇન', signup: 'ખાતું બનાવો', account: 'મારું ખાતું',
    signInPortal: 'પોર્ટલમાં લોગ ઇન કરો', createAccount: 'નવું ખાતું બનાવો', accessPortals: 'બધા પોર્ટલ',
    chooseLang: 'તમારી ભાષા પસંદ કરો'
  },
  kn: {
    products: 'ಉತ್ಪನ್ನಗಳು', organizations: 'ಸಂಸ್ಥೆಗಳು', volunteers: 'ಸ್ವಯಂಸೇವಕರು', report: 'ಸಮಸ್ಯೆ ತಿಳಿಸಿ', about: 'ನಮ್ಮ ಬಗ್ಗೆ',
    findHelp: 'ಸಹಾಯ ಪಡೆಯಿರಿ', help: 'ಬೆಂಬಲ', login: 'ಲಾಗ್ ಇನ್', signup: 'ಖಾತೆ ತೆರೆಯಿರಿ', account: 'ನನ್ನ ಖಾತೆ',
    signInPortal: 'ಪೋರ್ಟಲ್‌ಗೆ ಲಾಗ್ ಇನ್ ಮಾಡಿ', createAccount: 'ಹೊಸ ಖಾತೆ ರಚಿಸಿ', accessPortals: 'ಎಲ್ಲಾ ಪೋರ್ಟಲ್‌ಗಳು',
    chooseLang: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ'
  },
  ml: {
    products: 'ഉൽപ്പന്നങ്ങൾ', organizations: 'സംഘടനകൾ', volunteers: 'വോളണ്ടിയർമാർ', report: 'പ്രശ്നം അറിയിക്കുക', about: 'ഞങ്ങളെക്കുറിച്ച്',
    findHelp: 'സഹായം നേടുക', help: 'പിന്തുണ', login: 'ലോഗിൻ', signup: 'അക്കൗണ്ട് തുടങ്ങുക', account: 'എന്റെ അക്കൗണ്ട്',
    signInPortal: 'പോർട്ടലിൽ ലോഗിൻ ചെയ്യുക', createAccount: 'പുതിയ അക്കൗണ്ട് തുടങ്ങുക', accessPortals: 'എല്ലാ പോർട്ടലുകളും',
    chooseLang: 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക'
  },
  pa: {
    products: 'ਉਤਪਾਦ', organizations: 'ਸੰਸਥਾਵਾਂ', volunteers: 'ਵਲੰਟੀਅਰ', report: 'ਸਮੱਸਿਆ ਦੱਸੋ', about: 'ਸਾਡੇ ਬਾਰੇ',
    findHelp: 'ਮਦਦ ਲਓ', help: 'ਸਹਾਇਤਾ', login: 'ਲੌਗ ਇਨ', signup: 'ਖਾਤਾ ਬਣਾਓ', account: 'ਮੇਰਾ ਖਾਤਾ',
    signInPortal: 'ਪੋਰਟਲ ਵਿੱਚ ਲੌਗ ਇਨ ਕਰੋ', createAccount: 'ਨਵਾਂ ਖਾਤਾ ਬਣਾਓ', accessPortals: 'ਸਾਰੇ ਪੋਰਟਲ',
    chooseLang: 'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ'
  },
  or: {
    products: 'ଉତ୍ପାଦ', organizations: 'ସଂସ୍ଥା', volunteers: 'ସ୍ୱେଚ୍ଛାସେବୀ', report: 'ସମସ୍ୟା ଜଣାନ୍ତୁ', about: 'ଆମ ବିଷୟରେ',
    findHelp: 'ସାହାଯ୍ୟ ପାଆନ୍ତୁ', help: 'ସହାୟତା', login: 'ଲଗ୍ ଇନ୍', signup: 'ଖାତା ଖୋଲନ୍ତୁ', account: 'ମୋ ଖାତା',
    signInPortal: 'ପୋର୍ଟାଲରେ ଲଗ୍ ଇନ୍ କରନ୍ତୁ', createAccount: 'ନୂଆ ଖାତା ଖୋଲନ୍ତୁ', accessPortals: 'ସବୁ ପୋର୍ଟାଲ୍',
    chooseLang: 'ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ'
  },
  as: {
    products: 'উৎপাদন', organizations: 'সংস্থা', volunteers: 'স্বেচ্ছাসেৱক', report: 'সমস্যা জনাওক', about: 'আমাৰ বিষয়ে',
    findHelp: 'সহায় পাওক', help: 'সহায়তা', login: 'লগ ইন', signup: 'একাউণ্ট খোলক', account: 'মোৰ একাউণ্ট',
    signInPortal: 'পৰ্টেলত লগ ইন কৰক', createAccount: 'নতুন একাউণ্ট খোলক', accessPortals: 'সকলো পৰ্টেল',
    chooseLang: 'আপোনাৰ ভাষা বাছনি কৰক'
  },
  bho: {
    products: 'उत्पाद', organizations: 'संस्था', volunteers: 'स्वयंसेवक', report: 'समस्या बताईं', about: 'हमरा बारे में',
    findHelp: 'मदद पाईं', help: 'सहायता', login: 'लॉग इन', signup: 'खाता बनाईं', account: 'हमार खाता',
    signInPortal: 'पोर्टल में लॉग इन करीं', createAccount: 'नया खाता बनाईं', accessPortals: 'सभ पोर्टल',
    chooseLang: 'आपन भाषा चुनीं'
  },
  ur: {
    products: 'مصنوعات', organizations: 'تنظیمیں', volunteers: 'رضاکار', report: 'مسئلہ بتائیں', about: 'ہمارے بارے میں',
    findHelp: 'مدد حاصل کریں', help: 'سپورٹ', login: 'لاگ ان', signup: 'اکاؤنٹ بنائیں', account: 'میرا اکاؤنٹ',
    signInPortal: 'پورٹل میں لاگ ان کریں', createAccount: 'نیا اکاؤنٹ بنائیں', accessPortals: 'تمام پورٹلز',
    chooseLang: 'اپنی زبان منتخب کریں'
  },
  ar: {
    products: 'المنتجات', organizations: 'المنظمات', volunteers: 'المتطوعون', report: 'الإبلاغ عن مشكلة', about: 'من نحن',
    findHelp: 'اطلب المساعدة', help: 'الدعم', login: 'تسجيل الدخول', signup: 'إنشاء حساب', account: 'حسابي',
    signInPortal: 'تسجيل الدخول إلى البوابة', createAccount: 'إنشاء حساب جديد', accessPortals: 'جميع البوابات',
    chooseLang: 'اختر لغتك'
  }
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isLogInOpen, setIsLogInOpen] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedLang, setSelectedLang] = useState(() => {
    const saved = localStorage.getItem('movyra_lang');
    return LANGUAGES.find((l) => l.code === saved) || LANGUAGES[0];
  });

  const t = TEXT[selectedLang.code] || TEXT.en;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Firebase user session check
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Apply saved language direction (RTL for Urdu/Arabic) on load and change
  useEffect(() => {
    document.documentElement.lang = selectedLang.code;
    document.documentElement.dir = selectedLang.rtl ? 'rtl' : 'ltr';
  }, [selectedLang]);

  // Prevent background scrolling when modals are open
  useEffect(() => {
    if (isLangModalOpen || isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLangModalOpen, isMobileMenuOpen]);

  const handleLanguageSelect = (langObj) => {
    setSelectedLang(langObj);
    localStorage.setItem('movyra_lang', langObj.code);
    window.dispatchEvent(new CustomEvent('movyra_lang_change', { detail: langObj.code }));
    setIsLangModalOpen(false);
  };

  // Routing Configuration Matrix
  const roleRoutes = [
    { label: 'Citizen / Help Seeker', icon: IconRide, link: '/dashboard' },
    { label: 'NGO / Organization (SevaSetu)', icon: IconBusiness, link: '/org-dashboard' },
    { label: 'Volunteer', icon: IconDrive, link: '/volunteers' },
    { label: 'Local Business', icon: IconVendor, link: '/products' },
    { label: 'System Admin', icon: IconAdmin, link: '/admin' },
    { label: 'Partner With Us', icon: IconInvestor, link: '/organizations' }
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${scrolled ? 'bg-black py-4 shadow-xl' : 'bg-black py-5'}`}>
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Left: Brand & Primary Links */}
          <div className="flex items-center gap-10">
            <a href="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="Movyra" className="h-8 w-auto" onError={(e) => e.target.style.display = 'none'} />
              <span className="text-[28px] font-black tracking-tighter text-white hover:text-gray-300 transition-colors">
                MOVYRA
              </span>
            </a>
            
            <div className="hidden lg:flex items-center gap-4 font-bold text-[15px] text-white">
              <a href="/products" className="hover:bg-white/10 px-4 py-2 rounded-full transition-all">{t.products}</a>
              <a href="/organizations" className="hover:bg-white/10 px-4 py-2 rounded-full transition-all">{t.organizations}</a>
              <a href="/volunteers" className="hover:bg-white/10 px-4 py-2 rounded-full transition-all">{t.volunteers}</a>
              <a href="/report" className="hover:bg-white/10 px-4 py-2 rounded-full transition-all">{t.report}</a>
              <a href="/about" className="hover:bg-white/10 px-4 py-2 rounded-full transition-all flex items-center gap-2">{t.about} <ChevronDownIcon /></a>
            </div>
          </div>

          {/* Right: Secondary Links & Actions */}
          <div className="hidden lg:flex items-center gap-3 font-bold text-[15px] text-white">
            
            <button 
              onClick={() => setIsLangModalOpen(true)}
              className="flex items-center gap-2 hover:bg-white/10 px-3 py-2 rounded-full transition-all"
              aria-label="Change Language"
            >
              <Globe size={16} /> {selectedLang.short}
            </button>
            
            <a href="/help" className="bg-white/15 hover:bg-white/25 text-white px-4 py-2 rounded-full transition-all">
              {t.findHelp}
            </a>

            <a href="/support" className="hover:bg-white/10 px-3 py-2 rounded-full transition-all">
              {t.help}
            </a>
            
            {currentUser ? (
              <a
                href="/dashboard"
                className="bg-white text-black px-5 py-2.5 rounded-full font-black hover:bg-gray-200 transition-colors shadow-sm flex items-center gap-2 ml-2"
              >
                <User size={16} />
                {t.account}
              </a>
            ) : (
              <>
                {/* LOG IN DROPDOWN */}
                <div 
                  className="relative"
                  onMouseEnter={() => setIsLogInOpen(true)}
                  onMouseLeave={() => setIsLogInOpen(false)}
                >
                  <button className="hover:bg-white/10 px-3 py-2 rounded-full transition-all">{t.login}</button>
                  <AnimatePresence>
                    {isLogInOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute right-0 top-full mt-4 w-[320px] bg-white rounded-[24px] shadow-[0_20px_60px_rgba(0,0,0,0.2)] py-4 flex flex-col border border-gray-100 z-50 overflow-hidden"
                      >
                        <div className="absolute -top-4 left-0 w-full h-4 bg-transparent" />
                        <div className="px-6 pb-2 pt-2 text-xs font-black text-gray-400 uppercase tracking-widest">{t.signInPortal}</div>
                        {roleRoutes.map((role, idx) => (
                          <a key={idx} href={role.link} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors group">
                            <span className="text-[16px] font-bold text-black tracking-tight group-hover:text-blue-600 transition-colors">{role.label}</span>
                            <div className="text-gray-400 group-hover:text-blue-600 transition-colors"><role.icon /></div>
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                {/* SIGN UP DROPDOWN */}
                <div 
                  className="relative ml-2"
                  onMouseEnter={() => setIsSignUpOpen(true)}
                  onMouseLeave={() => setIsSignUpOpen(false)}
                >
                  <button className="bg-white text-black px-5 py-2.5 rounded-full font-black hover:bg-gray-200 transition-colors shadow-sm">
                    {t.signup}
                  </button>
                  
                  <AnimatePresence>
                    {isSignUpOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute right-0 top-full mt-4 w-[320px] bg-white rounded-[24px] shadow-[0_20px_60px_rgba(0,0,0,0.2)] py-4 flex flex-col border border-gray-100 z-50 overflow-hidden"
                      >
                        <div className="absolute -top-4 left-0 w-full h-4 bg-transparent" />
                        <div className="px-6 pb-2 pt-2 text-xs font-black text-gray-400 uppercase tracking-widest">{t.createAccount}</div>
                        {roleRoutes.map((role, idx) => (
                          <a key={idx} href={role.link} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors group">
                            <span className="text-[16px] font-bold text-black tracking-tight group-hover:text-blue-600 transition-colors">{role.label}</span>
                            <div className="text-gray-400 group-hover:text-blue-600 transition-colors"><role.icon /></div>
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setIsLangModalOpen(true)}
              className="flex items-center gap-1.5 text-white hover:bg-white/10 px-3 py-2 rounded-full text-sm font-bold transition-colors"
              aria-label="Change Language"
            >
              <Globe size={16} /> {selectedLang.short}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-white hover:bg-white/10 p-2 rounded-full transition-colors"
              aria-label="Open Menu"
            >
              <TwoLineMenuIcon />
            </button>
          </div>
        </div>
      </nav>

      {/* =====================================================================
          FULL-SCREEN LANGUAGE MODAL (16 LANGUAGES SAVED ON DEVICE)
          ===================================================================== */}
      <AnimatePresence>
        {isLangModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[100] bg-white flex flex-col pt-24 px-6 md:px-24 overflow-y-auto"
          >
            <div className="w-full flex justify-end mb-12">
              <button 
                onClick={() => setIsLangModalOpen(false)}
                className="text-black hover:bg-gray-100 p-3 rounded-full transition-colors"
                aria-label="Close Language Menu"
              >
                <X size={32} strokeWidth={3} />
              </button>
            </div>
            
            <div className="max-w-5xl mx-auto w-full">
              <h2 className="text-[36px] md:text-[52px] font-black text-black tracking-tighter mb-16">
                {t.chooseLang}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 pb-20">
                {LANGUAGES.map((lang) => (
                  <button 
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang)}
                    className={`text-left text-[20px] md:text-[24px] font-bold transition-colors ${
                      selectedLang.code === lang.code
                        ? 'text-black underline underline-offset-8'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          FULL-SCREEN MOBILE MENU
          ===================================================================== */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[100] bg-black text-white flex flex-col"
          >
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Movyra" className="h-8 w-auto" onError={(e) => e.target.style.display = 'none'} />
                <span className="text-[28px] font-black tracking-tighter">MOVYRA</span>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:bg-white/10 p-2 rounded-full ml-2" aria-label="Close Menu">
                  <X size={28} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            <div className="flex flex-col px-6 pt-8 gap-6 flex-grow overflow-y-auto">
              <a href="/help" onClick={() => setIsMobileMenuOpen(false)} className="bg-white text-black text-center py-4 rounded-full text-[20px] font-black tracking-tight">
                {t.findHelp}
              </a>
              <a href="/products" onClick={() => setIsMobileMenuOpen(false)} className="text-[32px] font-bold tracking-tight hover:text-gray-300 transition-colors">{t.products}</a>
              <a href="/organizations" onClick={() => setIsMobileMenuOpen(false)} className="text-[32px] font-bold tracking-tight hover:text-gray-300 transition-colors">{t.organizations}</a>
              <a href="/volunteers" onClick={() => setIsMobileMenuOpen(false)} className="text-[32px] font-bold tracking-tight hover:text-gray-300 transition-colors">{t.volunteers}</a>
              <a href="/report" onClick={() => setIsMobileMenuOpen(false)} className="text-[32px] font-bold tracking-tight hover:text-gray-300 transition-colors">{t.report}</a>
              <a href="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-[32px] font-bold tracking-tight hover:text-gray-300 transition-colors flex items-center justify-between">
                {t.about} <ChevronDownIcon />
              </a>
              <a href="/support" onClick={() => setIsMobileMenuOpen(false)} className="text-[32px] font-bold tracking-tight hover:text-gray-300 transition-colors">{t.help}</a>
              
              {/* Mobile Role Selection Matrix */}
              <div className="mt-6 border-t border-white/20 pt-8 space-y-6">
                <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">{t.accessPortals}</p>
                {roleRoutes.map((role, idx) => (
                   <a key={idx} href={role.link} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 text-white hover:text-gray-300">
                     <div className="text-white"><role.icon /></div>
                     <span className="text-xl font-bold">{role.label}</span>
                   </a>
                ))}
              </div>

              <button 
                onClick={() => { setIsMobileMenuOpen(false); setIsLangModalOpen(true); }}
                className="flex items-center gap-3 text-[18px] font-bold mt-10 w-fit hover:text-gray-300 transition-colors pb-12"
              >
                <Globe size={24} /> {selectedLang.label} ({selectedLang.short})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}