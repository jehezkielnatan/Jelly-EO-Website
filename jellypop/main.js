// Jellypop page scripts (shared by the Indonesian and English pages)
document.addEventListener('DOMContentLoaded', function () {

    // 1. Hero slideshow — photos 2–4 load only after the page is ready
    var slides = document.querySelectorAll('.slide');
    window.addEventListener('load', function () {
        slides.forEach(function (s) { s.classList.remove('lazy'); });
    });
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cur = 0;
    if (slides.length > 1 && !reduce) {
        setInterval(function () {
            slides[cur].classList.remove('on');
            cur = (cur + 1) % slides.length;
            slides[cur].classList.add('on');
        }, 4000);
    }

    // 2. Price tabs (on phones; desktops show all three side by side)
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    function select(tab) {
        tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute('aria-selected', on);
            t.tabIndex = on ? 0 : -1;
            document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
    }
    tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { select(tab); });
        tab.addEventListener('keydown', function (e) {
            var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
            if (!d) return;
            var next = tabs[(i + d + tabs.length) % tabs.length];
            select(next); next.focus();
        });
    });

    // 3. Testimonial arrows
    var quotes = document.getElementById('quotes');
    document.querySelectorAll('.scroll-btns button').forEach(function (b) {
        b.addEventListener('click', function () {
            var card = quotes.querySelector('.quote');
            var step = card ? card.offsetWidth + 16 : 300;
            quotes.scrollBy({ left: step * Number(b.dataset.dir), behavior: 'smooth' });
        });
    });

    // 4. Booth units carousel (swipe, arrows, dots, keyboard)
    var booth = document.getElementById('booth');
    if (booth) {
        var units = booth.querySelectorAll('img');
        var dots = document.querySelectorAll('.booth-dots button');
        var prev = document.querySelector('.booth-nav.prev');
        var next = document.querySelector('.booth-nav.next');
        var at = function () { return Math.round(booth.scrollLeft / booth.clientWidth); };
        var go = function (i) {
            i = Math.max(0, Math.min(i, units.length - 1));
            booth.scrollTo({ left: i * booth.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
        };
        var paint = function () {
            var i = at();
            dots.forEach(function (d, k) { d.classList.toggle('on', k === i); d.setAttribute('aria-current', k === i); });
            prev.disabled = i === 0; next.disabled = i === units.length - 1;
        };
        prev.addEventListener('click', function () { go(at() - 1); });
        next.addEventListener('click', function () { go(at() + 1); });
        dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });
        booth.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') { e.preventDefault(); go(at() + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); go(at() - 1); }
        });
        booth.addEventListener('scroll', function () { window.requestAnimationFrame(paint); });
        paint();
    }

    // 5. Video testimonials in a pop-up player
    var modal = document.getElementById('vid-modal');
    if (modal && typeof modal.showModal === 'function') {
        var vid = modal.querySelector('video');
        document.querySelectorAll('.play').forEach(function (b) {
            b.addEventListener('click', function () {
                vid.poster = b.dataset.poster || '';
                vid.src = b.dataset.video;
                modal.showModal();
                var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
                if (typeof gtag === 'function') gtag('event', 'video_play', { video: b.dataset.video });
            });
        });
        modal.querySelector('.vid-close').addEventListener('click', function () { modal.close(); });
        modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
        modal.addEventListener('close', function () { vid.pause(); vid.removeAttribute('src'); vid.load(); });
    } else {
        document.querySelectorAll('.play').forEach(function (b) {
            b.addEventListener('click', function () { window.location.href = b.dataset.video; });
        });
    }

    // 6. Count every WhatsApp click as a lead in Google Analytics (GA4: generate_lead)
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
