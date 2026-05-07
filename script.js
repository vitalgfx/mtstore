// Product Data
const products = {
    iphonePanels: [
        { name: "iPhone 6 LCD Panel", price: "Rs. 1,500", img: "iphone.png" },
        { name: "iPhone 7/8 LCD Panel", price: "Rs. 1,800", img: "iphone.png" },
        { name: "iPhone X OLED Panel", price: "Rs. 4,500", img: "iphone.png" },
        { name: "iPhone 11 Original LCD", price: "Rs. 5,500", img: "iphone.png" },
        { name: "iPhone 12 Pro OLED", price: "Rs. 12,000", img: "iphone.png" },
        { name: "iPhone 13 Pro Max OLED", price: "Rs. 18,000", img: "iphone.png" },
        { name: "iPhone 14 Pro Max OLED", price: "Rs. 25,000", img: "iphone.png" },
        { name: "iPhone 15 Panel", price: "Rs. 35,000", img: "iphone.png" },
        { name: "iPhone 15 Pro Panel", price: "Rs. 45,000", img: "iphone.png" },
        { name: "iPhone 15 Pro Max Panel", price: "Rs. 55,000", img: "iphone.png" },
    ],
    androidPanels: [
        { name: "Samsung S21 Ultra Original", price: "Rs. 45,000", img: "android.png" },
        { name: "Samsung A52 OLED", price: "Rs. 12,500", img: "android.png" },
        { name: "Samsung A32 OLED", price: "Rs. 9,500", img: "android.png" },
        { name: "Oppo F21 Pro OLED", price: "Rs. 11,000", img: "android.png" },
        { name: "Oppo A96 LCD", price: "Rs. 4,500", img: "android.png" },
        { name: "Vivo V23 OLED", price: "Rs. 14,000", img: "android.png" },
        { name: "Vivo Y21 LCD", price: "Rs. 3,500", img: "android.png" },
        { name: "Infinix Note 12 OLED", price: "Rs. 8,500", img: "android.png" },
        { name: "Tecno Spark 8 LCD", price: "Rs. 3,200", img: "android.png" },
        { name: "Redmi Note 11 OLED", price: "Rs. 7,800", img: "android.png" },
    ],
    cameras: [
        { name: "iPhone 13 Pro Back Camera", price: "Rs. 12,500", img: "cameras.png" },
        { name: "Samsung S22 Ultra Main Cam", price: "Rs. 15,000", img: "cameras.png" },
        { name: "iPhone 11 Front Camera", price: "Rs. 3,500", img: "cameras.png" },
        { name: "Vivo V20 Back Camera", price: "Rs. 4,500", img: "cameras.png" },
        { name: "Oppo Reno 6 Camera", price: "Rs. 5,000", img: "cameras.png" },
        { name: "Infinix Zero 5G Camera", price: "Rs. 4,000", img: "cameras.png" },
        { name: "Tecno Camon 19 Camera", price: "Rs. 4,200", img: "cameras.png" },
        { name: "iPhone X Back Camera", price: "Rs. 6,000", img: "cameras.png" },
        { name: "Redmi Note 10 Camera", price: "Rs. 3,800", img: "cameras.png" },
        { name: "Realme GT Master Cam", price: "Rs. 7,500", img: "cameras.png" },
    ],
    tools: [
        { name: "Quick 857DW+ Heat Gun", price: "Rs. 12,500", img: "tools.png" },
        { name: "Trinocular Microscope 7X-45X", price: "Rs. 48,000", img: "tools.png" },
        { name: "Precision Tweezers Set", price: "Rs. 1,200", img: "tools.png" },
        { name: "Relife Screwdriver Set", price: "Rs. 2,800", img: "tools.png" },
        { name: "B7000 Mobile Glue (50ml)", price: "Rs. 450", img: "tools.png" },
        { name: "Digital Multimeter", price: "Rs. 3,500", img: "tools.png" },
        { name: "DC Power Supply", price: "Rs. 14,000", img: "tools.png" },
        { name: "Opening Tool Kit", price: "Rs. 900", img: "tools.png" },
        { name: "Soldering Iron Station", price: "Rs. 8,500", img: "tools.png" },
        { name: "LCD Separator Machine", price: "Rs. 16,000", img: "tools.png" },
    ],
    flex: [
        { name: "iPhone 12 Charging Port Flex", price: "Rs. 1,800", img: "flex.png" },
        { name: "Samsung A50 Charging Flex", price: "Rs. 1,200", img: "flex.png" },
        { name: "iPhone 11 Power Button Flex", price: "Rs. 1,500", img: "flex.png" },
        { name: "Vivo V21 Volume Flex", price: "Rs. 800", img: "flex.png" },
        { name: "Oppo F19 Fingerprint Flex", price: "Rs. 1,500", img: "flex.png" },
        { name: "Infinix Note 11 LCD Flex", price: "Rs. 2,000", img: "flex.png" },
        { name: "Tecno Spark 7 Charging Flex", price: "Rs. 900", img: "flex.png" },
        { name: "iPhone X Face ID Flex", price: "Rs. 3,500", img: "flex.png" },
        { name: "Redmi 9 Charging Flex", price: "Rs. 700", img: "flex.png" },
        { name: "Battery Connector Flex", price: "Rs. 500", img: "flex.png" },
    ]
};

// Language Data
const langData = {
    ur: {
        offer: "آفر ابھی حاصل کریں | کوپن کوڈ: MTM10 استعمال کریں اور 10% ڈسکاؤنٹ پائیں!",
        shopName: "ایم ٹی موبائل پارٹس اینڈ ٹولز",
        iphonePanels: "آئی فون پینلز (iPhone Panels)",
        androidPanels: "اینڈرائڈ پینلز (Android Panels)",
        cameras: "موبائل کیمراز (Camera Modules)",
        tools: "ریپیئرنگ ٹولز (Repair Tools)",
        flex: "فلیکس کیبلز (Flex Cables)",
        contact: "رابطہ",
        buy: "ابھی خریدیں",
        slides: [
            { h1: "اعلیٰ معیار کے پینلز", p: "iPhone اور Android کے تمام ماڈلز دستیاب ہیں" },
            { h1: "اوریجنل موبائل کیمراز", p: "iPhone اور تمام اینڈرائڈ برانڈز کے کیمراز" },
            { h1: "پروفیشنل ریپیئرنگ ٹولز", p: "مائیکروسکوپ، ہیٹ گن اور جدید ٹولز" },
            { h1: "فلیکس کیبلز اور سپیئر پارٹس", p: "ہر قسم کی چارجنگ اور ڈسپلے فلیکس دستیاب ہے" }
        ]
    },
    en: {
        offer: "OFFER Avail NOW | Use Coupon Code: MTM10 for 10% Discount!",
        shopName: "MT MOBILE PARTS & TOOLS",
        iphonePanels: "iPhone Panels",
        androidPanels: "Android Panels",
        cameras: "Camera Modules",
        tools: "Repair Tools",
        flex: "Flex Cables",
        contact: "Contact",
        buy: "Buy Now",
        slides: [
            { h1: "High Quality Panels", p: "All iPhone and Android models available" },
            { h1: "Original Mobile Cameras", p: "Cameras for iPhone and all Android brands" },
            { h1: "Professional Repair Tools", p: "Microscopes, Heat Guns, and Modern Tools" },
            { h1: "Flex Cables & Spare Parts", p: "All types of charging and display flex available" }
        ]
    }
};

let currentLang = 'ur';

// Initialize Lucide Icons
lucide.createIcons();

// Hero Slider Logic
let currentSlide = 0;
const slider = document.getElementById('slider');
const dotsContainer = document.getElementById('dots');
const slidesCount = document.querySelectorAll('.slide').length;

function initSlider() {
    dotsContainer.innerHTML = ''; // Clear dots
    for (let i = 0; i < slidesCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    setInterval(nextSlide, 5000);
}

function goToSlide(n) {
    currentSlide = n;
    slider.style.transform = `translateX(${currentSlide * 100}%)`;
    updateDots();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slidesCount;
    goToSlide(currentSlide);
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

// Language Switcher Function
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.toLowerCase().includes(lang));
    });

    // Update Offer Banner
    document.querySelector('.offer-banner').innerText = langData[lang].offer;

    // Update Shop Name
    document.querySelectorAll('.logo-text, #footer-shop-name').forEach(el => {
        el.innerText = langData[lang].shopName;
    });

    // Update Nav Links
    const links = document.querySelectorAll('.nav-links a');
    links[0].innerText = langData[lang].iphonePanels;
    links[1].innerText = langData[lang].androidPanels;
    links[2].innerText = langData[lang].cameras;
    links[3].innerText = langData[lang].tools;
    links[4].innerText = langData[lang].flex;
    links[5].innerText = langData[lang].contact;

    // Update Section Headers
    document.querySelector('#iphone-panels-sec h2').innerText = langData[lang].iphonePanels;
    document.querySelector('#android-panels-sec h2').innerText = langData[lang].androidPanels;
    document.querySelector('#cameras h2').innerText = langData[lang].cameras;
    document.querySelector('#tools h2').innerText = langData[lang].tools;
    document.querySelector('#flex h2').innerText = langData[lang].flex;

    // Update Slider Content
    const slideElements = document.querySelectorAll('.slide-content');
    slideElements.forEach((el, i) => {
        if (slideElements[i]) {
            el.querySelector('h1').innerText = langData[lang].slides[i].h1;
            el.querySelector('p').innerText = langData[lang].slides[i].p;
        }
    });

    populateGrids();
}

// Function to Create Product Cards
function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.img}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">${product.price}</div>
                <button class="buy-btn">${langData[currentLang].buy}</button>
            </div>
        </div>
    `;
}

// Populate Grids
function populateGrids() {
    document.getElementById('iphone-panels').innerHTML = products.iphonePanels.map(createProductCard).join('');
    document.getElementById('android-panels').innerHTML = products.androidPanels.map(createProductCard).join('');
    document.getElementById('camera-list').innerHTML = products.cameras.map(createProductCard).join('');
    document.getElementById('tools-list').innerHTML = products.tools.map(createProductCard).join('');
    document.getElementById('flex-list').innerHTML = products.flex.map(createProductCard).join('');
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            // Remove active from all sections
            document.querySelectorAll('.category-section').forEach(sec => sec.classList.remove('active'));
            // Add active to targeted section
            target.classList.add('active');
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize
window.onload = () => {
    populateGrids();
    initSlider();
};
