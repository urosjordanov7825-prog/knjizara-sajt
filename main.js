/**
 * Knjižara Vukovo Slovo - Core Logic
 * i18n, buttery smooth animations, and UI state
 */

const translations = {
    sr: {
        "nav-services": "Usluge",
        "nav-about": "O nama",
        "nav-contact": "Kontakt",
        "nav-cta": "Odštampaj odmah",
        "hero-title": "Brzina. Ljubaznost.<br><span class=\"text-gold\">Sve na jednom mestu.</span>",
        "hero-sub": "Najbrža kopirnica i najopremljenija knjižara u gradu. Vaš kutak za pismenost i efikasnost.",
        "hero-cta-1": "Pogledaj ponudu",
        "hero-cta-2": "Pronađi nas",
        "stat-1": "Prosek štampe",
        "stat-2": "Ocena korisnika",
        "stat-3": "Zadovoljnih klijenata",
        "stat-4": "Ljubazno osoblje",
        "review-1": "\"Najbrža kopirnica u gradu. Momci su vredni, ljubazni i uvek nađu rešenje za hitne slučajeve.\"",
        "review-2": "\"Sve za školu na jednom mestu. Veoma prijatna atmosfera i prelep enterijer.\"",
        "review-3": "\"Profesionalizam na nivou. Odštampali su mi portfolio savršeno. Svaka preporuka!\"",
        "services-title": "Vrhunske Usluge",
        "service-1-h": "Štampa i Kopiranje",
        "service-1-p": "Crno-bela i kolor štampa vrhunskog kvaliteta. Vaši dokumenti spremni u trenu.",
        "service-2-h": "Školski Pribor",
        "service-2-p": "Sve što je potrebno za uspeh — od ranca do najfinijeg nalivpera i svezaka.",
        "service-3-h": "Kancelarijski Materijal",
        "service-3-p": "Opremite svoju kancelariju obrascima, papirima i profesionalnim materijalom.",
        "speed-badge": "Obećanje brzine",
        "speed-title": "\"Vaše vreme je dragoceno. Naša efikasnost je prioritet.\"",
        "speed-text": "Nema više čekanja u redovima. Naša najsavremenija oprema i stručan tim garantuju kvalitet u rekordnom roku.",
        "speed-cta": "Pošalji fajl za štampu",
        "about-title": "Više od knjižare.",
        "about-text-1": "Osnovana sa vizijom da oživi duh pismenosti, knjižara „Vukovo Slovo“ je decenijama mesto susreta generacija.",
        "about-quote": "\"Naš tim čine mladi i vredni ljudi koji vas uvek dočekuju sa osmehom i rešenjem.\"",
        "about-tag": "Tradicija i Kvalitet",
        "contact-title": "Dođite danas.",
        "contact-loc": "Lokacija",
        "contact-hours": "Radno Vreme",
        "contact-times": "Pon - Pet: 08:00 – 20:00<br>Subota: 09:00 – 16:00",
        "contact-tel": "Telefon",
        "footer-slogan": "\"Gde reči postaju priče, a potrebe rešenja.\"",
        "float-wa": "Kontaktirajte nas",
        "mobile-cta": "Odštampaj Odmah"
    },
    en: {
        "nav-services": "Services",
        "nav-about": "About Us",
        "nav-contact": "Contact",
        "nav-cta": "Print Now",
        "hero-title": "Speed. Kindness.<br><span class=\"text-gold\">Everything in one place.</span>",
        "hero-sub": "The fastest copy shop and the best-equipped bookstore in town. Your hub for literacy and efficiency.",
        "hero-cta-1": "View Offer",
        "hero-cta-2": "Find Us",
        "stat-1": "Printing Average",
        "stat-2": "User Rating",
        "stat-3": "Happy Clients",
        "stat-4": "Friendly Staff",
        "review-1": "\"Fastest copy shop in town. The team is hardworking, kind and always finds a solution for emergencies.\"",
        "review-2": "\"Everything for school in one place. Very pleasant atmosphere and beautiful interior.\"",
        "review-3": "\"High-level professionalism. They printed my portfolio perfectly. Highly recommended!\"",
        "services-title": "Premium Services",
        "service-1-h": "Print & Copy",
        "service-1-p": "Top-quality black & white and color printing. Your documents ready in an instant.",
        "service-2-h": "School Supplies",
        "service-2-p": "Everything needed for success — from backpacks to the finest fountain pens and notebooks.",
        "service-3-h": "Office Supplies",
        "service-3-p": "Equip your office with forms, premium papers, and professional materials.",
        "speed-badge": "Speed Promise",
        "speed-title": "\"Your time is precious. Our efficiency is our priority.\"",
        "speed-text": "No more waiting in lines. Our state-of-the-art equipment and expert team guarantee quality in record time.",
        "speed-cta": "Send file for printing",
        "about-title": "More than a bookstore.",
        "about-text-1": "Founded with a vision to revive the spirit of literacy, 'Vukovo Slovo' has been a meeting place for generations.",
        "about-quote": "\"Our team consists of young, hardworking people who always greet you with a smile and a solution.\"",
        "about-tag": "Tradition & Quality",
        "contact-title": "Visit Us Today.",
        "contact-loc": "Location",
        "contact-hours": "Working Hours",
        "contact-times": "Mon - Fri: 08:00 – 20:00<br>Saturday: 09:00 – 16:00",
        "contact-tel": "Phone",
        "footer-slogan": "\"Where words become stories, and needs find solutions.\"",
        "float-wa": "Contact us",
        "mobile-cta": "Print Now"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    gsap.registerPlugin(ScrollTrigger);


    let currentLang = 'sr';

    const updateLang = (lang) => {
        currentLang = lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });


        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`lang-${lang}`).classList.add('active');
        

        localStorage.setItem('vukovo-slovo-lang', lang);
    };


    document.getElementById('lang-sr').addEventListener('click', () => updateLang('sr'));
    document.getElementById('lang-en').addEventListener('click', () => updateLang('en'));


    const savedLang = localStorage.getItem('vukovo-slovo-lang');
    if (savedLang) updateLang(savedLang);


    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });


    gsap.from("#hero-content > *", {
        opacity: 0,
        y: 60,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out"
    });

    gsap.to("#hero-img", {
        scale: 1,
        duration: 2.5,
        ease: "power2.out"
    });


    gsap.utils.toArray('.reveal-up').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            },
            opacity: 0,
            y: 40,
            duration: 1,
            ease: "power2.out"
        });
    });


    gsap.from(".reveal-left", {
        scrollTrigger: {
            trigger: ".reveal-left",
            start: "top 80%",
        },
        opacity: 0,
        x: -60,
        duration: 1.2,
        ease: "power3.out"
    });

    gsap.from(".reveal-right", {
        scrollTrigger: {
            trigger: ".reveal-right",
            start: "top 80%",
        },
        opacity: 0,
        x: 60,
        duration: 1.2,
        ease: "power3.out"
    });


    document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });


    const mobileBtn = document.getElementById('mobile-menu-toggle');
    mobileBtn?.addEventListener('click', () => {

        alert(currentLang === 'sr' ? 'Navigacija: Usluge, O nama, Kontakt' : 'Navigation: Services, About Us, Contact');
    });
});
