export type LanguagePage = {
  code: string;
  hreflang: string;
  dir: "ltr" | "rtl";
  name: string;
  nativeName: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  bullets: string[];
  ctaApply: string;
  ctaWhatsapp: string;
  faqs: { q: string; a: string }[];
};

export const languagePages: LanguagePage[] = [
  {
    code: "pl",
    hreflang: "pl",
    dir: "ltr",
    name: "Polish",
    nativeName: "Polski",
    title: "Jak złożyć podanie na studia w Wielkiej Brytanii",
    h1: "Jak złożyć podanie na studia w UK",
    description:
      "Bezpłatna pomoc UNIADS przy aplikacji na studia w Wielkiej Brytanii, także bez A-Levels, oraz przy Student Finance.",
    intro:
      "UNIADS pomaga studentom w Wielkiej Brytanii wybrać kierunek, złożyć aplikację, przygotować się do rozmowy i ubiegać się o student finance. Doradztwo jest bezpłatne.",
    bullets: [
      "Osoby 21+ często mogą zacząć studia bez formalnych kwalifikacji",
      "Osoby 18–21 zwykle potrzebują kwalifikacji Level 3",
      "Zajęcia często tylko 2 dni w tygodniu",
      "Pomoc przy tuition fee loan i maintenance loan",
    ],
    ctaApply: "Aplikuj za darmo",
    ctaWhatsapp: "Napisz na WhatsApp",
    faqs: [
      {
        q: "Czy mogę iść na studia bez A-Levels?",
        a: "Tak, w wielu przypadkach. Jeśli masz 21 lat lub więcej, część uczelni partnerskich UNIADS bierze pod uwagę doświadczenie zawodowe i rozmowę kwalifikacyjną.",
      },
      {
        q: "Czy pomoc UNIADS jest płatna?",
        a: "Nie. Doradztwo, pomoc w aplikacji i wsparcie przy student finance są bezpłatne dla studenta.",
      },
    ],
  },
  {
    code: "ro",
    hreflang: "ro",
    dir: "ltr",
    name: "Romanian",
    nativeName: "Română",
    title: "Cum să aplici la universitate în Marea Britanie",
    h1: "Cum să aplici la universitate în UK",
    description:
      "Ajutor gratuit UNIADS pentru aplicarea la universitate în UK, inclusiv fără A-Levels, și pentru Student Finance.",
    intro:
      "UNIADS ajută studenții din Marea Britanie să aleagă un curs, să aplice, să se pregătească pentru interviu și să ceară student finance. Consilierea este gratuită.",
    bullets: [
      "Persoanele de 21+ pot începe adesea fără calificări formale",
      "Persoanele de 18–21 au de obicei nevoie de Level 3",
      "Cursurile sunt adesea doar 2 zile pe săptămână",
      "Ajutor pentru tuition fee loan și maintenance loan",
    ],
    ctaApply: "Aplică gratuit",
    ctaWhatsapp: "Scrie pe WhatsApp",
    faqs: [
      {
        q: "Pot merge la universitate fără A-Levels?",
        a: "Da, în multe cazuri. Dacă ai 21 de ani sau mai mult, unele colegii partenere UNIADS iau în calcul experiența de muncă și un interviu.",
      },
      {
        q: "UNIADS taxează studenții?",
        a: "Nu. Consilierea, sprijinul pentru aplicație și ajutorul pentru student finance sunt gratuite pentru student.",
      },
    ],
  },
  {
    code: "ur",
    hreflang: "ur",
    dir: "rtl",
    name: "Urdu",
    nativeName: "اردو",
    title: "برطانیہ میں یونیورسٹی میں اپلائی کیسے کریں",
    h1: "یوکے یونیورسٹی میں اپلائی کیسے کریں",
    description:
      "UNIADS برطانیہ میں یونیورسٹی اپلیکیشن اور اسٹوڈنٹ فنانس میں مفت مدد دیتا ہے، بشمول بغیر A-Levels کے۔",
    intro:
      "UNIADS یوکے طلبہ کو کورس منتخب کرنے، اپلائی کرنے، انٹرویو کی تیاری اور اسٹوڈنٹ فنانس میں مدد دیتا ہے۔ مشورہ طالب علم کے لیے مفت ہے۔",
    bullets: [
      "21 سال یا اس سے زیادہ عمر کے افراد اکثر بغیر رسمی قابلیت کے شروع کر سکتے ہیں",
      "18 سے 21 سال کے لیے عموماً Level 3 درکار ہوتی ہے",
      "کلاسز اکثر ہفتے میں صرف 2 دن ہوتی ہیں",
      "ٹیوشن فیس لون اور مینٹیننس لون میں مدد",
    ],
    ctaApply: "مفت اپلائی کریں",
    ctaWhatsapp: "واٹس ایپ پر پیغام بھیجیں",
    faqs: [
      {
        q: "کیا میں A-Levels کے بغیر یونیورسٹی جا سکتا ہوں؟",
        a: "ہاں، بہت سے معاملات میں۔ اگر آپ 21 سال یا اس سے زیادہ کے ہیں تو کئی پارٹنر ادارے کام کا تجربہ اور انٹرویو دیکھتے ہیں۔",
      },
      {
        q: "کیا UNIADS طلبہ سے فیس لیتا ہے؟",
        a: "نہیں۔ مشاورت، اپلیکیشن سپورٹ اور اسٹوڈنٹ فنانس رہنمائی طالب علم کے لیے مفت ہے۔",
      },
    ],
  },
  {
    code: "bn",
    hreflang: "bn",
    dir: "ltr",
    name: "Bengali",
    nativeName: "বাংলা",
    title: "যুক্তরাজ্যে বিশ্ববিদ্যালয়ে আবেদন কীভাবে করবেন",
    h1: "ইউকে বিশ্ববিদ্যালয়ে আবেদন কীভাবে করবেন",
    description:
      "UNIADS যুক্তরাজ্যে বিশ্ববিদ্যালয় আবেদন ও স্টুডেন্ট ফাইন্যান্সে বিনামূল্যে সাহায্য করে, A-Level ছাড়াও।",
    intro:
      "UNIADS যুক্তরাজ্যের শিক্ষার্থীদের কোর্স বেছে নিতে, আবেদন করতে, ইন্টারভিউয়ের প্রস্তুতি নিতে এবং স্টুডেন্ট ফাইন্যান্সের জন্য সাহায্য করে। পরামর্শ বিনামূল্যে।",
    bullets: [
      "২১+ বছর বয়সীরা প্রায়ই আনুষ্ঠানিক যোগ্যতা ছাড়াই শুরু করতে পারেন",
      "১৮–২১ বছরের জন্য সাধারণত Level 3 লাগে",
      "ক্লাস প্রায়ই সপ্তাহে মাত্র ২ দিন",
      "টিউশন ফি লোন ও মেইনটেন্যান্স লোনে সহায়তা",
    ],
    ctaApply: "বিনামূল্যে আবেদন করুন",
    ctaWhatsapp: "WhatsApp-এ মেসেজ করুন",
    faqs: [
      {
        q: "A-Level ছাড়া কি বিশ্ববিদ্যালয়ে যাওয়া যায়?",
        a: "হ্যাঁ, অনেক ক্ষেত্রে। আপনার বয়স ২১ বা তার বেশি হলে কিছু পার্টনার প্রতিষ্ঠান কাজের অভিজ্ঞতা ও ইন্টারভিউ বিবেচনা করে।",
      },
      {
        q: "UNIADS কি শিক্ষার্থীদের কাছ থেকে ফি নেয়?",
        a: "না। পরামর্শ, আবেদন সহায়তা ও স্টুডেন্ট ফাইন্যান্স গাইডেন্স শিক্ষার্থীর জন্য বিনামূল্যে।",
      },
    ],
  },
  {
    code: "ar",
    hreflang: "ar",
    dir: "rtl",
    name: "Arabic",
    nativeName: "العربية",
    title: "كيف تتقدم للجامعة في المملكة المتحدة",
    h1: "كيف تتقدم للجامعة في بريطانيا",
    description:
      "مساعدة مجانية من UNIADS للتقديم إلى الجامعة في المملكة المتحدة، بما في ذلك بدون A-Levels، ولدعم التمويل الطلابي.",
    intro:
      "تساعد UNIADS الطلاب في المملكة المتحدة على اختيار الدورة والتقديم والاستعداد للمقابلة وطلب التمويل الطلابي. الاستشارة مجانية للطالب.",
    bullets: [
      "من هم في عمر 21 فأكثر يمكنهم غالباً البدء دون مؤهلات رسمية",
      "من هم بين 18 و21 يحتاجون عادة إلى Level 3",
      "الدراسة غالباً يومان فقط في الأسبوع",
      "مساعدة في قرض الرسوم وقرض المعيشة",
    ],
    ctaApply: "قدّم مجاناً",
    ctaWhatsapp: "راسلنا على واتساب",
    faqs: [
      {
        q: "هل يمكنني دخول الجامعة بدون A-Levels؟",
        a: "نعم في كثير من الحالات. إذا كان عمرك 21 أو أكثر، تنظر بعض المؤسسات الشريكة إلى خبرة العمل والمقابلة.",
      },
      {
        q: "هل تتقاضى UNIADS رسوماً من الطلاب؟",
        a: "لا. الاستشارة ودعم التقديم وإرشاد التمويل الطلابي مجانية للطالب.",
      },
    ],
  },
  {
    code: "pt",
    hreflang: "pt",
    dir: "ltr",
    name: "Portuguese",
    nativeName: "Português",
    title: "Como candidatar-se à universidade no Reino Unido",
    h1: "Como candidatar-se à universidade no Reino Unido",
    description:
      "Apoio gratuito da UNIADS para candidaturas universitárias no Reino Unido, incluindo sem A-Levels, e para Student Finance.",
    intro:
      "A UNIADS ajuda estudantes no Reino Unido a escolher um curso, candidatar-se, preparar a entrevista e pedir student finance. O aconselhamento é gratuito.",
    bullets: [
      "Pessoas com 21+ anos muitas vezes podem começar sem qualificações formais",
      "Entre os 18 e 21 anos normalmente é preciso Level 3",
      "As aulas são muitas vezes só 2 dias por semana",
      "Apoio com tuition fee loan e maintenance loan",
    ],
    ctaApply: "Candidatar-se grátis",
    ctaWhatsapp: "Enviar WhatsApp",
    faqs: [
      {
        q: "Posso ir para a universidade sem A-Levels?",
        a: "Sim, em muitos casos. Se tiver 21 anos ou mais, alguns parceiros da UNIADS consideram experiência de trabalho e uma entrevista.",
      },
      {
        q: "A UNIADS cobra os estudantes?",
        a: "Não. O aconselhamento, o apoio à candidatura e a orientação de student finance são gratuitos para o estudante.",
      },
    ],
  },
  {
    code: "es",
    hreflang: "es",
    dir: "ltr",
    name: "Spanish",
    nativeName: "Español",
    title: "Cómo solicitar plaza en la universidad en el Reino Unido",
    h1: "Cómo solicitar plaza en la universidad en el Reino Unido",
    description:
      "Ayuda gratuita de UNIADS para solicitudes universitarias en el Reino Unido, incluso sin A-Levels, y para Student Finance.",
    intro:
      "UNIADS ayuda a estudiantes en el Reino Unido a elegir un curso, presentar la solicitud, preparar la entrevista y pedir student finance. El asesoramiento es gratuito.",
    bullets: [
      "Las personas de 21 años o más a menudo pueden empezar sin cualificaciones formales",
      "Entre 18 y 21 años normalmente se necesita Level 3",
      "Las clases suelen ser solo 2 días a la semana",
      "Ayuda con el préstamo de matrícula y el de mantenimiento",
    ],
    ctaApply: "Solicitar gratis",
    ctaWhatsapp: "Escribir por WhatsApp",
    faqs: [
      {
        q: "¿Puedo ir a la universidad sin A-Levels?",
        a: "Sí, en muchos casos. Si tienes 21 años o más, algunos centros asociados de UNIADS valoran la experiencia laboral y una entrevista.",
      },
      {
        q: "¿UNIADS cobra a los estudiantes?",
        a: "No. El asesoramiento, el apoyo con la solicitud y la orientación de student finance son gratuitos para el estudiante.",
      },
    ],
  },
  {
    code: "so",
    hreflang: "so",
    dir: "ltr",
    name: "Somali",
    nativeName: "Soomaali",
    title: "Sida loo codsado jaamacadda UK",
    h1: "Sida loo codsado jaamacadda UK",
    description:
      "UNIADS waxay si bilaash ah uga caawisaa ardayda UK codsiga jaamacadda iyo student finance, xitaa haddii aadan haysan A-Levels.",
    intro:
      "UNIADS waxay ardayda UK ka caawisaa doorashada koorsada, codsiga, diyaarinta wareysiga iyo student finance. Talada ardayga waa bilaash.",
    bullets: [
      "Dadka 21+ inta badan way bilaabi karaan iyagoon haysan shahaado rasmi ah",
      "18–21 sida caadiga ah waxay u baahan yihiin Level 3",
      "Fasalladu inta badan waa 2 maalmood toddobaadkii",
      "Caawimaad deynta tuition iyo maintenance",
    ],
    ctaApply: "Codso bilaash",
    ctaWhatsapp: "WhatsApp noogu soo dir",
    faqs: [
      {
        q: "Ma geli karaa jaamacad anigoon haysan A-Levels?",
        a: "Haa, xaalado badan. Haddii aad tahay 21 ama ka weyn, qaar ka mid ah machadyada UNIADS waxay eegaan khibradda shaqada iyo wareysi.",
      },
      {
        q: "UNIADS ma lacag ayay ka qaaddaa ardayda?",
        a: "Maya. Talada, taageerada codsiga iyo hagidda student finance ardayga waa bilaash.",
      },
    ],
  },
  {
    code: "hi",
    hreflang: "hi",
    dir: "ltr",
    name: "Hindi",
    nativeName: "हिन्दी",
    title: "यूके में विश्वविद्यालय के लिए आवेदन कैसे करें",
    h1: "यूके यूनिवर्सिटी में आवेदन कैसे करें",
    description:
      "UNIADS यूके में विश्वविद्यालय आवेदन और स्टूडेंट फाइनेंस में मुफ्त मदद करता है, बिना A-Levels के भी।",
    intro:
      "UNIADS यूके के छात्रों को कोर्स चुनने, आवेदन करने, इंटरव्यू की तैयारी और स्टूडेंट फाइनेंस में मदद करता है। सलाह छात्र के लिए मुफ्त है।",
    bullets: [
      "21+ उम्र के लोग अक्सर औपचारिक योग्यता के बिना शुरू कर सकते हैं",
      "18–21 के लिए आमतौर पर Level 3 चाहिए",
      "कक्षाएँ अक्सर सप्ताह में केवल 2 दिन होती हैं",
      "ट्यूशन फीस लोन और मेंटेनेंस लोन में मदद",
    ],
    ctaApply: "मुफ्त आवेदन करें",
    ctaWhatsapp: "WhatsApp पर लिखें",
    faqs: [
      {
        q: "क्या मैं A-Levels के बिना विश्वविद्यालय जा सकता हूँ?",
        a: "हाँ, कई मामलों में। यदि आपकी उम्र 21 या अधिक है, तो कुछ पार्टनर संस्थान कार्य अनुभव और इंटरव्यू देखते हैं।",
      },
      {
        q: "क्या UNIADS छात्रों से शुल्क लेता है?",
        a: "नहीं। परामर्श, आवेदन सहायता और स्टूडेंट फाइनेंस मार्गदर्शन छात्र के लिए मुफ्त है।",
      },
    ],
  },
  {
    code: "fr",
    hreflang: "fr",
    dir: "ltr",
    name: "French",
    nativeName: "Français",
    title: "Comment candidater à l’université au Royaume-Uni",
    h1: "Comment candidater à l’université au Royaume-Uni",
    description:
      "Aide gratuite UNIADS pour candidater à l’université au Royaume-Uni, y compris sans A-Levels, et pour le Student Finance.",
    intro:
      "UNIADS aide les étudiants au Royaume-Uni à choisir un cours, candidater, préparer l’entretien et demander le student finance. Le conseil est gratuit.",
    bullets: [
      "Les 21 ans et plus peuvent souvent commencer sans qualifications formelles",
      "Entre 18 et 21 ans, un Level 3 est généralement requis",
      "Les cours ont souvent lieu seulement 2 jours par semaine",
      "Aide pour le prêt de frais de scolarité et le prêt d’entretien",
    ],
    ctaApply: "Candidater gratuitement",
    ctaWhatsapp: "Écrire sur WhatsApp",
    faqs: [
      {
        q: "Puis-je aller à l’université sans A-Levels ?",
        a: "Oui, dans de nombreux cas. Si vous avez 21 ans ou plus, certains partenaires UNIADS tiennent compte de l’expérience professionnelle et d’un entretien.",
      },
      {
        q: "UNIADS facture-t-il les étudiants ?",
        a: "Non. Le conseil, l’aide à la candidature et l’accompagnement student finance sont gratuits pour l’étudiant.",
      },
    ],
  },
  {
    code: "tr",
    hreflang: "tr",
    dir: "ltr",
    name: "Turkish",
    nativeName: "Türkçe",
    title: "Birleşik Krallık’ta üniversiteye nasıl başvurulur",
    h1: "UK üniversitesine nasıl başvurulur",
    description:
      "UNIADS, A-Levels olmadan da dahil olmak üzere UK üniversite başvurusu ve Student Finance için ücretsiz destek verir.",
    intro:
      "UNIADS, İngiltere’deki öğrencilere kurs seçimi, başvuru, mülakat hazırlığı ve student finance konusunda yardımcı olur. Danışmanlık öğrenci için ücretsizdir.",
    bullets: [
      "21 yaş ve üzeri kişiler çoğu zaman resmi yeterlilik olmadan başlayabilir",
      "18–21 yaş için genellikle Level 3 gerekir",
      "Dersler çoğu zaman haftada yalnızca 2 gündür",
      "Öğrenim ücreti ve bakım kredisi başvurusunda destek",
    ],
    ctaApply: "Ücretsiz başvur",
    ctaWhatsapp: "WhatsApp’tan yaz",
    faqs: [
      {
        q: "A-Levels olmadan üniversiteye gidebilir miyim?",
        a: "Evet, birçok durumda. 21 yaş veya üzerindeyseniz bazı UNIADS partner kurumları iş deneyimi ve mülakatı değerlendirir.",
      },
      {
        q: "UNIADS öğrencilerden ücret alır mı?",
        a: "Hayır. Danışmanlık, başvuru desteği ve student finance rehberliği öğrenci için ücretsizdir.",
      },
    ],
  },
  {
    code: "sq",
    hreflang: "sq",
    dir: "ltr",
    name: "Albanian",
    nativeName: "Shqip",
    title: "Si të aplikoni në universitet në Mbretërinë e Bashkuar",
    h1: "Si të aplikoni në universitet në UK",
    description:
      "Ndihmë falas nga UNIADS për aplikimin në universitet në UK, përfshirë pa A-Levels, dhe për Student Finance.",
    intro:
      "UNIADS i ndihmon studentët në Mbretërinë e Bashkuar të zgjedhin kursin, të aplikojnë, të përgatiten për intervistë dhe të kërkojnë student finance. Këshillimi është falas.",
    bullets: [
      "Personat 21+ shpesh mund të fillojnë pa kualifikime formale",
      "Moshat 18–21 zakonisht kanë nevojë për Level 3",
      "Mësimi shpesh është vetëm 2 ditë në javë",
      "Ndihmë për kredinë e tarifës dhe kredinë e jetesës",
    ],
    ctaApply: "Apliko falas",
    ctaWhatsapp: "Shkruaj në WhatsApp",
    faqs: [
      {
        q: "A mund të shkoj në universitet pa A-Levels?",
        a: "Po, në shumë raste. Nëse jeni 21 vjeç ose më shumë, disa partnerë të UNIADS marrin parasysh përvojën e punës dhe një intervistë.",
      },
      {
        q: "A u merr UNIADS tarifë studentëve?",
        a: "Jo. Këshillimi, ndihma për aplikimin dhe udhëzimi për student finance janë falas për studentin.",
      },
    ],
  },
  {
    code: "ps",
    hreflang: "ps",
    dir: "rtl",
    name: "Pashto",
    nativeName: "پښتو",
    title: "په انګلستان کې پوهنتون ته څنګه غوښتنه وکړو",
    h1: "په UK کې پوهنتون ته څنګه غوښتنه وکړو",
    description:
      "UNIADS په UK کې د پوهنتون غوښتنې او student finance لپاره وړیا مرسته کوي، حتی که A-Levels ونلرئ.",
    intro:
      "UNIADS په انګلستان کې زده‌کوونکو سره د کورس په انتخاب، غوښتنه، مرکې چمتووالي او student finance کې مرسته کوي. مشوره د زده‌کوونکي لپاره وړیا ده.",
    bullets: [
      "۲۱ کلن او تر هغه زیات خلک ډېری وخت پرته له رسمي سندونو پیل کولی شي",
      "د ۱۸–۲۱ کلونو لپاره معمولاً Level 3 ته اړتیا وي",
      "ټولګي ډېری وخت په اونۍ کې یوازې ۲ ورځې وي",
      "د tuition او maintenance پور کې مرسته",
    ],
    ctaApply: "وړیا غوښتنه وکړئ",
    ctaWhatsapp: "په WhatsApp ولیکئ",
    faqs: [
      {
        q: "ایا زه پرته له A-Levels پوهنتون ته تللی شم؟",
        a: "هو، په ډېرو حالاتو کې. که تاسو ۲۱ کلن یا تر هغه زیات یاست، ځینې ملګري بنسټونه کاري تجربه او مرکه ګوري.",
      },
      {
        q: "ایا UNIADS له زده‌کوونکو فیس اخلي؟",
        a: "نه. مشوره، د غوښتنې ملاتړ او د student finance لارښود د زده‌کوونکي لپاره وړیا دي.",
      },
    ],
  },
];

export function getLanguagePage(code: string) {
  return languagePages.find((page) => page.code === code);
}

export const languageAlternates = {
  canonical: "/apply-to-university",
  languages: {
    "en-GB": "/apply-to-university",
    ...Object.fromEntries(
      languagePages.map((page) => [page.hreflang, `/apply-to-university/${page.code}`]),
    ),
  },
};
