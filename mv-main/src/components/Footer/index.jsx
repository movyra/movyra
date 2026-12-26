import React, { useState, useEffect } from 'react';
import { Linkedin, Instagram, Globe, MapPin } from 'lucide-react';

/**
 * ============================================================================
 * MODULE: PREMIUM FOOTER NAVIGATION (mv-main)
 * Architecture: Deep, dark-themed, multi-column layout matching reference.
 * Features: Custom SVG icons (including modern X logo), Movyra Logo
 * integration, App Store / Google Play badges, live 16-language sync,
 * clear ownership by AnyAstro Techno Solutions, and future logistics notice.
 * Strict Zero Emoji policy.
 * ============================================================================
 */

// ============================================================================
// CUSTOM ASSETS & SVGs (Strictly no emojis)
// ============================================================================

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

const XTwitterIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.005 4.15H5.059z" />
  </svg>
);

const AppStoreBadge = () => (
  <svg viewBox="0 0 160 48" fill="none" className="h-10 hover:opacity-80 transition-opacity cursor-pointer border border-white/20 rounded-lg">
    <rect width="160" height="48" rx="8" fill="black" />
    <path d="M36.05 16.25c-.2-3.1 2.55-4.6 2.65-4.7-1.45-2.1-3.7-2.4-4.5-2.45-1.9-.2-3.7 1.15-4.65 1.15-.95 0-2.45-1.1-4.05-1.1-2.05 0-3.95 1.2-4.95 3-2.05 3.55-.5 8.75 1.45 11.65.95 1.4 2.1 2.95 3.6 2.9 1.45-.05 2.05-.95 3.8-.95 1.7 0 2.25.95 3.8.9 1.6-.05 2.55-1.45 3.5-2.85 1.1-1.6 1.55-3.15 1.6-3.25-.05-.05-3-1.15-3.25-4.3zM32.35 11.5c.8-1 1.35-2.35 1.2-3.75-1.15.05-2.6.8-3.45 1.8-.75.85-1.4 2.25-1.2 3.6 1.3.1 2.65-.65 3.45-1.65z" fill="white" />
    <text x="50" y="20" fill="white" fontSize="9" fontFamily="sans-serif">Download on the</text>
    <text x="49" y="36" fill="white" fontSize="16" fontFamily="sans-serif" fontWeight="bold">App Store</text>
  </svg>
);

const GooglePlayBadge = () => (
  <svg viewBox="0 0 160 48" fill="none" className="h-10 hover:opacity-80 transition-opacity cursor-pointer border border-white/20 rounded-lg">
    <rect width="160" height="48" rx="8" fill="black" />
    <path d="M21.5 12.5l12.5 7.5-12.5 7.5v-15z" fill="white" />
    <path d="M21.5 12.5l12.5 7.5-4 4-8.5-11.5z" fill="white" opacity="0.8" />
    <path d="M21.5 27.5l12.5-7.5-4-4-8.5 11.5z" fill="white" opacity="0.6" />
    <text x="46" y="20" fill="white" fontSize="9" fontFamily="sans-serif">GET IT ON</text>
    <text x="45" y="36" fill="white" fontSize="16" fontFamily="sans-serif" fontWeight="bold">Google Play</text>
  </svg>
);

// Built-in 16-language labels (no separate JSON files)
const FOOTER_TEXT = {
  en: {
    langName: 'English',
    location: 'Pune, India',
    helpCentre: 'Help Centre',
    colProducts: 'Our Products',
    colCommunity: 'Community',
    colTrust: 'Trust & Safety',
    colFuture: 'Future Plans',
    allProducts: 'All Products',
    findHelp: 'Find Help',
    reportIssue: 'Report a Problem',
    organizations: 'Organizations',
    volunteers: 'Volunteers',
    resources: 'Free Resources',
    about: 'About Movyra',
    safety: 'Safety Centre',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    accessibility: 'Accessibility',
    futureNote: 'Delivery and logistics services are planned for a future release. Today, our main focus is community support, NGO connections, and local problem solving.',
    ctaButton: 'Find Help Now',
    copyright: '2026 Movyra. Built and operated by AnyAstro Techno Solutions.'
  },
  hi: {
    langName: 'हिन्दी',
    location: 'पुणे, भारत',
    helpCentre: 'सहायता केंद्र',
    colProducts: 'हमारे उत्पाद',
    colCommunity: 'समुदाय',
    colTrust: 'सुरक्षा और भरोसा',
    colFuture: 'आने वाली सेवाएं',
    allProducts: 'सभी उत्पाद',
    findHelp: 'मदद पाएं',
    reportIssue: 'समस्या बताएं',
    organizations: 'संस्थाएं',
    volunteers: 'स्वयंसेवक',
    resources: 'मुफ्त संसाधन',
    about: 'मोविरा के बारे में',
    safety: 'सुरक्षा केंद्र',
    privacy: 'गोपनीयता नीति',
    terms: 'उपयोग की शर्तें',
    accessibility: 'सुगम्यता',
    futureNote: 'डिलीवरी और लॉजिस्टिक्स सेवाएं भविष्य के लिए रखी गई हैं। अभी हमारा पूरा ध्यान लोगों की मदद, संस्थाओं से जुड़ाव और स्थानीय समस्याओं को सुलझाने पर है।',
    ctaButton: 'अभी मदद पाएं',
    copyright: '2026 मोविरा। AnyAstro Techno Solutions द्वारा निर्मित और संचालित।'
  },
  hinglish: {
    langName: 'Hinglish',
    location: 'Pune, India',
    helpCentre: 'Help Centre',
    colProducts: 'Hamare Products',
    colCommunity: 'Community',
    colTrust: 'Safety aur Bharosa',
    colFuture: 'Aane Wali Services',
    allProducts: 'Sabhi Products',
    findHelp: 'Madad Paayein',
    reportIssue: 'Problem Batayein',
    organizations: 'Sanstha',
    volunteers: 'Volunteers',
    resources: 'Free Samaan',
    about: 'Movyra ke Baare Mein',
    safety: 'Safety Centre',
    privacy: 'Privacy Policy',
    terms: 'Niyam aur Shartein',
    accessibility: 'Aasan Upayog',
    futureNote: 'Delivery aur logistics services aane wale samay mein shuru hongi. Abhi hamara poora dhyan logon ki madad, NGOs aur local problems solve karne par hai.',
    ctaButton: 'Abhi Madad Paayein',
    copyright: '2026 Movyra. AnyAstro Techno Solutions dwara banaya aur chalaya gaya.'
  },
  mr: {
    langName: 'मराठी',
    location: 'पुणे, भारत',
    helpCentre: 'मदत केंद्र',
    colProducts: 'आमची उत्पादने',
    colCommunity: 'समुदाय',
    colTrust: 'सुरक्षा आणि विश्वास',
    colFuture: 'भविष्यातील सेवा',
    allProducts: 'सर्व उत्पादने',
    findHelp: 'मदत मिळवा',
    reportIssue: 'समस्या नोंदवा',
    organizations: 'संस्था',
    volunteers: 'स्वयंसेवक',
    resources: 'मोफत साधने',
    about: 'मोविरा बद्दल',
    safety: 'सुरक्षा केंद्र',
    privacy: 'गोपनीयता धोरण',
    terms: 'वापराच्या अटी',
    accessibility: 'सुलभता',
    futureNote: 'डिलिव्हरी आणि लॉजिस्टिक्स सेवा भविष्यात सुरू केल्या जातील. सध्या आमचे मुख्य लक्ष लोकांना मदत करणे, संस्था जोडणे आणि स्थानिक समस्या सोडवणे यावर आहे.',
    ctaButton: 'आता मदत मिळवा',
    copyright: '2026 मोविरा. AnyAstro Techno Solutions द्वारे निर्मित आणि संचालित.'
  },
  bn: {
    langName: 'বাংলা',
    location: 'পুনে, ভারত',
    helpCentre: 'সহায়তা কেন্দ্র',
    colProducts: 'আমাদের পণ্য',
    colCommunity: 'সম্প্রদায়',
    colTrust: 'নিরাপত্তা ও বিশ্বাস',
    colFuture: 'ভবিষ্যৎ পরিকল্পনা',
    allProducts: 'সব পণ্য',
    findHelp: 'সাহায্য পান',
    reportIssue: 'সমস্যা জানান',
    organizations: 'সংস্থা',
    volunteers: 'স্বেচ্ছাসেবক',
    resources: 'বিনামূল্যে সামগ্রী',
    about: 'মোভিরা সম্পর্কে',
    safety: 'নিরাপত্তা কেন্দ্র',
    privacy: 'গোপনীয়তা নীতি',
    terms: 'ব্যবহারের শর্তাবলী',
    accessibility: 'সহজ ব্যবহার',
    futureNote: 'ডেলিভারি এবং লজিস্টিকস পরিষেবা ভবিষ্যতে চালু করা হবে। বর্তমানে আমাদের মূল লক্ষ্য মানুষের সাহায্য, এনজিও সংযোগ এবং স্থানীয় সমস্যার সমাধান।',
    ctaButton: 'এখনই সাহায্য পান',
    copyright: '2026 মোভিরা। AnyAstro Techno Solutions দ্বারা নির্মিত ও পরিচালিত।'
  },
  te: {
    langName: 'తెలుగు',
    location: 'పుణె, భారతదేశం',
    helpCentre: 'సహాయ కేంద్రం',
    colProducts: 'మా ఉత్పత్తులు',
    colCommunity: 'కమ్యూనిటీ',
    colTrust: 'భద్రత మరియు నమ్మకం',
    colFuture: 'భవిష్యత్ సేవలు',
    allProducts: 'అన్ని ఉత్పత్తులు',
    findHelp: 'సహాయం పొందండి',
    reportIssue: 'సమస్య చెప్పండి',
    organizations: 'సంస్థలు',
    volunteers: 'వాలంటీర్లు',
    resources: 'ఉచిత వనరులు',
    about: 'మోవిరా గురించి',
    safety: 'భద్రతా కేంద్రం',
    privacy: 'గోప్యతా విధానం',
    terms: 'నిబంధనలు',
    accessibility: 'అందుబాటు',
    futureNote: 'డెలివరీ మరియు లాజిస్టిక్స్ సేవలు భవిష్యత్తులో అందుబాటులోకి వస్తాయి. ప్రస్తుతం మా ప్రధాన దృష్టి ప్రజలకు సహాయం చేయడం మరియు స్థానిక సమస్యలను పరిష్కరించడం.',
    ctaButton: 'ఇప్పుడే సహాయం పొందండి',
    copyright: '2026 మోవిరా. AnyAstro Techno Solutions ద్వారా నిర్వహించబడుతుంది.'
  },
  ta: {
    langName: 'தமிழ்',
    location: 'புனே, இந்தியா',
    helpCentre: 'உதவி மையம்',
    colProducts: 'எங்கள் தயாரிப்புகள்',
    colCommunity: 'சமூகம்',
    colTrust: 'பாதுகாப்பு மற்றும் நம்பிக்கை',
    colFuture: 'எதிர்கால சேவைகள்',
    allProducts: 'அனைத்து தயாரிப்புகள்',
    findHelp: 'உதவி பெறுக',
    reportIssue: 'புகார் அளிக்க',
    organizations: 'நிறுவனங்கள்',
    volunteers: 'தன்னார்வலர்கள்',
    resources: 'இலவச பொருட்கள்',
    about: 'மோவிரா பற்றி',
    safety: 'பாதுகாப்பு மையம்',
    privacy: 'தனியுரிமைக் கொள்கை',
    terms: 'விதிமுறைகள்',
    accessibility: 'எளிய அணுகல்',
    futureNote: 'டெலிவரி மற்றும் லாஜிஸ்டிக்ஸ் சேவைகள் எதிர்காலத்தில் திட்டமிடப்பட்டுள்ளன. தற்போது எங்கள் முக்கிய நோக்கம் சமூக உதவி மற்றும் உள்ளூர் பிரச்சினைகளை தீர்ப்பது.',
    ctaButton: 'இப்போதே உதவி பெறுக',
    copyright: '2026 மோவிரா. AnyAstro Techno Solutions நிறுவனத்தால் இயக்கப்படுகிறது.'
  },
  gu: {
    langName: 'ગુજરાતી',
    location: 'પુણે, ભારત',
    helpCentre: 'મદદ કેન્દ્ર',
    colProducts: 'અમારા ઉત્પાદનો',
    colCommunity: 'સમુદાય',
    colTrust: 'સુરક્ષા અને વિશ્વાસ',
    colFuture: 'ભવિષ્યની સેવાઓ',
    allProducts: 'બધા ઉત્પાદનો',
    findHelp: 'મદદ મેળવો',
    reportIssue: 'સમસ્યા જણાવો',
    organizations: 'સંસ્થાઓ',
    volunteers: 'સ્વયંસેવકો',
    resources: 'મફત સાધનો',
    about: 'મોવિરા વિશે',
    safety: 'સુરક્ષા કેન્દ્ર',
    privacy: 'ગોપનીયતા નીતિ',
    terms: 'શરતો',
    accessibility: 'સરળ ઉપયોગ',
    futureNote: 'ડિલિવરી અને લોજિસ્ટિક્સ સેવાઓ ભવિષ્ય માટે આયોજિત છે. હાલમાં અમારું મુખ્ય ધ્યાન લોકોને મદદ કરવા અને સ્થાનિક સમસ્યાઓ ઉકેલવા પર છે.',
    ctaButton: 'હમણાં મદદ મેળવો',
    copyright: '2026 મોવિરા. AnyAstro Techno Solutions દ્વારા સંચાલિત.'
  },
  kn: {
    langName: 'ಕನ್ನಡ',
    location: 'ಪುಣೆ, ಭಾರತ',
    helpCentre: 'ಸಹಾಯ ಕೇಂದ್ರ',
    colProducts: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳು',
    colCommunity: 'ಸಮುದಾಯ',
    colTrust: 'ಭದ್ರತೆ ಮತ್ತು ನಂಬಿಕೆ',
    colFuture: 'ಭವಿಷ್ಯದ ಸೇವೆಗಳು',
    allProducts: 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು',
    findHelp: 'ಸಹಾಯ ಪಡೆಯಿರಿ',
    reportIssue: 'ಸಮಸ್ಯೆ ತಿಳಿಸಿ',
    organizations: 'ಸಂಸ್ಥೆಗಳು',
    volunteers: 'ಸ್ವಯಂಸೇವಕರು',
    resources: 'ಉಚಿತ ಸಂಪನ್ಮೂಲಗಳು',
    about: 'ಮೊವಿರಾ ಬಗ್ಗೆ',
    safety: 'ಭದ್ರತಾ ಕೇಂದ್ರ',
    privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
    terms: 'ನಿಯಮಗಳು',
    accessibility: 'ಸುಲಭ ಬಳಕೆ',
    futureNote: 'ಡೆಲಿವರಿ ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಸೇವೆಗಳನ್ನು ಭವಿಷ್ಯದಲ್ಲಿ ಪ್ರಾರಂಭಿಸಲಾಗುವುದು. ಪ್ರಸ್ತುತ ನಮ್ಮ ಮುಖ್ಯ ಗಮನ ಸಮುದಾಯದ ನೆರವು ಮತ್ತು ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಗಳ ಪರಿಹಾರವಾಗಿದೆ.',
    ctaButton: 'ಈಗಲೇ ಸಹಾಯ ಪಡೆಯಿರಿ',
    copyright: '2026 ಮೊವಿರಾ. AnyAstro Techno Solutions ನಿಂದ ನಿರ್ವಹಿಸಲ್ಪಡುತ್ತದೆ.'
  },
  ml: {
    langName: 'മലയാളം',
    location: 'പൂനെ, ഇന്ത്യ',
    helpCentre: 'സഹായ കേന്ദ്രം',
    colProducts: 'ഞങ്ങളുടെ ഉൽപ്പന്നങ്ങൾ',
    colCommunity: 'സമൂഹം',
    colTrust: 'സുരക്ഷയും വിശ്വാസവും',
    colFuture: 'ഭാവി സേവനങ്ങൾ',
    allProducts: 'എല്ലാ ഉൽപ്പന്നങ്ങളും',
    findHelp: 'സഹായം നേടുക',
    reportIssue: 'പ്രശ്നം അറിയിക്കുക',
    organizations: 'സംഘടനകൾ',
    volunteers: 'വോളണ്ടിയർമാർ',
    resources: 'സൗജന്യ വിഭവങ്ങൾ',
    about: 'മൊവിറയെക്കുറിച്ച്',
    safety: 'സുരക്ഷാ കേന്ദ്രം',
    privacy: 'സ്വകാര്യതാ നയം',
    terms: 'നിബന്ധനകൾ',
    accessibility: 'എളുപ്പത്തിലുള്ള ഉപയോഗം',
    futureNote: 'ഡെലിവറി, ലോജിസ്റ്റിക്സ് സേവനങ്ങൾ ഭാവിയിൽ ലഭ്യമാകും. നിലവിൽ ഞങ്ങളുടെ പ്രധാന ശ്രദ്ധ സാമൂഹിക സഹായവും പ്രാദേശിക പ്രശ്നപരിഹാരവുമാണ്.',
    ctaButton: 'ഇപ്പോൾ സഹായം നേടുക',
    copyright: '2026 മൊവിറ. AnyAstro Techno Solutions നടത്തുന്നത്.'
  },
  pa: {
    langName: 'ਪੰਜਾਬੀ',
    location: 'ਪੁਣੇ, ਭਾਰਤ',
    helpCentre: 'ਮਦਦ ਕੇਂਦਰ',
    colProducts: 'ਸਾਡੇ ਉਤਪਾਦ',
    colCommunity: 'ਭਾਈਚਾਰਾ',
    colTrust: 'ਸੁਰੱਖਿਆ ਅਤੇ ਭਰੋਸਾ',
    colFuture: 'ਭਵਿੱਖ ਦੀਆਂ ਸੇਵਾਵਾਂ',
    allProducts: 'ਸਾਰੇ ਉਤਪਾਦ',
    findHelp: 'ਮਦਦ ਲਓ',
    reportIssue: 'ਸਮੱਸਿਆ ਦੱਸੋ',
    organizations: 'ਸੰਸਥਾਵਾਂ',
    volunteers: 'ਵਲੰਟੀਅਰ',
    resources: 'ਮੁਫ਼ਤ ਸਾਧਨ',
    about: 'ਮੋਵਿਰਾ ਬਾਰੇ',
    safety: 'ਸੁਰੱਖਿਆ ਕੇਂਦਰ',
    privacy: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ',
    terms: 'ਸ਼ਰਤਾਂ',
    accessibility: 'ਆਸਾਨ ਵਰਤੋਂ',
    futureNote: 'ਡਿਲੀਵਰੀ ਅਤੇ ਲੌਜਿਸਟਿਕਸ ਸੇਵਾਵਾਂ ਭਵਿੱਖ ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਣਗੀਆਂ। ਅੱਜ ਸਾਡਾ ਮੁੱਖ ਧਿਆਨ ਲੋਕਾਂ ਦੀ ਮਦਦ ਅਤੇ ਸਥਾਨਕ ਸਮੱਸਿਆਵਾਂ ਨੂੰ ਹੱਲ ਕਰਨਾ ਹੈ।',
    ctaButton: 'ਹੁਣੇ ਮਦਦ ਲਓ',
    copyright: '2026 ਮੋਵਿਰਾ। AnyAstro Techno Solutions ਦੁਆਰਾ ਸੰਚਾਲਿਤ।'
  },
  or: {
    langName: 'ଓଡ଼ିଆ',
    location: 'ପୁଣେ, ଭାରତ',
    helpCentre: 'ସହାୟତା କେନ୍ଦ୍ର',
    colProducts: 'ଆମର ଉତ୍ପାଦ',
    colCommunity: 'ସମ୍ପ୍ରଦାୟ',
    colTrust: 'ସୁରକ୍ଷା ଏବଂ ବିଶ୍ୱାସ',
    colFuture: 'ଭବିଷ୍ୟତ ଯୋଜନା',
    allProducts: 'ସବୁ ଉତ୍ପାଦ',
    findHelp: 'ସାହାଯ୍ୟ ପାଆନ୍ତୁ',
    reportIssue: 'ସମସ୍ୟା ଜଣାନ୍ତୁ',
    organizations: 'ସଂସ୍ଥା',
    volunteers: 'ସ୍ୱେଚ୍ଛାସେବୀ',
    resources: 'ମାଗଣା ସମ୍ବଳ',
    about: 'ମୋଭିରା ବିଷୟରେ',
    safety: 'ସୁରକ୍ଷା କେନ୍ଦ୍ର',
    privacy: 'ଗୋପନୀୟତା ନୀତି',
    terms: 'ନିୟମାବଳୀ',
    accessibility: 'ସହଜ ବ୍ୟବହାର',
    futureNote: 'ଡେଲିଭରି ଏବଂ ଲଜିଷ୍ଟିକ୍ସ ସେବା ଭବିଷ୍ୟତରେ ଆରମ୍ଭ ହେବ। ବର୍ତ୍ତମାନ ଆମର ମୁଖ୍ୟ ଲକ୍ଷ୍ୟ ଲୋକଙ୍କୁ ସାହାଯ୍ୟ କରିବା ଏବଂ ସ୍ଥାନୀୟ ସମସ୍ୟା ସମାଧାନ କରିବା।',
    ctaButton: 'ଏବେ ସାହାଯ୍ୟ ପାଆନ୍ତୁ',
    copyright: '2026 ମୋଭିରା। AnyAstro Techno Solutions ଦ୍ୱାରା ପରିଚାଳିତ।'
  },
  as: {
    langName: 'অসমীয়া',
    location: 'পুনে, ভাৰত',
    helpCentre: 'সহায়তা কেন্দ্ৰ',
    colProducts: 'আমাৰ উৎপাদন',
    colCommunity: 'সম্প্ৰদায়',
    colTrust: 'সুৰক্ষা আৰু বিশ্বাস',
    colFuture: 'ভৱিষ্যতৰ সেৱা',
    allProducts: 'সকলো উৎপাদন',
    findHelp: 'সহায় পাওক',
    reportIssue: 'সমস্যা জনাওক',
    organizations: 'সংস্থা',
    volunteers: 'স্বেচ্ছাসেৱক',
    resources: 'বিনামূলীয়া সামগ্ৰী',
    about: 'মভিৰাৰ বিষয়ে',
    safety: 'সুৰক্ষা কেন্দ্ৰ',
    privacy: 'গোপনীয়তা নীতি',
    terms: 'চৰ্তাৱলী',
    accessibility: 'সহজ ব্যৱহাৰ',
    futureNote: 'ডেলিভাৰী আৰু লজিষ্টিক সেৱা ভৱিষ্যতে আৰম্ভ কৰা হব। বৰ্তমান আমাৰ মূল লক্ষ্য সমাজৰ সহায় আৰু স্থানীয় সমস্যা সমাধান কৰা।',
    ctaButton: 'এতিয়াই সহায় পাওক',
    copyright: '2026 মভিৰা। AnyAstro Techno Solutions দ্বাৰা পৰিচালিত।'
  },
  bho: {
    langName: 'भोजपुरी',
    location: 'पुणे, भारत',
    helpCentre: 'मदद केंद्र',
    colProducts: 'हमार उत्पाद',
    colCommunity: 'समुदाय',
    colTrust: 'सुरक्षा आ भरोसा',
    colFuture: 'आवे वाला सेवा',
    allProducts: 'सभ उत्पाद',
    findHelp: 'मदद पाईं',
    reportIssue: 'समस्या बताईं',
    organizations: 'संस्था',
    volunteers: 'स्वयंसेवक',
    resources: 'मुफ्त सामान',
    about: 'मोविरा के बारे में',
    safety: 'सुरक्षा केंद्र',
    privacy: 'प्राइवेसी नियम',
    terms: 'शर्तें',
    accessibility: 'आसान उपयोग',
    futureNote: 'डिलीवरी आ लॉजिस्टिक्स सेवा आगे आवे वाला समय में शुरू होई। अभी हमार पूरा ध्यान लोग के मदद आ स्थानीय समस्या सुलझावे पर बा।',
    ctaButton: 'अभी मदद पाईं',
    copyright: '2026 मोविरा। AnyAstro Techno Solutions द्वारा बनावल आ चलावल गइल।'
  },
  ur: {
    langName: 'اردو',
    location: 'پونے، بھارت',
    helpCentre: 'ہیلپ سینٹر',
    colProducts: 'ہماری مصنوعات',
    colCommunity: 'کمیونٹی',
    colTrust: 'حفاظت اور اعتماد',
    colFuture: 'آئندہ منصوبے',
    allProducts: 'تمام مصنوعات',
    findHelp: 'مدد حاصل کریں',
    reportIssue: 'مسئلہ بتائیں',
    organizations: 'تنظیمیں',
    volunteers: 'رضاکار',
    resources: 'مفت وسائل',
    about: 'موویرا کے بارے میں',
    safety: 'سیفٹی سینٹر',
    privacy: 'پرائیویسی پالیسی',
    terms: 'استعمال کی شرائط',
    accessibility: 'آسان رسائی',
    futureNote: 'ڈیلیوری اور لاجسٹکس خدمات مستقبل میں شروع کی جائیں گی۔ آج ہماری اصل توجہ عوامی مدد، این جی اوز سے رابطے اور مقامی مسائل کے حل پر ہے۔',
    ctaButton: 'ابھی مدد حاصل کریں',
    copyright: '2026 موویرا۔ AnyAstro Techno Solutions کے زیر انتظام۔'
  },
  ar: {
    langName: 'العربية',
    location: 'بونه، الهند',
    helpCentre: 'مركز المساعدة',
    colProducts: 'منتجاتنا',
    colCommunity: 'المجتمع',
    colTrust: 'الأمان والثقة',
    colFuture: 'الخطط المستقبلية',
    allProducts: 'جميع المنتجات',
    findHelp: 'اطلب المساعدة',
    reportIssue: 'الإبلاغ عن مشكلة',
    organizations: 'المنظمات',
    volunteers: 'المتطوعون',
    resources: 'موارد مجانية',
    about: 'عن موفيرا',
    safety: 'مركز الأمان',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
    accessibility: 'سهولة الوصول',
    futureNote: 'خدمات التوصيل واللوجستيات مخطط لها في إصدار مستقبلي. اليوم تركيزنا الأساسي هو دعم المجتمع وربط المنظمات وحل المشكلات المحلية.',
    ctaButton: 'اطلب المساعدة الآن',
    copyright: '2026 موفيرا. تم تطويره وتشغيله بواسطة AnyAstro Techno Solutions.'
  }
};

export default function Footer() {
  const [langCode, setLangCode] = useState(() => localStorage.getItem('movyra_lang') || 'en');

  useEffect(() => {
    const syncLang = (e) => {
      const nextLang = e?.detail || localStorage.getItem('movyra_lang') || 'en';
      setLangCode(nextLang);
    };
    window.addEventListener('movyra_lang_change', syncLang);
    window.addEventListener('storage', syncLang);
    return () => {
      window.removeEventListener('movyra_lang_change', syncLang);
      window.removeEventListener('storage', syncLang);
    };
  }, []);

  const t = FOOTER_TEXT[langCode] || FOOTER_TEXT.en;

  return (
    <footer className="bg-black text-white pt-24 pb-12 w-full">
      <div className="container mx-auto px-6 md:px-12 w-full max-w-[1400px]">
        
        {/* Top Section: Logo & Quick Support Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
          <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
            <img src="/logo.png" alt="Movyra" className="w-10 h-10 object-contain" onError={(e) => e.target.style.display='none'} />
            <div className="text-[32px] font-black tracking-tighter">MOVYRA</div>
          </a>
          <div className="flex gap-1 font-bold text-[15px]">
             <a href="/support" className="hover:bg-white/10 px-4 py-2 rounded-full transition-colors">{t.helpCentre}</a>
             <a href="/safety" className="hover:bg-white/10 px-4 py-2 rounded-full transition-colors">{t.safety}</a>
          </div>
        </div>

        {/* Middle Section: 4 Column Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 mb-24">
          <div>
            <h4 className="font-bold text-[18px] mb-8 text-white">{t.colProducts}</h4>
            <ul className="space-y-4 font-medium text-[15px] text-gray-300">
              <li><a href="/products/civic" className="hover:text-white transition-colors">Movyra Civic</a></li>
              <li><a href="/products/nagriksetu" className="hover:text-white transition-colors">NagrikSetu</a></li>
              <li><a href="/products/sevasetu" className="hover:text-white transition-colors">SevaSetu</a></li>
              <li><a href="/products/sahay" className="hover:text-white transition-colors">Movyra Sahay</a></li>
              <li><a href="/products" className="hover:text-white transition-colors">{t.allProducts}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[18px] mb-8 text-white">{t.colCommunity}</h4>
            <ul className="space-y-4 font-medium text-[15px] text-gray-300">
              <li><a href="/help" className="hover:text-white transition-colors">{t.findHelp}</a></li>
              <li><a href="/report" className="hover:text-white transition-colors">{t.reportIssue}</a></li>
              <li><a href="/organizations" className="hover:text-white transition-colors">{t.organizations}</a></li>
              <li><a href="/volunteers" className="hover:text-white transition-colors">{t.volunteers}</a></li>
              <li><a href="/resources" className="hover:text-white transition-colors">{t.resources}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[18px] mb-8 text-white">{t.colTrust}</h4>
            <ul className="space-y-4 font-medium text-[15px] text-gray-300">
              <li><a href="/about" className="hover:text-white transition-colors">{t.about}</a></li>
              <li><a href="/support" className="hover:text-white transition-colors">{t.helpCentre}</a></li>
              <li><a href="/safety" className="hover:text-white transition-colors">{t.safety}</a></li>
              <li><a href="/privacy" className="hover:text-white transition-colors">{t.privacy}</a></li>
              <li><a href="/terms" className="hover:text-white transition-colors">{t.terms}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[18px] mb-8 text-white">{t.colFuture}</h4>
            <p className="font-medium text-[14px] text-gray-400 leading-relaxed">
              {t.futureNote}
            </p>
          </div>
        </div>

        {/* Bottom Section: Socials, App Downloads & Locale */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 mb-12">
          
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com/company/getmovyra" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-white hover:text-gray-400 transition-colors"><Linkedin size={20} /></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="text-white hover:text-gray-400 transition-colors"><YoutubeIcon /></a>
              <a href="https://instagram.com/getmovyra" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white hover:text-gray-400 transition-colors"><Instagram size={20} /></a>
              <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="text-white hover:text-gray-400 transition-colors"><XTwitterIcon /></a>
            </div>
            
            <div className="flex items-center gap-6 text-[14px] font-bold text-white">
              <div className="flex items-center gap-2"><Globe size={16} /> {t.langName}</div>
              <div className="flex items-center gap-2"><MapPin size={16} /> {t.location}</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <GooglePlayBadge />
             <AppStoreBadge />
          </div>

        </div>

        {/* Bottom Bar: Find Help Action & Ownership Legal */}
        <div className="flex flex-col gap-8">
           <a
             href="/help"
             className="w-full bg-black border border-white/20 text-white font-bold py-4 rounded-xl hover:bg-white/10 transition-colors active:scale-[0.99] text-center block"
           >
              {t.ctaButton}
           </a>
           
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-[12px] text-gray-400 font-medium">
             <p>&copy; {t.copyright}</p>
             <div className="flex flex-wrap gap-6 mt-6 md:mt-0">
               <a href="/privacy" className="hover:text-white transition-colors">{t.privacy}</a>
               <a href="/accessibility" className="hover:text-white transition-colors">{t.accessibility}</a>
               <a href="/terms" className="hover:text-white transition-colors">{t.terms}</a>
             </div>
           </div>
        </div>

      </div>
    </footer>
  );
}