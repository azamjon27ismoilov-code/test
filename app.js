// Teg misollarida \u003C va \u003E belgilari ekranda < va > bo‘lib ko‘rinadi.
const questionBank = [
    {
        topic: "Web tizimlar va DNS",
        question: "DNS (Domain Name System) tizimining asosiy vazifasi nimadan iborat?",
        options: [
            "Domen nomlarini mos keluvchi IP-manzillarga aylantirib berish",
            "Veb-sahifalarning dizaynini avtomatik yaratish",
            "Foydalanuvchi parollarini shifrlab saqlash",
            "Faqat mahalliy kompyuterdagi fayllarni boshqarish"
        ],
        correct: 0,
        explanation: "DNS inson o‘qishi oson bo‘lgan domen nomlarini kompyuterlar tushunadigan IP-manzilga o‘giradi."
    },
    {
        topic: "Protokollar (HTTP/HTTPS)",
        question: "HTTPS protokolining oddiy HTTP protokolidan asosiy farqi nimada?",
        options: [
            "Ma’lumotlar SSL/TLS sertifikati yordamida shifrlangan holda uzatiladi",
            "HTTPS faqat rasmlarni yuklash uchun ishlatiladi",
            "HTTP protokoli HTTPS ga qaraganda xavfsizroq hisoblanadi",
            "HTTPS ishlashi uchun internet aloqasi talab etilmaydi"
        ],
        correct: 0,
        explanation: "HTTPS klient va server o‘rtasidagi trafikni SSL/TLS orqali shifrlaydi."
    },
    {
        topic: "Klient-server arxitekturasi",
        question: "Web tizimlarda foydalanuvchi brauzeri orqali serverga yuboriladigan murojaat nima deb ataladi?",
        options: [
            "Request (So‘rov)",
            "Response (Javob)",
            "Hosting (Xosting)",
            "Compiler (Kompilyator)"
        ],
        correct: 0,
        explanation: "Klient serverdan ma’lumot olish uchun Request (so‘rov) yuboradi, server esa Response (javob) qaytaradi."
    },
    {
        topic: "Web-xosting va Server",
        question: "Sayt fayllarini internet tarmog‘ida 24/7 rejimda saqlash va foydalanuvchilarga taqdim etish xizmati nima deyiladi?",
        options: [
            "Web-xosting",
            "Web-brauzer",
            "DNS-kesh",
            "IP-marshrutizator"
        ],
        correct: 0,
        explanation: "Web-xosting — veb-sayt fayllari va ma’lumotlar bazasini doimiy internetga ulangan serverda joylashtirish xizmati."
    },
    {
        topic: "HTML asoslari",
        question: "HTML hujjatining eng yuqori qismida yoziladigan \u003C!DOCTYPE html\u003E deklaratsiyasining vazifasi nima?",
        options: [
            "Brauzerga hujjat HTML5 standartida yozilganligini bildiradi",
            "Sahifaga tashqi CSS faylini ulaydi",
            "Sahifaning sarlavhasini brauzer oynasida ko‘rsatadi",
            "JavaScript kodlarini ishga tushiradi"
        ],
        correct: 0,
        explanation: "\u003C!DOCTYPE html\u003E brauzerga sahifani zamonaviy HTML5 standartlari bo‘yicha talqin qilish kerakligini ko‘rsatadi."
    },
    {
        topic: "HTML tuzilishi",
        question: "HTML hujjatida sahifa metadatalari, sarlavha (\u003Ctitle\u003E) va CSS ulanishlari qaysi teg ichida joylashadi?",
        options: [
            "\u003Chead\u003E",
            "\u003Cbody\u003E",
            "\u003Cfooter\u003E",
            "\u003Csection\u003E"
        ],
        correct: 0,
        explanation: "\u003Chead\u003E qismida sahifaning texnik ma’lumotlari, kodlash turi, \u003Ctitle\u003E va stil fayllari joylashadi."
    },
    {
        topic: "HTML jadvallar",
        question: "HTML jadvalida bir nechta ustunlarni (kataklarni gorizontal ravishda) birlashtirish uchun qaysi atribut ishlatiladi?",
        options: [
            "colspan",
            "rowspan",
            "cellpadding",
            "merge"
        ],
        correct: 0,
        explanation: "colspan ustunlarni gorizontal birlashtiradi, rowspan esa qatorlarni vertikal birlashtiradi."
    },
    {
        topic: "HTML ro‘yxatlar",
        question: "HTML da tartiblangan (raqamlangan) ro‘yxat yaratish uchun qaysi tegdan foydalaniladi?",
        options: [
            "\u003Col\u003E",
            "\u003Cul\u003E",
            "\u003Cdl\u003E",
            "\u003Cli\u003E"
        ],
        correct: 0,
        explanation: "\u003Col\u003E (Ordered List) raqamlangan ro‘yxat yaratadi, \u003Cul\u003E esa markerlangan ro‘yxat uchundir."
    },
    {
        topic: "HTML giperishoratlar",
        question: "Havolani (\u003Ca\u003E tegini) bosganda sahifani yangi brauzer oynasida yoki yangi ichki oynada (tab) ochish uchun qaysi atribut ishlatiladi?",
        options: [
            "target=\"_blank\"",
            "href=\"_new\"",
            "rel=\"tab\"",
            "open=\"window\""
        ],
        correct: 0,
        explanation: "target=\"_blank\" atributi havolani yangi tabda ochishni ta’minlaydi."
    },
    {
        topic: "HTML formalar",
        question: "HTML formasida ko‘p qatorli matn kiritish maydonini yaratish uchun qaysi teg qo‘llaniladi?",
        options: [
            "\u003Ctextarea\u003E",
            "\u003Cinput type=\"text\"\u003E",
            "\u003Cselect\u003E",
            "\u003Coption\u003E"
        ],
        correct: 0,
        explanation: "\u003Ctextarea\u003E foydalanuvchidan katta hajmdagi, ko‘p qatorli matn qabul qilish uchun ishlatiladi."
    },
    {
        topic: "HTML semantik teglar",
        question: "Quyidagilardan qaysi biri HTML5 ning semantik (ma’noli) teglari qatoriga kiradi?",
        options: [
            "\u003Carticle\u003E, \u003Cnav\u003E, \u003Cheader\u003E, \u003Cfooter\u003E",
            "\u003Cdiv\u003E, \u003Cspan\u003E, \u003Cb\u003E, \u003Ci\u003E",
            "\u003Cbr\u003E, \u003Chr\u003E, \u003Cfont\u003E, \u003Ccenter\u003E",
            "\u003Ctable\u003E, \u003Ctr\u003E, \u003Ctd\u003E, \u003Cth\u003E"
        ],
        correct: 0,
        explanation: "\u003Cheader\u003E, \u003Cnav\u003E, \u003Cmain\u003E, \u003Csection\u003E, \u003Carticle\u003E va \u003Cfooter\u003E semantik teglardir."
    },
    {
        topic: "CSS selektorlar",
        question: "CSS da yagona (unikal) id atributiga ega elementga stil berish uchun qaysi belgi ishlatiladi?",
        options: [
            "# (panjara)",
            ". (nuqta)",
            "* (yulduzcha)",
            "@ (kuchukcha)"
        ],
        correct: 0,
        explanation: "CSS da # belgisi id selektori uchun, . (nuqta) esa class selektori uchun ishlatiladi."
    },
    {
        topic: "CSS ulash usullari",
        question: "Tashqi CSS faylini (External CSS) HTML hujjatiga ulash uchun \u003Chead\u003E qismida qaysi teg yoziladi?",
        options: [
            "\u003Clink rel=\"stylesheet\" href=\"style.css\"\u003E",
            "\u003Cstyle src=\"style.css\"\u003E",
            "\u003Cscript href=\"style.css\"\u003E",
            "\u003Ccss link=\"style.css\"\u003E"
        ],
        correct: 0,
        explanation: "Tashqi CSS fayli \u003Clink\u003E tegi va rel=\"stylesheet\" atributi yordamida ulanadi."
    },
    {
        topic: "CSS o‘lchov birliklari",
        question: "Brauzer oynasi (viewport) kengligining 1 foiziga teng bo‘lgan nisbiy CSS o‘lchov birligi qaysi?",
        options: [
            "vw",
            "vh",
            "rem",
            "px"
        ],
        correct: 0,
        explanation: "vw (viewport width) ekran kengligining 1% qismini bildiradi."
    },
    {
        topic: "CSS Box Model",
        question: "CSS Box Model tarkibiga ichkaridan tashqariga qarab qaysi qatlamlar kiradi?",
        options: [
            "Content → Padding → Border → Margin",
            "Margin → Border → Padding → Content",
            "Padding → Content → Margin → Border",
            "Border → Margin → Content → Padding"
        ],
        correct: 0,
        explanation: "Eng ichkarida kontent, keyin padding, border va eng tashqarida margin joylashadi."
    },
    {
        topic: "CSS Havola holatlari",
        question: "Sichqoncha ko‘rsatkichi havola yoki element ustiga olib borilgandagi holatni ifodalovchi pseudo-class qaysi?",
        options: [
            ":hover",
            ":active",
            ":visited",
            ":focus"
        ],
        correct: 0,
        explanation: ":hover pseudo-klassi foydalanuvchi kursorni element ustiga olib kelganda ishga tushadi."
    },
    {
        topic: "CSS Display va Position",
        question: "Elementni sahifa aylantirilganda ham ekranning belgilangan joyida qimirlamay turishini ta’minlovchi position qiymati qaysi?",
        options: [
            "fixed",
            "relative",
            "static",
            "inherit"
        ],
        correct: 0,
        explanation: "position: fixed elementni brauzer oynasiga nisbatan qotirib qo‘yadi."
    },
    {
        topic: "CSS Flexbox",
        question: "Flexbox konteynerida elementlarni asosiy o‘q bo‘ylab tekislash uchun qaysi xususiyat ishlatiladi?",
        options: [
            "justify-content",
            "align-items",
            "flex-wrap",
            "flex-direction"
        ],
        correct: 0,
        explanation: "justify-content asosiy o‘q bo‘yicha, align-items esa ko‘ndalang o‘q bo‘yicha tekislaydi."
    },
    {
        topic: "CSS Grid",
        question: "CSS Grid konteynerida ustunlar soni va ularning kengligini belgilash uchun qaysi xususiyat qo‘llaniladi?",
        options: [
            "grid-template-columns",
            "grid-template-rows",
            "grid-auto-flow",
            "grid-column-gap"
        ],
        correct: 0,
        explanation: "grid-template-columns grid tizimidagi ustunlar tuzilmasini aniqlaydi."
    },
    {
        topic: "Responsive Design",
        question: "Turli ekran o‘lchamlariga moslashuvchan dizayn yaratishda qaysi CSS qoidasidan foydalaniladi?",
        options: [
            "@media (Media Queries)",
            "@keyframes",
            "@import",
            "@font-face"
        ],
        correct: 0,
        explanation: "@media so‘rovlari ekran o‘lchamiga qarab turli CSS stillarini qo‘llash imkonini beradi."
    },
    {
        topic: "JavaScript o‘zgaruvchilar",
        question: "JavaScript da qiymatini qayta o‘zgartirib bo‘lmaydigan o‘zgarmas e’lon qilish uchun qaysi kalit so‘z ishlatiladi?",
        options: [
            "const",
            "let",
            "var",
            "static"
        ],
        correct: 0,
        explanation: "const kalit so‘zi bilan e’lon qilingan o‘zgaruvchiga qayta qiymat tayinlab bo‘lmaydi."
    },
    {
        topic: "JavaScript ma’lumot turlari",
        question: "JavaScript da o‘zgaruvchining ma’lumot turini aniqlash uchun qaysi operator ishlatiladi?",
        options: [
            "typeof",
            "instanceof",
            "type",
            "getType"
        ],
        correct: 0,
        explanation: "typeof operatori operandning ma’lumot turini satr ko‘rinishida qaytaradi."
    },
    {
        topic: "JavaScript operatorlar",
        question: "JavaScript da ikki qiymatning ham qiymati, ham ma’lumot turi teng ekanligini tekshiruvchi qat’iy tenglik operatori qaysi?",
        options: [
            "===",
            "==",
            "=",
            "!=="
        ],
        correct: 0,
        explanation: "=== turi o‘zgartirmasdan ham qiymatni, ham ma’lumot turini taqqoslaydi."
    },
    {
        topic: "JavaScript arifmetik operatorlar",
        question: "JavaScript da 17 % 5 ifodasining natijasi nechaga teng bo‘ladi?",
        options: [
            "2",
            "3",
            "3.4",
            "12"
        ],
        correct: 0,
        explanation: "% operatori bo‘lishdan qolgan qoldiqni qaytaradi: 17 ni 5 ga bo‘lganda 2 qoldiq qoladi."
    },
    {
        topic: "JavaScript shartli operatorlar",
        question: "JavaScript da uchlik (ternary) shartli operatorining to‘g‘ri sintaksisi qaysi?",
        options: [
            "shart ? ifoda1 : ifoda2",
            "shart : ifoda1 ? ifoda2",
            "if (shart) ? ifoda1 : ifoda2",
            "shart ?? ifoda1 :: ifoda2"
        ],
        correct: 0,
        explanation: "Ternary operator: shart rost bo‘lsa '?' dan keyingi, yolg‘on bo‘lsa ':' dan keyingi qiymat bajariladi."
    },
    {
        topic: "JavaScript sikllar",
        question: "Shart birinchi marta tekshirilishidan oldin tanasi kamida bir marta albatta bajariladigan sikl operatori qaysi?",
        options: [
            "do...while",
            "while",
            "for",
            "for...in"
        ],
        correct: 0,
        explanation: "do...while siklida avval kod bloki bajariladi, keyin shart tekshiriladi."
    },
    {
        topic: "JavaScript sikl boshqaruvi",
        question: "Sikl ichida joriy iteratsiyani o‘tkazib yuborib, darhol keyingi iteratsiyaga o‘tish uchun qaysi operator ishlatiladi?",
        options: [
            "continue",
            "break",
            "return",
            "skip"
        ],
        correct: 0,
        explanation: "continue joriy qadamni to‘xtatib keyingi qadamga o‘tadi."
    },
    {
        topic: "CSS Specificity (Ustuvorlik)",
        question: "Quyidagi CSS selektorlaridan qaysi biri eng yuqori ustuvorlikka (Specificity) ega?",
        options: [
            "Inline style (style=\"...\")",
            "ID selektor (#header)",
            "Class selektor (.box)",
            "Element selektor (div)"
        ],
        correct: 0,
        explanation: "Ustuvorlik tartibi: Inline style \u003E ID selektor \u003E Class \u003E Element selektor."
    },
    {
        topic: "HTML Multimedia",
        question: "HTML5 da veb-sahifaga audio fayl joylashtirish va ijro boshqaruv tugmalarini ko‘rsatish uchun qaysi teg va atribut ishlatiladi?",
        options: [
            "\u003Caudio controls\u003E",
            "\u003Csound play\u003E",
            "\u003Cmp3 controls\u003E",
            "\u003Cmedia audio\u003E"
        ],
        correct: 0,
        explanation: "\u003Caudio controls\u003E tegi audio pleyer interfeysini chiqarib beradi."
    },
    {
        topic: "HTML Iframe",
        question: "Bir HTML hujjati ichida boshqa bir tashqi veb-sahifani oyna ko‘rinishida joylashtirish uchun qaysi teg ishlatiladi?",
        options: [
            "\u003Ciframe\u003E",
            "\u003Cembed-page\u003E",
            "\u003Cframe-set\u003E",
            "\u003Clink-window\u003E"
        ],
        correct: 0,
        explanation: "\u003Ciframe\u003E joriy sahifa ichiga boshqa HTML hujjatni joylashtirish uchun ishlatiladi."
    }
];

let currentQuestions = [];
let userAnswers = [];
let currentIndex = 0;
let timerInterval = null;
let secondsElapsed = 0;
const QUIZ_LIMIT = 20;
const letters = ['A', 'B', 'C', 'D'];

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const finishBtn = document.getElementById('finish-btn');
const restartBtn = document.getElementById('restart-btn');
const toggleReviewBtn = document.getElementById('toggle-review-btn');

const currentQNumEl = document.getElementById('current-q-num');
const totalQNumEl = document.getElementById('total-q-num');
const progressBarEl = document.getElementById('progress-bar');
const navDotsEl = document.getElementById('nav-dots');
const questionTopicEl = document.getElementById('question-topic');
const questionTextEl = document.getElementById('question-text');
const optionsListEl = document.getElementById('options-list');
const timerEl = document.getElementById('timer');

// Faqat matni va to‘rtta turli javobi bor savollarni tanlaymiz.
function hasText(value) {
    return typeof value === 'string' && value.replace(/[\s\u200B-\u200D\u2060\uFEFF]/g, '').length > 0;
}

function isValidQuestion(q) {
    if (!q || !hasText(q.question) || !Array.isArray(q.options) ||
        q.options.length !== letters.length || !Number.isInteger(q.correct) ||
        q.correct < 0 || q.correct >= q.options.length) return false;

    // Array.from bo‘sh indekslarni ham tekshirishga imkon beradi.
    const options = Array.from(q.options);
    return options.every(hasText) &&
        new Set(options.map(text => text.trim())).size === letters.length;
}

function validQuestions() {
    return questionBank.filter(isValidQuestion);
}

function updateStartScreen(count) {
    const total = Math.min(QUIZ_LIMIT, count);
    startScreen.querySelector('.info-value').textContent = total + ' ta';
    startBtn.disabled = total === 0;
    startBtn.textContent = total ? 'Testni boshlash' : 'Test uchun to‘liq savol topilmadi';
    restartBtn.textContent = total + ' ta savol bilan qayta boshlash';
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
}

function startTimer() {
    clearInterval(timerInterval);
    secondsElapsed = 0;
    timerEl.textContent = "00:00";
    timerInterval = setInterval(() => {
        secondsElapsed++;
        timerEl.textContent = formatTime(secondsElapsed);
    }, 1000);
}

function initQuiz() {
    const available = validQuestions();
    updateStartScreen(available.length);
    if (available.length === 0) {
        clearInterval(timerInterval);
        resultScreen.classList.remove('active');
        quizScreen.classList.remove('active');
        startScreen.classList.add('active');
        return;
    }
    const selected = shuffleArray(available).slice(0, QUIZ_LIMIT);

    currentQuestions = selected.map(q => {
        const indexedOptions = q.options.map((opt, idx) => ({
            text: opt,
            isCorrect: idx === q.correct
        }));
        const shuffledOptions = shuffleArray(indexedOptions);
        return {
            topic: hasText(q.topic) ? q.topic : 'Web dasturlash',
            question: q.question,
            options: shuffledOptions,
            explanation: hasText(q.explanation) ? q.explanation : ''
        };
    });

    userAnswers = new Array(currentQuestions.length).fill(null);
    currentIndex = 0;

    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    const review = document.getElementById('review-container');
    review.classList.remove('open');
    review.replaceChildren();
    toggleReviewBtn.setAttribute('aria-expanded', 'false');
    toggleReviewBtn.textContent = 'Javoblar tahlilini ko‘rish';

    totalQNumEl.textContent = currentQuestions.length;
    buildNavDots();
    renderQuestion();
    startTimer();
    window.scrollTo(0, 0);
}

function buildNavDots() {
    navDotsEl.replaceChildren();
    for (let i = 0; i < currentQuestions.length; i++) {
        const btn = document.createElement('button');
        btn.className = 'nav-dot';
        btn.textContent = i + 1;
        btn.addEventListener('click', () => {
            currentIndex = i;
            renderQuestion();
        });
        navDotsEl.appendChild(btn);
    }
}

function renderQuestion() {
    const q = currentQuestions[currentIndex];
    currentQNumEl.textContent = currentIndex + 1;
    questionTopicEl.textContent = q.topic;
    questionTextEl.textContent = `${currentIndex + 1}. ${q.question}`;

    const progressPercent = ((currentIndex + 1) / currentQuestions.length) * 100;
    progressBarEl.style.width = `${progressPercent}%`;

    const dots = navDotsEl.querySelectorAll('.nav-dot');
    dots.forEach((dot, idx) => {
        dot.classList.remove('active', 'answered');
        if (userAnswers[idx] !== null) dot.classList.add('answered');
        if (idx === currentIndex) dot.classList.add('active');
    });

    // Variantdagi HTML teglarini oddiy matn sifatida ko‘rsatamiz.
    const fragment = document.createDocumentFragment();
    q.options.forEach((opt, idx) => {
        const selected = userAnswers[currentIndex] === idx;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'option-item';
        button.classList.toggle('selected', selected);
        button.setAttribute('aria-pressed', String(selected));

        const letter = document.createElement('span');
        letter.className = 'option-letter';
        letter.textContent = letters[idx];

        const text = document.createElement('span');
        text.className = 'option-text';
        text.textContent = opt.text;
        button.append(letter, text);

        button.addEventListener('click', () => {
            userAnswers[currentIndex] = idx;
            for (const item of optionsListEl.children) {
                item.classList.toggle('selected', item === button);
                item.setAttribute('aria-pressed', String(item === button));
            }
            dots[currentIndex].classList.add('answered');
        });

        fragment.appendChild(button);
    });
    optionsListEl.replaceChildren(fragment);

    prevBtn.disabled = currentIndex === 0;
    if (currentIndex === currentQuestions.length - 1) {
        nextBtn.style.display = 'none';
        finishBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        finishBtn.style.display = 'none';
    }
}

function finishQuiz() {
    const unansweredCount = userAnswers.filter(ans => ans === null).length;
    if (unansweredCount > 0) {
        const confirmFinish = confirm(`Sizda hali ${unansweredCount} ta belgilanmagan savol bor. Baribir testni yakunlaysizmi?`);
        if (!confirmFinish) return;
    }

    clearInterval(timerInterval);

    let correctCount = 0;
    currentQuestions.forEach((q, idx) => {
        const selectedIdx = userAnswers[idx];
        if (selectedIdx !== null && q.options[selectedIdx].isCorrect) {
            correctCount++;
        }
    });

    const wrongCount = currentQuestions.length - correctCount;
    const percentage = Math.round((correctCount / currentQuestions.length) * 100);

    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    document.getElementById('score-percent').textContent = `${percentage}%`;
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('wrong-count').textContent = wrongCount;
    document.getElementById('total-time').textContent = formatTime(secondsElapsed);

    const scoreCircle = document.getElementById('score-circle');
    const gradeText = document.getElementById('grade-text');
    const resultSummary = document.getElementById('result-summary');

    if (percentage >= 86) {
        scoreCircle.style.borderColor = '#16a34a';
        gradeText.textContent = "A’lo natija! (5 baho)";
        resultSummary.textContent = "Veb dasturlash asoslarini juda yaxshi o‘zlashtirgansiz.";
    } else if (percentage >= 71) {
        scoreCircle.style.borderColor = '#2563eb';
        gradeText.textContent = "Yaxshi natija! (4 baho)";
        resultSummary.textContent = "Ko‘pchilik mavzularni yaxshi o‘zlashtirgansiz.";
    } else if (percentage >= 56) {
        scoreCircle.style.borderColor = '#eab308';
        gradeText.textContent = "Qoniqarli natija! (3 baho)";
        resultSummary.textContent = "Asosiy tushunchalar bor, lekin mavzularni yana bir bor takrorlash tavsiya etiladi.";
    } else {
        scoreCircle.style.borderColor = '#dc2626';
        gradeText.textContent = "Qoniqarsiz natija (2 baho)";
        resultSummary.textContent = "Mavzularni qayta o‘rganib, testni yana bir bor topshirib ko‘ring.";
    }

    buildReview();
    window.scrollTo(0, 0);
}

// Tahlilda ham savol va javoblarni HTML sifatida talqin qilmaymiz.
function buildReview() {
    const review = document.getElementById('review-container');
    const title = document.createElement('h3');
    title.textContent = 'Savollar bo‘yicha batafsil tahlil';
    review.replaceChildren(title);

    function addLine(parent, className, label, text) {
        const line = document.createElement('div');
        line.className = className;
        if (label) {
            const strong = document.createElement('strong');
            strong.textContent = label + ' ';
            line.appendChild(strong);
        }
        line.appendChild(document.createTextNode(text));
        parent.appendChild(line);
    }

    currentQuestions.forEach((q, idx) => {
        const chosen = userAnswers[idx];
        const correct = q.options.findIndex(opt => opt.isCorrect);
        const isCorrect = chosen === correct;
        const choice = i => i === null ? 'Belgilanmagan' : letters[i] + ') ' + q.options[i].text;
        const item = document.createElement('div');
        item.className = 'review-item ' + (isCorrect ? 'is-correct' : 'is-wrong');
        addLine(item, 'review-q', '', (idx + 1) + '. ' + q.question);
        addLine(item, 'review-ans ' + (isCorrect ? 'right' : 'wrong'), 'Sizning javobingiz:', choice(chosen));
        if (!isCorrect) addLine(item, 'review-ans right', 'To‘g‘ri javob:', choice(correct));
        if (q.explanation) addLine(item, 'review-explanation', 'Izoh:', q.explanation);
        review.appendChild(item);
    });
}

updateStartScreen(validQuestions().length);
startBtn.addEventListener('click', initQuiz);
restartBtn.addEventListener('click', initQuiz);

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentIndex < currentQuestions.length - 1) {
        currentIndex++;
        renderQuestion();
    }
});

finishBtn.addEventListener('click', finishQuiz);

toggleReviewBtn.addEventListener('click', () => {
    const reviewContainer = document.getElementById('review-container');
    const open = reviewContainer.classList.toggle('open');
    toggleReviewBtn.setAttribute('aria-expanded', String(open));
    toggleReviewBtn.textContent = open ? 'Tahlilni yopish' : 'Javoblar tahlilini ko‘rish';
});
