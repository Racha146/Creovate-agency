let navbtn = document.getElementById("navbtn");
let bar = document.getElementById("bar");
let closebtn = document.getElementById("closebtn");
let body = document.body;

function showbar() {
    bar.classList.remove("hidden");
    body.style.overflow = "hidden";
}

function hidebar() {
    bar.classList.add("hidden");
    body.style.overflow = "";
}

function scrollToSection(event, sectionId) {
    bar.classList.add("hidden");
    body.style.overflow = "";
    event.preventDefault();
    const target = document.getElementById(sectionId);
    window.scrollTo({
        top: target.offsetTop,
        behavior: "smooth"
    });
}

// ======= الترجمات =======
const translations = {
    en: {
        dir: "ltr",
        servicelang: "Services",
        whyuslang: "Why Us",
        worklang: "Work",
        contactlang: "Contact",
        pricelang: "Prices",
        titlemainSpan: "We manage your digital presence",
        titlemainRest: " so you create impact, not effort.",
        prgrphmainn: "Creovate",
        prgrphmain: " Agency helps you transform your content into a successful brand on every platform.",
        startnow: "Start Now",
        oursevice: "Our Services",
        titleoferm: "What we",
        titleofers: "offer",
        pargraphofer: "Creovate is a digital marketing agency specialized in building impactful social media presence, from content management to smart campaigns",
        titlesocial: "Social Media Account Management (Instagram / TikTok / YouTube)",
        pargraphsocial: "We manage your accounts professionally from content planning and posting to engaging with your audience in your brand's voice",
        titleengaging: "Engaging Content Creation (Design, Copywriting, Editing)",
        pargraphengaging: "We craft professional visual and written content that reflects your brand identity from creative designs to persuasive copywriting and video editing ensuring your audience stays captivated and engaged.",
        titlestrategic: "Strategic Content Scheduling & Posting",
        pargraphstrategic: "We plan and schedule your content at optimal times to maximize reach and engagement,ensuring consistent brand visibility across all platforms.",
        titleanly: "Analytics & Performance Reports",
        pargraphanly: "We provide detailed insights and performance reports to help you track growth, understand your audience, and refine your content strategies for better results..",
        titleboost: "Growth Campaigns (Boosting)",
        pargraphboost: "We design and manage targeted boosting campaigns to increase your brand visibility, attract new audiences, and drive engagement with measurable results.",
        titlevip: "VIP Engagement & Replies Service",
        paragraphvip: "We handle direct interactions with your audience through timely, professional replies and personalized engagement to build loyalty and trust.",
        whychose: "Why choose",
        creo: "Creovate",
        pargraphwhyus: "Why Do Content Creators Trust Us?",
        titlecrtv: "Creative & Visionary Team",
        pargaraphcrtv: "Our team blends creativity with strategic thinking, ensuring your content not only looks stunning but also drives engagement. We craft ideas that resonate with your audience and elevate your brand's identity",
        titlefast: "Fast Response & Execution",
        pargarphfast: "We prioritize quick communication and efficient execution. Our team ensures that your requests are handled promptly, delivering high-quality results without unnecessary delays.",
        titleAi: "AI-Powered Smart Marketing",
        paragraphAi: "We leverage AI-driven strategies to optimize your marketing efforts, ensuring targeted campaigns that resonate with your audience and deliver measurable results efficiently.",
        titleInfl: "Proven Influence & Industry Expertise",
        paragraphInfl: "With years of experience in content creation and brand building, we possess the know-how to position you as an authority in your niche and amplify your digital influence..",
        titlework: "Our ",
        titleworkk: "Work ",
        pargraphwork: "Showcasing some of our creative projects and impactful campaigns.",
        titleprice: "Prices",
        beg: "Beginner",
        prefect: "Perfect for starting creators",
        begpost: "3 Posts/Week",
        begstory: "3 Stories/Week",
        begrepport: "Monthly Reports",
        begsupp: "Basic Support",
        begdaytext: "15 Days:",
        begmonthtext: "Monthly:",
        inflc: "Influencer",
        pro: "For pro content creators",
        inflcpost: "7+ Posts/Week",
        inflcstory: "Daily Stories",
        inflcrepport: "Weekly Reports",
        inflcsupp: "VIP Support",
        daytext: "15 Days:",
        monthtext: "Monthly:",
        titleget: "Get In",
        titletouch: "Touch",
        prgraphget: "Ready to start your project? Contact us today for a free consultation.",

        contactt: "Contact Information",
        loc: "Location",
        email: "email",
        what: "WhatsApp",
        message: "Messenger",
        follow: "Follow Us",
        impact: "Let's make your next impact",

    },
    ar: {
        dir: "rtl",
        servicelang: "   الخدمات",
        whyuslang: "لماذا نحن",
        worklang: "الأعمال",
        contactlang: "اتصل بنا",
        pricelang: "الأسعار",
        titlemainSpan: "نحن ندير حضورك الرقمي",
        titlemainRest: " لتُحدث الأثر دون جهد.",
        prgrphmainn: "Creovate",
        prgrphmain: "وكالة تساعدك  على تحويل المحتوى الخاص بك إلى علامة تجارية ناجحة على كل منصة.",
        startnow: "ابدأ الآن",
        oursevice: "خدماتنا",
        titleoferm: "ماذا",
        titleofers: "نقدم؟",
        pargraphofer: "Creovate هي وكالة تسويق رقمي متخصصة في بناء حضور قوي على وسائل التواصل، من إدارة المحتوى إلى الحملات الذكية.",
        titlesocial: "إدارة حسابات التواصل الاجتماعي (إنستغرام / تيك توك / يوتيوب)",
        pargraphsocial: "ندير حساباتك باحترافية من تخطيط المحتوى والنشر إلى التفاعل مع جمهورك بصوت علامتك التجارية.",
        titleengaging: "إنشاء محتوى جذاب (تصميم، كتابة، تعديل)",
        pargraphengaging: "نصنع محتوى مرئيًا وكتابيًا يعكس هوية علامتك التجارية، من تصاميم إبداعية إلى كتابة إعلانية مؤثرة وتعديل الفيديوهات، لضمان جذب واهتمام جمهورك.",
        titlestrategic: "جدولة ونشر المحتوى بطريقة استراتيجية",
        pargraphstrategic: "نخطط محتواك وننشره في الأوقات المثلى لتعزيز الوصول والتفاعل، مما يضمن حضورًا دائمًا لعلامتك عبر المنصات.",
        titleanly: "تحليلات وتقارير الأداء",
        pargraphanly: "نوفر تقارير مفصلة وتحليلات تساعدك على متابعة النمو، وفهم جمهورك، وتحسين استراتيجياتك لتحقيق نتائج أفضل.",

        titleboost: "حملات نمو (ترويج)",
        pargraphboost: "نصمم وندير حملات ترويج مستهدفة لزيادة ظهور علامتك، وجذب جمهور جديد، وتحقيق نتائج ملموسة.",
        titlevip: "خدمة التفاعل والردود VIP",
        paragraphvip: "نتولى الردود والتفاعل مع جمهورك باحترافية وفي الوقت المناسب، لبناء ثقة وولاء حقيقيين.",
        whychose: "لماذا تختار",
        creo: "Creovate؟",
        pargraphwhyus: "لماذا يثق بنا صناع المحتوى؟",
        titlecrtv: "فريق مبدع وذو رؤية",
        pargaraphcrtv: "يجمع فريقنا بين الإبداع والتفكير الاستراتيجي، لضمان أن يكون محتواك رائعًا ومؤثرًا في نفس الوقت. نبتكر أفكارًا تلامس جمهورك وتعزز هوية علامتك.",
        titlefast: "استجابة سريعة وتنفيذ فوري",
        pargarphfast: "نولي الأولوية للتواصل السريع والتنفيذ الفعال. فريقنا يضمن تنفيذ طلباتك بجودة عالية ودون تأخير.",
        titleAi: "تسويق ذكي مدعوم بالذكاء الاصطناعي",
        paragraphAi: "نستخدم استراتيجيات مدعومة بالذكاء الاصطناعي لتحسين حملاتك التسويقية وضمان نتائج فعالة ومستهدفة.",
        titleInfl: "تأثير مثبت وخبرة في المجال",
        paragraphInfl: "بفضل خبرتنا الطويلة في صناعة المحتوى وبناء العلامات، نعرف كيف نضعك كقائد في مجالك ونزيد من تأثيرك الرقمي.",
        titlework: "أعمال",

        titleworkk: "نا ",
        pargraphwork: "نستعرض بعض مشاريعنا الإبداعية وحملاتنا المؤثرة.",
        titleprice: "الأسعار",
        beg: "مبتدئ",
        prefect: "مثالي لصناع المحتوى المبتدئين",
        begpost: "3 منشورات/أسبوع",
        begstory: "3 قصص/أسبوع",
        begrepport: "تقارير شهرية",
        begsupp: "دعم أساسي",
        begdaytext: "اسبوعان:",
        begmonthtext: "شهريا:",
        inflc: "مؤثر",
        pro: "لصناع المحتوى المحترفين",
        inflcpost: "7+ منشورات/أسبوع",
        inflcstory: "قصص يومية",
        inflcrepport: "تقارير أسبوعية",
        inflcsupp: "دعم VIP",
        daytext: "اسبوعان:",
        monthtext: "شهريا:",
        titleget: "ابقَ على",
        titletouch: "تواصل",
        prgraphget: "هل أنت مستعد للبدء؟ تواصل معنا الآن للحصول على استشارة مجانية.",

        contactt: "معلومات التواصل",
        loc: "الموقع",
        email: "البريد الإلكتروني",
        what: "واتساب",
        message: "ماسنجر",
        follow: "تابعنا",
        impact: "لنصنع تأثيرك القادم",

    }
};

const langSwitcher = document.getElementById("langSwitcher");
const servicelang = document.getElementById("servicelang");
const whyuslang = document.getElementById("whyuslang");
const worklang = document.getElementById("worklang");
const contactlang = document.getElementById("contactlang");
const pricelang = document.getElementById("pricelang");

const prgrphmainn = document.getElementById("prgrphmainn");
const prgrphmain = document.getElementById("prgrphmain");
const startnow = document.getElementById("startnow");
const oursevice = document.getElementById("oursevice");

const pargraphofer = document.getElementById("pargraphofer");
const titlesocial = document.getElementById("titlesocial");
const pargraphsocial = document.getElementById("pargraphsocial");
const titleengaging = document.getElementById("titleengaging");
const pargraphengaging = document.getElementById("pargraphengaging");
const titlestrategic = document.getElementById("titlestrategic");
const pargraphstrategic = document.getElementById("pargraphstrategic");
const titleanly = document.getElementById("titleanly");
const pargraphanly = document.getElementById("pargraphanly");
const titleboost = document.getElementById("titleboost");
const pargraphboost = document.getElementById("pargraphboost");
const titlevip = document.getElementById("titlevip");
const paragraphvip = document.getElementById("paragraphvip");

const pargraphwhyus = document.getElementById("pargraphwhyus");
const titlecrtv = document.getElementById("titlecrtv");
const pargaraphcrtv = document.getElementById("pargaraphcrtv");
const titlefast = document.getElementById("titlefast");
const pargarphfast = document.getElementById("pargarphfast");
const titleAi = document.getElementById("titleAi");
const paragraphAi = document.getElementById("paragraphAi");
const titleInfl = document.getElementById("titleInfl");
const paragraphInfl = document.getElementById("paragraphInfl");
const titlework = document.getElementById("titlework");
const titleworkk = document.getElementById("titleworkk");
const pargraphwork = document.getElementById("pargraphwork");
const titleprice = document.getElementById("titleprice");
const beg = document.getElementById("beg");
const prefect = document.getElementById("prefect");
const begpost = document.getElementById("begpost");
const begstory = document.getElementById("begstory");
const begrepport = document.getElementById("begrepport");
const begsupp = document.getElementById("begsupp");

const inflc = document.getElementById("inflc");
const pro = document.getElementById("pro");
const inflcpost = document.getElementById("inflcpost");
const inflcstory = document.getElementById("inflcstory");
const inflcrepport = document.getElementById("inflcrepport");
const inflcsupp = document.getElementById("inflcsupp");
const inflcday = document.getElementById("inflcday");
const inflcmonth = document.getElementById("inflcmonth");

const prgraphget = document.getElementById("prgraphget");
const titleget = document.getElementById("titleget");
const titletouch = document.getElementById("titletouch");
const contactt = document.getElementById("contactt");
const loc = document.getElementById("loc");
const email = document.getElementById("email");
const what = document.getElementById("what");
const message = document.getElementById("message");
const follow = document.getElementById("follow");
const impact = document.getElementById("impact");
langSwitcher.addEventListener("change", (e) => {
    const lang = e.target.value;
    servicelang.textContent = translations[lang].servicelang;
    whyuslang.textContent = translations[lang].whyuslang;
    worklang.textContent = translations[lang].worklang;
    contactlang.textContent = translations[lang].contactlang;
    pricelang.textContent = translations[lang].pricelang;
    document.getElementById("titlemainSpan").textContent = translations[lang].titlemainSpan;
    document.getElementById("titlemainRest").textContent = translations[lang].titlemainRest;
    prgrphmainn.textContent = translations[lang].prgrphmainn;
    prgrphmain.textContent = translations[lang].prgrphmain;
    startnow.textContent = translations[lang].startnow;
    oursevice.textContent = translations[lang].oursevice;
    document.getElementById("titleoferm").textContent = translations[lang].titleoferm;
    document.getElementById("titleofers").textContent = translations[lang].titleofers;
    pargraphofer.textContent = translations[lang].pargraphofer;
    titlesocial.textContent = translations[lang].titlesocial;
    pargraphsocial.textContent = translations[lang].pargraphsocial;
    titleengaging.textContent = translations[lang].titleengaging;
    pargraphengaging.textContent = translations[lang].pargraphengaging;
    titlestrategic.textContent = translations[lang].titlestrategic;
    pargraphstrategic.textContent = translations[lang].pargraphstrategic;
    titleanly.textContent = translations[lang].titleanly;
    pargraphanly.textContent = translations[lang].pargraphanly;
    titleboost.textContent = translations[lang].titleboost;
    pargraphboost.textContent = translations[lang].pargraphboost;
    titlevip.textContent = translations[lang].titlevip;
    paragraphvip.textContent = translations[lang].paragraphvip;

    document.getElementById("whychose").textContent = translations[lang].whychose;
    document.getElementById("creo").textContent = translations[lang].creo;
    pargraphwhyus.textContent = translations[lang].pargraphwhyus;
    titlecrtv.textContent = translations[lang].titlecrtv;
    pargaraphcrtv.textContent = translations[lang].pargaraphcrtv;
    titlefast.textContent = translations[lang].titlefast;
    pargarphfast.textContent = translations[lang].pargarphfast;
    titleAi.textContent = translations[lang].titleAi;
    paragraphAi.textContent = translations[lang].paragraphAi;
    titleInfl.textContent = translations[lang].titleInfl;
    paragraphInfl.textContent = translations[lang].paragraphInfl;
    titlework.textContent = translations[lang].titlework;
    titleworkk.textContent = translations[lang].titleworkk;
    pargraphwork.textContent = translations[lang].pargraphwork;
    titleprice.textContent = translations[lang].titleprice;
    beg.textContent = translations[lang].beg;
    prefect.textContent = translations[lang].prefect;
    begpost.textContent = translations[lang].begpost;
    begstory.textContent = translations[lang].begstory;
    begrepport.textContent = translations[lang].begrepport;
    begsupp.textContent = translations[lang].begsupp;
    document.getElementById("begdaytext").textContent = translations[lang].begdaytext;
    document.getElementById("begmonthtext").textContent = translations[lang].begmonthtext;

    inflc.textContent = translations[lang].inflc;
    pro.textContent = translations[lang].pro;
    inflcpost.textContent = translations[lang].inflcpost;
    inflcstory.textContent = translations[lang].inflcstory;
    inflcrepport.textContent = translations[lang].inflcrepport;
    inflcsupp.textContent = translations[lang].inflcsupp;
    document.getElementById("daytext").textContent = translations[lang].daytext;
    document.getElementById("monthtext").textContent = translations[lang].monthtext;
    titleget.textContent = translations[lang].titleget;
    titletouch.textContent = translations[lang].titletouch;

    prgraphget.textContent = translations[lang].prgraphget;

    contactt.textContent = translations[lang].contactt;
    loc.textContent = translations[lang].loc;
    email.textContent = translations[lang].email;
    what.textContent = translations[lang].what;
    message.textContent = translations[lang].message;
    follow.textContent = translations[lang].follow;
    impact.textContent = translations[lang].impact;



    document.documentElement.lang = lang;
    document.documentElement.dir = translations[lang].dir;
});