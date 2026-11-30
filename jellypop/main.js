// Jellypop page scripts (shared by the Indonesian and English pages)
document.addEventListener('DOMContentLoaded', function () {

    // 1. Hero background slideshow (slides 2–4 load only after the page is ready)
    var slides = document.querySelectorAll('.slide');
    window.addEventListener('load', function () {
        slides.forEach(function (s) { s.classList.remove('lazy'); });
    });
    var currentSlide = 0;
    if (slides.length > 1) {
        setInterval(function () {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 3500);
    }

    // 2. Booth slider
    var track = document.querySelector('.booth-track');
    var boothSlides = document.querySelectorAll('.booth-slide');
    var dots = document.querySelectorAll('.dot');
    var prevBtn = document.querySelector('.prev-btn');
    var nextBtn = document.querySelector('.next-btn');
    var currentBooth = 0;

    function setDot(index) {
        dots.forEach(function (d) { d.classList.remove('active'); });
        if (dots[index]) dots[index].classList.add('active');
    }
    function goTo(index) {
        index = Math.max(0, Math.min(index, boothSlides.length - 1));
        currentBooth = index;
        track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
        setDot(index);
    }
    if (track) {
        if (prevBtn) prevBtn.addEventListener('click', function () { goTo(currentBooth - 1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { goTo(currentBooth + 1); });
        dots.forEach(function (dot, i) { dot.addEventListener('click', function () { goTo(i); }); });
        track.addEventListener('scroll', function () {
            currentBooth = Math.round(track.scrollLeft / track.offsetWidth);
            setDot(currentBooth);
        });
    }

    // 3. Count every WhatsApp click as a lead in Google Analytics (GA4 event: generate_lead)
    document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
        link.addEventListener('click', function () {
            if (typeof gtag === 'function') {
                gtag('event', 'generate_lead', {
                    method: 'WhatsApp',
                    package: link.dataset.package || 'other',
                    language: document.documentElement.lang
                });
            }
        });
    });
});
