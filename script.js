const duas = [
    "اللَّهُمَّ بَلِّغْنَا رَمَضَانَ، وَأَعِنَّا فِيهِ عَلَى الصِيَامِ وَالقِيَامِ.",
    "اللَّهُمَّ اجْعَلْ صِيَامِي فِيهِ صِيَامَ الصَّائِمِينَ، وَقِيَامِي فِيهِ قِيَامَ القائِمِينَ.",
    "اللَّهُمَّ اجْعَلْنِي فِيهِ مِنَ المُتَوَكِّلِينَ عَلَيْكَ، وَاجْعَلْنِي فِيهِ مِنَ الفائِزِينَ لَدَيْكَ.",
    "اللَّهُمَّ إِنِّي أَسْأَلُكَ فِيهِ ما يُرْضِيكَ، وَأَعُوذُ بِكَ مِمَّا يُؤْذِيكَ.",
    "اللَّهُمَّ ارْزُقْنِي فِيهِ طاعَةَ الخاشِعِينَ، وَاشْرَحْ فِيهِ صَدْرِي بِإِنابَةِ المُخْبِتِينَ.",
    "اللَّهُمَّ وَفِّقْنِي فيهِ لِمُوافَقَةِ الأَبْرارِ، وَجَنِّبْنِي فيهِ مُرافَقَةَ الأَشْرارِ.",
    "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ.",
    "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي."
];

const refreshBtn = document.getElementById('refresh-dua');
const duaContent = document.getElementById('daily-dua-content');

if (refreshBtn && duaContent) {
    refreshBtn.addEventListener('click', () => {
        // Add a fade effect
        duaContent.style.opacity = '0';

        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * duas.length);
            duaContent.textContent = duas[randomIndex];
            duaContent.style.opacity = '1';
        }, 300);
    });
}

// Nav background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.5rem 5%';
        header.style.backgroundColor = 'rgba(6, 78, 59, 0.95)';
    } else {
        header.style.padding = '1rem 5%';
        header.style.backgroundColor = 'var(--emerald-gradient)';
    }
});

// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Tasbih Logic
const tasbihCards = document.querySelectorAll('.tasbih-card');
const resetBtn = document.getElementById('reset-tasbih');

// Initialize counts from localStorage or default to 0
// Default counts object
const defaultCounts = {
    subhan: 0,
    alhamdu: 0,
    'la-ilaha': 0,
    allahu: 0,
    astaghfir: 0,
    'la-hawla': 0,
    hasbuna: 0,
    salawat: 0
};

// Initialize counts from localStorage and merge with defaults
let counts = JSON.parse(localStorage.getItem('tasbihCounts')) || {};
counts = { ...defaultCounts, ...counts };

// Function to update UI
function updateTasbihUI() {
    Object.keys(counts).forEach(id => {
        const card = document.querySelector(`.tasbih-card[data-id="${id}"]`);
        if (card) {
            const countDisplay = card.querySelector('.tasbih-count');
            countDisplay.textContent = counts[id];
        }
    });
}

// Click event for each card
tasbihCards.forEach(card => {
    card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        counts[id]++;

        // Visual feedback
        const countDisplay = card.querySelector('.tasbih-count');
        countDisplay.style.transform = 'scale(1.2)';
        setTimeout(() => {
            countDisplay.style.transform = 'scale(1)';
        }, 100);

        updateTasbihUI();
        saveCounts();

        // Haptic feedback (if available)
        if (window.navigator.vibrate) {
            window.navigator.vibrate(50);
        }
    });
});

// Reset functionality
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        if (confirm('هل أنت متأكد من رغبتك في إعادة ضبط جميع العدادات؟')) {
            Object.keys(counts).forEach(id => counts[id] = 0);
            updateTasbihUI();
            saveCounts();
        }
    });
}

function saveCounts() {
    localStorage.setItem('tasbihCounts', JSON.stringify(counts));
}

// Initial UI Update
updateTasbihUI();

// Azkar Data
const azkarData = {
    morning: [
        { text: "آية الكرسي: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ..", count: "مرة واحدة" },
        { text: "سورة الإخلاص، سورة الفلق، سورة الناس.", count: "3 مرات" },
        { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", count: "مرة واحدة" },
        { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ.", count: "مرة واحدة" },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: "3 مرات" },
        { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.", count: "3 مرات" },
        { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ أَبَدًا.", count: "مرة واحدة" },
        { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: "7 مرات" },
        { text: "اللَّهُمَّ عافني في بَدَنِي، اللَّهُمَّ عافني في سَمْعِي، اللَّهُمَّ عافني في بَصَرِي.", count: "3 مرات" }
    ],
    evening: [
        { text: "آية الكرسي: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ..", count: "مرة واحدة" },
        { text: "سورة الإخلاص، سورة الفلق، سورة الناس.", count: "3 مرات" },
        { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شريك له.", count: "مرة واحدة" },
        { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ.", count: "مرة واحدة" },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: "3 مرات" },
        { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.", count: "3 مرات" },
        { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: "3 مرات" },
        { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", count: "مرة واحدة" }
    ],
    sleep: [
        { text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ..", count: "مرة واحدة" },
        { text: "آية الكرسي + سورة الإخلاص والمعوذتين.", count: "مرة واحدة" },
        { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: "3 مرات" },
        { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: "مرة واحدة" },
        { text: "خواتيم سورة البقرة (آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ..).", count: "مرة واحدة" }
    ]
};

// Azkar Logic
function renderAzkar() {
    const containers = {
        morning: document.getElementById('morning'),
        evening: document.getElementById('evening'),
        sleep: document.getElementById('sleep')
    };

    const createZekrCard = (zekr) => `
        <div class="azkar-card">
            <div class="zekr-text">${zekr.text}</div>
            <div class="zekr-count">${zekr.count}</div>
        </div>
    `;

    Object.keys(containers).forEach(key => {
        if (containers[key]) {
            containers[key].innerHTML = azkarData[key].map(createZekrCard).join('');
        }
    });
}

// Tab Switching
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.azkar-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');

        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        const targetTab = document.getElementById(tabId);
        if (targetTab) targetTab.classList.add('active');
    });
});

// Quran Modal Logic
const quranModal = document.getElementById('quran-modal');
const openQuranBtn = document.getElementById('open-quran');
const closeQuranBtn = document.querySelector('.close-modal');
const quranFrame = document.getElementById('quran-frame');

if (openQuranBtn && quranModal && quranFrame) {
    openQuranBtn.addEventListener('click', () => {
        quranModal.style.display = 'block';
        quranFrame.src = 'https://quran.com/1'; // Using Quran.com as reading source
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    });
}

if (closeQuranBtn) {
    closeQuranBtn.addEventListener('click', () => {
        quranModal.style.display = 'none';
        quranFrame.src = '';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target == quranModal) {
        quranModal.style.display = 'none';
        quranFrame.src = '';
        document.body.style.overflow = 'auto';
    }
});

// Initial Azkar Render
renderAzkar();

console.log("نور الرمضانية - تم التحميل بنجاح");
