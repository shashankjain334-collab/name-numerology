import React, { useRef, useState } from 'react';

const EMPTY_MARK = '—';
const LANG_EN = 'en';
const LANG_HI = 'hi';

const nameMap = { A: 1, I: 1, J: 1, Q: 1, Y: 1, B: 2, K: 2, R: 2, C: 3, G: 3, L: 3, S: 3, D: 4, M: 4, T: 4, E: 5, H: 5, N: 5, X: 5, U: 6, V: 6, W: 6, O: 7, Z: 7, F: 8, P: 8 };
const meanings = {
  en: {
    '1': 'Number 1 creates initiative, identity, ambition, and leadership force. In imbalance it can become ego or authority friction.',
    '2': 'Number 2 creates emotionality, sensitivity, adjustment, and mood-flow. In imbalance it can create overthinking or emotional heaviness.',
    '3': 'Number 3 creates knowledge, expression, communication, and growth. In imbalance it can create scattered output or excess talking.',
    '4': 'Number 4 creates discipline, karmic pressure, delay, and structure. In imbalance it can make progress feel blocked or heavy.',
    '5': 'Number 5 creates movement, communication, flexibility, and money circulation. In imbalance it can create inconsistency.',
    '6': 'Number 6 creates attraction, comfort, luxury, branding, and social magnetism. In imbalance it can create indulgence.',
    '7': 'Number 7 creates depth, research, introspection, and spiritual inquiry. In imbalance it can create isolation or overthinking.',
    '8': 'Number 8 creates responsibility, pressure, endurance, and karmic testing. In imbalance it can create delay and burden.',
    '9': 'Number 9 creates force, courage, intensity, and action. In imbalance it can create anger, haste, or conflict.'
  },
  hi: {
    '1': 'नंबर 1 पहल, पहचान, महत्वाकांक्षा और नेतृत्व शक्ति बनाता है। असंतुलन में यह अहंकार या अधिकार से जुड़ा तनाव बना सकता है।',
    '2': 'नंबर 2 भावुकता, संवेदनशीलता, समायोजन और मन के प्रवाह को बनाता है। असंतुलन में यह अधिक सोच या भावनात्मक भारीपन ला सकता है।',
    '3': 'नंबर 3 ज्ञान, अभिव्यक्ति, संचार और विकास बनाता है। असंतुलन में यह बिखरा हुआ परिणाम या अधिक बोलना बना सकता है।',
    '4': 'नंबर 4 अनुशासन, कर्मिक दबाव, देरी और संरचना बनाता है। असंतुलन में प्रगति रुकी हुई या भारी लग सकती है।',
    '5': 'नंबर 5 गति, संचार, लचीलापन और धन के प्रवाह को बनाता है। असंतुलन में यह अस्थिरता बना सकता है।',
    '6': 'नंबर 6 आकर्षण, आराम, विलासिता, ब्रांडिंग और सामाजिक चुंबकत्व बनाता है। असंतुलन में यह भोग-विलास बढ़ा सकता है।',
    '7': 'नंबर 7 गहराई, शोध, आत्मचिंतन और आध्यात्मिक जिज्ञासा बनाता है। असंतुलन में यह अकेलापन या अधिक सोच बना सकता है।',
    '8': 'नंबर 8 जिम्मेदारी, दबाव, सहनशक्ति और कर्मिक परीक्षा बनाता है। असंतुलन में यह देरी और बोझ बना सकता है।',
    '9': 'नंबर 9 शक्ति, साहस, तीव्रता और क्रिया बनाता है। असंतुलन में यह क्रोध, जल्दबाजी या टकराव बना सकता है।'
  }
};
const relations = {
  '1': { friends: ['1', '2', '3', '9'], neutral: ['5'], enemies: ['4', '6', '7', '8'] },
  '2': { friends: ['1', '2', '3', '5'], neutral: ['6', '7'], enemies: ['4', '8', '9'] },
  '3': { friends: ['1', '2', '3', '5', '6', '9'], neutral: ['7'], enemies: ['4', '8'] },
  '4': { friends: ['4', '5', '6', '8'], neutral: ['1', '7'], enemies: ['2', '3', '9'] },
  '5': { friends: ['1', '3', '5', '6'], neutral: ['2', '4', '8'], enemies: ['7', '9'] },
  '6': { friends: ['3', '4', '5', '6', '8', '9'], neutral: ['2'], enemies: ['1', '7'] },
  '7': { friends: ['2', '7', '9'], neutral: ['1', '3', '4'], enemies: ['5', '6', '8'] },
  '8': { friends: ['4', '6', '8'], neutral: ['5', '7'], enemies: ['1', '2', '3', '9'] },
  '9': { friends: ['1', '3', '6', '7', '9'], neutral: ['8'], enemies: ['2', '4', '5'] }
};

const ui = {
  en: {
    brand: 'BHAGYA SETUP',
    phone: 'Phone: +91 9312123963',
    heroTitle: 'Name Numerology Pro',
    heroText: 'A premium naming analysis base for online deployment. It calculates Moolank, Bhagyank, and Name Number, compares their relationships, and gives a strong correction direction for personal names, child names, business names, firms, shops, and portals.',
    badges: ['Instant Analysis', 'Numerology Expert System', 'Client-Ready Reports', 'PDF Export', 'Mobile & Desktop'],
    calculator: 'Numerology Calculator',
    dob: 'Date of Birth',
    dobPlaceholder: 'DD/MM/YYYY',
    dobHelp: 'Type digits and DOB will auto-format as DD/MM/YYYY.',
    dobCheckEmpty: 'DD/MM/YYYY format check will appear here.',
    dobCheckValid: 'DOB format is valid: DD/MM/YYYY.',
    dobCheckInvalid: 'Use DD/MM/YYYY format, for example 26/04/1967.',
    datePicker: 'Date Picker',
    datePickerHelp: 'Pick a date to fill DD/MM/YYYY automatically.',
    currentName: 'Current Name',
    namePlaceholder: 'Enter full name',
    nameHelp: 'Enter a valid name using alphabet letters.',
    usageType: 'Usage Type',
    usecaseHelp: 'Select the use type for this name analysis.',
    personal: 'Personal Name',
    child: 'Child Name',
    business: 'Business Name',
    firm: 'Firm / Shop / Portal',
    generate: 'Generate Analysis',
    download: 'Download TXT',
    print: 'Print / Save PDF',
    clear: 'Clear',
    moolank: 'Moolank',
    bhagyank: 'Bhagyank',
    nameNumber: 'Name Number',
    targetFocus: 'Target Focus',
    soft: 'This is the online-link premium base version. It is made for deployment and testing before the final full correction engine is expanded.',
    assessment: 'Compatibility Assessment',
    detailedInsight: 'Detailed Insight',
    moolankBhagyankEffect: 'Moolank & Bhagyank Effect',
    nameNumberEffect: 'Name Number Effect',
    correctionDirection: 'Correction Direction',
    alphabetChart: 'Alphabet Value Chart',
    alphabetChartText: ['1 = A I J Q Y', '2 = B K R', '3 = C G L S', '4 = D M T', '5 = E H N X', '6 = U V W', '7 = O Z', '8 = F P'],
    initialVerdict: 'Fill the details and click Generate Result.',
    initialCore: 'The main reading will appear here.',
    initialBirth: 'Birth-number interpretation will appear here.',
    initialName: 'Name-number interpretation will appear here.',
    initialRemedy: 'Correction direction and target-total guidance will appear here.',
    invalidDobAlert: 'Please enter DOB as DD/MM/YYYY, for example 26/04/1967.',
    invalidNameAlert: 'Please enter a valid name using alphabet letters.',
    reportTitle: 'SJ NAME NUMEROLOGY PRO REPORT',
    dobReport: 'DOB',
    nameReport: 'Name',
    useCaseReport: 'Use Case',
    summary: 'SUMMARY',
    birthEffect: 'BIRTH EFFECT',
    nameEffect: 'NAME EFFECT',
    relation: { same: 'same', friend: 'friend', enemy: 'enemy', neutral: 'neutral' },
    verdicts: {
      good: {
        line: 'This naming structure is strongly supportive.',
        core: 'Your birth pattern and current name vibration show clear supportive alignment. This usually improves clarity, consistency, and practical output over time.'
      },
      bad: {
        line: 'This naming structure shows strong resistance.',
        core: 'Your current name appears to resist both core birth numbers. This usually creates drag, mixed response, or uneven results even when effort is present.'
      },
      mid: {
        line: 'This naming structure is mixed and needs refinement.',
        core: 'Your current structure is neither fully blocked nor fully aligned. It can work, but not at full strength. Better alignment can improve clarity, smoothness, and consistency.'
      }
    }
  },
  hi: {
    brand: 'भाग्य सेटअप',
    phone: 'फोन: +91 9312123963',
    heroTitle: 'नेम न्यूमेरोलॉजी प्रो',
    heroText: 'ऑनलाइन डिप्लॉयमेंट के लिए एक प्रीमियम नाम विश्लेषण बेस। यह मूलांक, भाग्यांक और नामांक निकालता है, उनके संबंधों की तुलना करता है, और व्यक्तिगत नाम, बच्चे के नाम, बिजनेस नाम, फर्म, दुकान और पोर्टल के लिए मजबूत सुधार दिशा देता है।',
    badges: ['तुरंत विश्लेषण', 'न्यूमेरोलॉजी एक्सपर्ट सिस्टम', 'क्लाइंट-रेडी रिपोर्ट', 'PDF एक्सपोर्ट', 'मोबाइल और डेस्कटॉप'],
    calculator: 'न्यूमेरोलॉजी कैलकुलेटर',
    dob: 'जन्मतिथि',
    dobPlaceholder: 'DD/MM/YYYY',
    dobHelp: 'अंक टाइप करें, DOB अपने आप DD/MM/YYYY में फॉर्मेट हो जाएगा।',
    dobCheckEmpty: 'DD/MM/YYYY फॉर्मेट जांच यहां दिखेगी।',
    dobCheckValid: 'DOB फॉर्मेट सही है: DD/MM/YYYY.',
    dobCheckInvalid: 'DD/MM/YYYY फॉर्मेट इस्तेमाल करें, जैसे 26/04/1967.',
    datePicker: 'डेट पिकर',
    datePickerHelp: 'DD/MM/YYYY अपने आप भरने के लिए तारीख चुनें।',
    currentName: 'वर्तमान नाम',
    namePlaceholder: 'पूरा नाम दर्ज करें',
    nameHelp: 'अक्षरों वाला सही नाम दर्ज करें।',
    usageType: 'उपयोग प्रकार',
    usecaseHelp: 'इस नाम विश्लेषण के लिए उपयोग प्रकार चुनें।',
    personal: 'व्यक्तिगत नाम',
    child: 'बच्चे का नाम',
    business: 'बिजनेस नाम',
    firm: 'फर्म / दुकान / पोर्टल',
    generate: 'विश्लेषण बनाएं',
    download: 'TXT डाउनलोड',
    print: 'प्रिंट / PDF सेव',
    clear: 'क्लियर',
    moolank: 'मूलांक',
    bhagyank: 'भाग्यांक',
    nameNumber: 'नामांक',
    targetFocus: 'लक्ष्य फोकस',
    soft: 'यह ऑनलाइन-लिंक प्रीमियम बेस वर्जन है। इसे अंतिम पूर्ण सुधार इंजन बढ़ाने से पहले डिप्लॉयमेंट और टेस्टिंग के लिए बनाया गया है।',
    assessment: 'अनुकूलता आकलन',
    detailedInsight: 'विस्तृत अंतर्दृष्टि',
    moolankBhagyankEffect: 'मूलांक और भाग्यांक प्रभाव',
    nameNumberEffect: 'नामांक प्रभाव',
    correctionDirection: 'सुधार दिशा',
    alphabetChart: 'अल्फाबेट वैल्यू चार्ट',
    alphabetChartText: ['1 = A I J Q Y', '2 = B K R', '3 = C G L S', '4 = D M T', '5 = E H N X', '6 = U V W', '7 = O Z', '8 = F P'],
    initialVerdict: 'विवरण भरें और विश्लेषण बनाएं पर क्लिक करें।',
    initialCore: 'मुख्य रीडिंग यहां दिखाई देगी।',
    initialBirth: 'जन्म-अंक की व्याख्या यहां दिखाई देगी।',
    initialName: 'नामांक की व्याख्या यहां दिखाई देगी।',
    initialRemedy: 'सुधार दिशा और टार्गेट-टोटल मार्गदर्शन यहां दिखाई देगा।',
    invalidDobAlert: 'कृपया DOB को DD/MM/YYYY में दर्ज करें, जैसे 26/04/1967.',
    invalidNameAlert: 'कृपया अक्षरों वाला सही नाम दर्ज करें।',
    reportTitle: 'एस जे नेम न्यूमेरोलॉजी प्रो रिपोर्ट',
    dobReport: 'DOB',
    nameReport: 'नाम',
    useCaseReport: 'उपयोग प्रकार',
    summary: 'सारांश',
    birthEffect: 'जन्म प्रभाव',
    nameEffect: 'नाम प्रभाव',
    relation: { same: 'समान', friend: 'मित्र', enemy: 'विरोधी', neutral: 'न्यूट्रल' },
    verdicts: {
      good: {
        line: 'यह नाम संरचना बहुत सहायक है।',
        core: 'आपका जन्म पैटर्न और वर्तमान नाम कंपन स्पष्ट सहायक तालमेल दिखाते हैं। यह आमतौर पर समय के साथ स्पष्टता, स्थिरता और व्यावहारिक परिणाम को बेहतर करता है।'
      },
      bad: {
        line: 'यह नाम संरचना मजबूत प्रतिरोध दिखाती है।',
        core: 'आपका वर्तमान नाम दोनों मुख्य जन्म अंकों का विरोध करता हुआ दिखता है। इससे प्रयास होने पर भी खिंचाव, मिश्रित प्रतिक्रिया या असमान परिणाम बन सकते हैं।'
      },
      mid: {
        line: 'यह नाम संरचना मिश्रित है और इसमें सुधार की जरूरत है।',
        core: 'आपकी वर्तमान संरचना न पूरी तरह रुकी हुई है और न पूरी तरह संरेखित। यह काम कर सकती है, लेकिन पूरी शक्ति से नहीं। बेहतर संरेखण स्पष्टता, सहजता और स्थिरता बढ़ा सकता है।'
      }
    }
  }
};

function onlyDigits(v) {
  return (v || '').replace(/\D/g, '');
}

function digitalRoot(d) {
  if (!d) return '';
  let s = d.split('').reduce((a, b) => a + Number(b), 0);
  while (s > 9) {
    s = String(s).split('').reduce((a, b) => a + Number(b), 0);
  }
  return String(s);
}

function parseDOB(raw) {
  const d = onlyDigits(raw);
  if (d.length !== 8) return null;
  const dd = d.slice(0, 2), mm = d.slice(2, 4), yy = d.slice(4, 8);
  const day = Number(dd), month = Number(mm), year = Number(yy);
  if (!day || !month || !year || day > 31 || month > 12) return null;
  return { dd, mm, yy, digits: d };
}

function normalizeName(v) {
  return (v || '').toUpperCase().replace(/[^A-Z]/g, '');
}

function calcNameNumber(v) {
  const n = normalizeName(v);
  if (!n) return '';
  let total = 0;
  for (const ch of n) {
    total += nameMap[ch] || 0;
  }
  return digitalRoot(String(total));
}

function relation(a, b) {
  if (!a || !b) return 'neutral';
  if (a === b) return 'same';
  if (relations[a].friends.includes(b)) return 'friend';
  if (relations[a].enemies.includes(b)) return 'enemy';
  return 'neutral';
}

function targetSuggestion(m, b, usecase) {
  let focus = '5';
  if (usecase === 'child') focus = '3';
  if (usecase === 'personal') focus = m;
  if (usecase === 'business' || usecase === 'firm') focus = '5';
  const t = [m, b, '5', '6', '9'];
  return { focus, targets: [...new Set(t)].join(', ') };
}

function verdict(m, b, n) {
  const nm = relation(n, m), nb = relation(n, b);
  if ((nm === 'friend' || nm === 'same') && (nb === 'friend' || nb === 'same')) return { cls: 'good', key: 'good' };
  if (nm === 'enemy' && nb === 'enemy') return { cls: 'bad', key: 'bad' };
  return { cls: 'mid', key: 'mid' };
}

function formatDateForInput(value) {
  if (!value) return '';
  const [year, month, day] = value.split('-');
  if (!year || !month || !day) return '';
  return `${day}/${month}/${year}`;
}

function dateInputValue(raw) {
  const parsed = parseDOB(raw);
  if (!parsed) return '';
  return `${parsed.yy}-${parsed.mm}-${parsed.dd}`;
}

function formatDOBTyping(value) {
  const digits = onlyDigits(value).slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function dobFormatState(raw) {
  if (!raw) return 'empty';
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(raw) && parseDOB(raw)) return 'valid';
  return 'invalid';
}

const initialReport = {
  hasResult: false,
  moolank: EMPTY_MARK,
  bhagyank: EMPTY_MARK,
  nameNumber: EMPTY_MARK,
  targetFocus: EMPTY_MARK,
  verdictClass: 'mid',
  verdictKey: 'mid',
  m: '',
  b: '',
  n: '',
  mb: '',
  nm: '',
  nb: '',
  targets: ''
};

function buildReportText(report, lang) {
  const text = ui[lang];
  if (!report.hasResult) {
    return {
      verdict: text.initialVerdict,
      core: text.initialCore,
      birth: text.initialBirth,
      name: text.initialName,
      remedy: text.initialRemedy
    };
  }

  const relationText = text.relation;
  const verdictText = text.verdicts[report.verdictKey];
  if (lang === LANG_HI) {
    return {
      verdict: verdictText.line,
      core: `${verdictText.core} मूलांक और भाग्यांक ${relationText[report.mb]} हैं। वर्तमान नामांक ${report.n} है, जो मूलांक ${report.m} के लिए ${relationText[report.nm]} और भाग्यांक ${report.b} के लिए ${relationText[report.nb]} है।`,
      birth: `मूलांक ${report.m}: ${meanings.hi[report.m]} भाग्यांक ${report.b}: ${meanings.hi[report.b]} जब ये दोनों अंक ${relationText[report.mb]} होते हैं, तो वे व्यक्ति के मूल स्वभाव, अवसर पैटर्न और प्रतिरोध पैटर्न को एक खास तरीके से आकार देते हैं।`,
      name: `नामांक ${report.n}: ${meanings.hi[report.n]} वर्तमान संरचना में यह नाम मूलांक ${report.m} के लिए ${relationText[report.nm]} और भाग्यांक ${report.b} के लिए ${relationText[report.nb]} के रूप में काम करता है। यही तय करता है कि नाम जन्म पैटर्न को बढ़ा रहा है, न्यूट्रल कर रहा है या उसका विरोध कर रहा है।`,
      remedy: `सुझाई गई सुधार दिशा: नाम को ${report.targets} के आसपास के लक्ष्य टोटल की ओर ले जाएं। इस उपयोग के लिए वर्तमान सबसे मजबूत फोकस ${report.targetFocus} है। इस बेस वर्जन में व्यावहारिक सुधार विधि है कि अक्षर जोड़कर या हटाकर स्पेलिंग को तब तक समायोजित किया जाए जब तक नाम अधिक सहायक टोटल में न आ जाए।`
    };
  }

  return {
    verdict: verdictText.line,
    core: `${verdictText.core} Moolank and Bhagyank are ${relationText[report.mb]}. The current Name Number is ${report.n}, which is ${relationText[report.nm]} to Moolank ${report.m} and ${relationText[report.nb]} to Bhagyank ${report.b}.`,
    birth: `Moolank ${report.m}: ${meanings.en[report.m]} Bhagyank ${report.b}: ${meanings.en[report.b]} When these two numbers are ${relationText[report.mb]}, they shape the person's base nature, opportunity pattern, and resistance pattern in a specific way.`,
    name: `Name Number ${report.n}: ${meanings.en[report.n]} In the current structure, this name works as ${relationText[report.nm]} to Moolank ${report.m} and ${relationText[report.nb]} to Bhagyank ${report.b}. This determines whether the name is amplifying the birth pattern, neutralising it, or resisting it.`,
    remedy: `Suggested correction direction: move the name toward target totals around ${report.targets}. Current strongest focus for this use-case is ${report.targetFocus}. In this base version, the practical correction method is to adjust spelling by adding or removing letters until the name shifts into a more supportive total.`
  };
}

export default function App() {
  const datePickerRef = useRef(null);
  const [lang, setLang] = useState(LANG_EN);
  const [dob, setDob] = useState('');
  const [name, setName] = useState('');
  const [usecase, setUsecase] = useState('personal');
  const [report, setReport] = useState(initialReport);

  const text = ui[lang];
  const reportText = buildReportText(report, lang);
  const dobState = dobFormatState(dob.trim());
  const dobCheckText = dobState === 'valid' ? text.dobCheckValid : dobState === 'invalid' ? text.dobCheckInvalid : text.dobCheckEmpty;

  function generateReport() {
    const parsedDob = parseDOB(dob.trim());
    const trimmedName = name.trim();
    if (!parsedDob) {
      alert(text.invalidDobAlert);
      return;
    }
    if (!normalizeName(trimmedName)) {
      alert(text.invalidNameAlert);
      return;
    }
    const m = digitalRoot(parsedDob.dd), b = digitalRoot(parsedDob.digits), n = calcNameNumber(trimmedName);
    const v = verdict(m, b, n), t = targetSuggestion(m, b, usecase), mb = relation(m, b), nm = relation(n, m), nb = relation(n, b);
    setReport({
      hasResult: true,
      moolank: m,
      bhagyank: b,
      nameNumber: n,
      targetFocus: t.focus,
      verdictClass: v.cls,
      verdictKey: v.key,
      m,
      b,
      n,
      mb,
      nm,
      nb,
      targets: t.targets
    });
  }

  function clearAll() {
    setDob('');
    setName('');
    setUsecase('personal');
    setReport(initialReport);
  }

  function downloadTXT() {
    const lines = [];
    lines.push(text.reportTitle, '');
    lines.push(text.dobReport + ': ' + (dob || ''));
    lines.push(text.nameReport + ': ' + (name || ''));
    lines.push(text.useCaseReport + ': ' + (text[usecase] || usecase));
    lines.push(text.moolank + ': ' + report.moolank);
    lines.push(text.bhagyank + ': ' + report.bhagyank);
    lines.push(text.nameNumber + ': ' + report.nameNumber);
    lines.push(text.targetFocus + ': ' + report.targetFocus, '');
    lines.push(text.summary);
    lines.push(reportText.verdict);
    lines.push(reportText.core, '');
    lines.push(text.birthEffect);
    lines.push(reportText.birth, '');
    lines.push(text.nameEffect);
    lines.push(reportText.name, '');
    lines.push(text.correctionDirection);
    lines.push(reportText.remedy);
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sj_name_numerology_report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="app" lang={lang === LANG_HI ? 'hi' : 'en'}>
      <header className="topbar">
        <div>
          <div className="brand">{text.brand}</div>
          <div className="contact-line">{text.phone}</div>
        </div>
        <button
          className={`language-toggle ${lang === LANG_HI ? 'is-hi' : ''}`}
          type="button"
          onClick={() => setLang(lang === LANG_EN ? LANG_HI : LANG_EN)}
        >
          <span>EN</span>
          <span className="toggle-track"><span /></span>
          <span>HI</span>
        </button>
      </header>

      <section className="hero">
        <h1>{text.heroTitle}</h1>
        <div className="sub">{text.heroText}</div>
      </section>

      <div className="grid">
        <div className="card">
          <h2>{text.calculator}</h2>
          <label htmlFor="dob">{text.dob}</label>
          <div className="dob-control">
            <input
              id="dob"
              inputMode="numeric"
              maxLength="10"
              placeholder={text.dobPlaceholder}
              value={dob}
              onChange={(event) => setDob(formatDOBTyping(event.target.value))}
            />
            <button
              className="calendar-button"
              type="button"
              aria-label={text.datePicker}
              onClick={() => {
                if (datePickerRef.current?.showPicker) {
                  datePickerRef.current.showPicker();
                } else {
                  datePickerRef.current?.click();
                }
              }}
            >
              <span aria-hidden="true">▦</span>
            </button>
            <input
              ref={datePickerRef}
              className="hidden-date-picker"
              type="date"
              value={dateInputValue(dob)}
              onChange={(event) => setDob(formatDateForInput(event.target.value))}
              tabIndex="-1"
              aria-hidden="true"
            />
          </div>
          <div className={`format-check ${dobState}`}>{dobCheckText}</div>
          <div className="helper-text">{text.dobHelp}</div>

          <label htmlFor="name">{text.currentName}</label>
          <input id="name" placeholder={text.namePlaceholder} value={name} onChange={(event) => setName(event.target.value)} />
          <div className="helper-text">{text.nameHelp}</div>

          <label htmlFor="usecase">{text.usageType}</label>
          <select id="usecase" value={usecase} onChange={(event) => setUsecase(event.target.value)}>
            <option value="personal">{text.personal}</option>
            <option value="child">{text.child}</option>
            <option value="business">{text.business}</option>
            <option value="firm">{text.firm}</option>
          </select>
          <div className="helper-text">{text.usecaseHelp}</div>

          <div className="btns">
            <button className="primary" type="button" onClick={generateReport}>{text.generate}</button>
            <button className="secondary" type="button" onClick={downloadTXT}>{text.download}</button>
            <button className="secondary" type="button" onClick={() => window.print()}>{text.print}</button>
            <button className="secondary" type="button" onClick={clearAll}>{text.clear}</button>
          </div>
          <div className="metrics">
            <div className="metric"><span className="k">{text.moolank}</span><span className="v">{report.moolank}</span></div>
            <div className="metric"><span className="k">{text.bhagyank}</span><span className="v">{report.bhagyank}</span></div>
            <div className="metric"><span className="k">{text.nameNumber}</span><span className="v">{report.nameNumber}</span></div>
            <div className="metric"><span className="k">{text.targetFocus}</span><span className="v">{report.targetFocus}</span></div>
          </div>
          <div className="soft">{text.soft}</div>
        </div>

        <div className="result-grid">
          <div className="card">
            <h2>{text.assessment}</h2>
            <div className={`verdict ${report.verdictClass}`}>{reportText.verdict}</div>
            <div className="section-label">{text.detailedInsight}</div>
            <div className="box">{reportText.core}</div>
          </div>
          <div className="card">
            <h2>{text.moolankBhagyankEffect}</h2>
            <div className="box">{reportText.birth}</div>
          </div>
          <div className="card">
            <h2>{text.nameNumberEffect}</h2>
            <div className="box">{reportText.name}</div>
          </div>
          <div className="card">
            <h2>{text.correctionDirection}</h2>
            <div className="box">{reportText.remedy}</div>
          </div>
          <div className="card">
            <h2>{text.alphabetChart}</h2>
            <div className="box">{text.alphabetChartText.map((line) => <React.Fragment key={line}>{line}<br /></React.Fragment>)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
