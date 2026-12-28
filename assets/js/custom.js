jQuery(document).ready(function ($) {
    // Sticky Header Js
    jQuery(window).on('scroll', function () {
        if (jQuery(window).scrollTop() > 50) {
            jQuery('.site-header').addClass('sticky-header');
        } else {
            jQuery('.site-header').removeClass('sticky-header');
        }
    });

    // Flipping Blog Card JS
    var $section = $(document);

    // ==========================================
    // Flip Card Interaction (Click "See Key Results" to flip, Click "X" to close)
    // ==========================================
    $section.off('click.worksFlipOpen', '.media-content-card-front-btn, .js-flip-open')
        .on('click.worksFlipOpen', '.media-content-card-front-btn, .js-flip-open', function (e) {
            e.preventDefault();
            var $card = $(this).closest('.media-content-card');
            $card.addClass('is-flipped');
            $card.find('.media-content-card-inner').addClass('is-flipped');
            $(this).attr('aria-expanded', 'true');
        });

    $section.off('click.worksFlipClose', '.media-content-card-close, .js-flip-close')
        .on('click.worksFlipClose', '.media-content-card-close, .js-flip-close', function (e) {
            e.preventDefault();
            var $card = $(this).closest('.media-content-card');
            $card.removeClass('is-flipped');
            $card.find('.media-content-card-inner').removeClass('is-flipped');
            $card.find('.media-content-card-front-btn, .js-flip-open').attr('aria-expanded', 'false');
        });

    $section.off('keydown.worksFlipEsc', '.media-content-card')
        .on('keydown.worksFlipEsc', '.media-content-card', function (e) {
            if (e.key === 'Escape' || e.keyCode === 27) {
                var $card = $(this);
                if ($card.hasClass('is-flipped')) {
                    $card.removeClass('is-flipped');
                    $card.find('.media-content-card-inner').removeClass('is-flipped');
                    $card.find('.media-content-card-front-btn, .js-flip-open').attr('aria-expanded', 'false').focus();
                }
            }
        });

    // Expand profile card inline on click
    $(document).on('click', '.iq-profile-card-item', function (e) {
        if ($(e.target).closest('.js-profile-close').length) {
            return;
        }

        var $cardItem = $(this);
        if ($cardItem.hasClass('is-expanded')) {
            return;
        }

        var $wrapper = $cardItem.closest('.iq-profile-grid-wrapper');
        if (!$wrapper.length) {
            return;
        }

        $wrapper.find('.iq-profile-card-item')
            .removeClass('is-expanded')
            .find('.js-profile-expand')
            .attr('aria-expanded', 'false');

        $wrapper.addClass('has-expanded-card');
        $cardItem.addClass('is-expanded')
            .find('.js-profile-expand')
            .attr('aria-expanded', 'true');
    });

    // Close expanded profile card on X button click
    $(document).on('click', '.js-profile-close', function (e) {
        e.preventDefault();
        e.stopPropagation();

        var $cardItem = $(this).closest('.iq-profile-card-item');
        var $wrapper = $cardItem.closest('.iq-profile-grid-wrapper');

        $cardItem.removeClass('is-expanded')
            .find('.js-profile-expand')
            .attr('aria-expanded', 'false');

        $wrapper.removeClass('has-expanded-card');
    });

    // Escape key to close expanded card
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
            var $expandedItem = $('.iq-profile-card-item.is-expanded');
            if ($expandedItem.length) {
                $expandedItem.find('.js-profile-close').trigger('click');
            }
        }
    });

    // Marquee Slider: Constant linear scroll speed (160px/s) across any image count and screen size
    function updateMarqueeSpeed() {
        $('.iq-marquee').each(function () {
            var $group = $(this).find('.iq-marquee-group').first();
            var $track = $(this).find('.iq-marquee-track');
            if ($group.length && $track.length) {
                var groupWidth = $group.outerWidth(true);
                if (groupWidth > 0) {
                    var speedPxPerSec = 160;
                    var duration = (groupWidth / speedPxPerSec).toFixed(2);
                    $track.css('--marquee-duration', duration + 's');
                }
            }
        });
    }

    updateMarqueeSpeed();
    $(window).on('resize orientationchange load', updateMarqueeSpeed);

    // Select 2 - Single Select
    if ($.fn.select2 && jQuery('.js-select2-single').length) {
        jQuery('.js-select2-single').select2({
            placeholder: 'Select a service',
            allowClear: false,
            width: '100%'
        });
    }

    // IQ Video Player
    function setIqVideoState($player, isPlaying) {
        const $btn = $player.find('.iq-video-toggle');
        $player.toggleClass('is-playing', isPlaying);
        $btn.attr({
            'aria-label': isPlaying ? 'Pause video' : 'Play video',
            'aria-pressed': isPlaying ? 'true' : 'false'
        });
    }

    function toggleIqVideo($player) {
        const $video = $player.find('.iq-video-media');
        const videoEl = $video.get(0);

        if (!videoEl) return;

        if (videoEl.paused || videoEl.ended) {
            $('.iq-video-player.is-playing').not($player).each(function () {
                const otherVideo = $(this).find('.iq-video-media').get(0);
                if (otherVideo) otherVideo.pause();
                setIqVideoState($(this), false);
            });

            const playPromise = videoEl.play();
            if (playPromise !== undefined) {
                playPromise.then(function () {
                    setIqVideoState($player, true);
                }).catch(function (err) {
                    console.error('Video play failed:', err);
                    setIqVideoState($player, false);
                });
            } else {
                setIqVideoState($player, true);
            }
        } else {
            videoEl.pause();
            setIqVideoState($player, false);
        }
    }

    $(document).on('click', '[data-iq-video] .iq-video-toggle, [data-iq-video] .iq-video-media', function (e) {
        e.preventDefault();
        const $player = $(this).closest('[data-iq-video]');
        toggleIqVideo($player);
    });

    document.addEventListener('ended', function (e) {
        if (e.target && e.target.classList && e.target.classList.contains('iq-video-media')) {
            const $player = $(e.target).closest('[data-iq-video]');
            setIqVideoState($player, false);
        }
    }, true);

    // Sticky Mobile Contact Form
    var $stickyContactBtn = $('.iq-sticky-contact-btn');

    if ($stickyContactBtn.length) {
        function toggleStickyButton() {
            var scrollPos = window.scrollY || document.documentElement.scrollTop || 0;

            // Inline bottom style hatayein taaki style.css ki bottom: 24px apply ho
            $stickyContactBtn.css('bottom', '');

            if (scrollPos > 80) {
                $stickyContactBtn.addClass('is-scrolled');
            } else {
                $stickyContactBtn.removeClass('is-scrolled');
            }
        }

        $(window).on('scroll resize', toggleStickyButton);
        toggleStickyButton();
    }

    $('.iq-profile-grid-wrapper .overlay-bg').on('click', function () {
        var $parent = $(this).closest('.iq-profile-grid-wrapper');

        // Parent par class add karega
        $parent.addClass('popup-closed');

        // Open card se is-expanded hatakar popup close karega
        $parent.find('.iq-profile-card-item.is-expanded').removeClass('is-expanded');
    });

    // Sticky Rail (Scoped inside if-block so it never stops following scripts)
    const $navLinks = $(".rail-nav-link");
    const $sections = $(".sticky-rail-main .content-block[id]");

    if ($navLinks.length && $sections.length) {
        let isManualClick = false;
        let clickTimeout = null;
        let observer = null;

        function setActiveLink(hash) {
            $navLinks.removeClass("is-active");
            $navLinks.filter(`[href="${hash}"]`).addClass("is-active");
        }

        // 1. Click Handler (Desktop + Mobile Smooth Scroll with Dynamic Header Offset)
        $navLinks.on("click", function (e) {
            const targetHash = $(this).attr("href");
            const targetEl = document.querySelector(targetHash);

            if (targetEl) {
                e.preventDefault();

                // Update active link immediately
                setActiveLink(targetHash);

                // Pause scroll-spy during smooth scroll animation
                isManualClick = true;
                clearTimeout(clickTimeout);

                // Calculate dynamic header height + breathing space
                const headerHeight = $("header").outerHeight() || 80;
                const extraGap = window.innerWidth <= 767 ? 20 : 24;
                const targetPosition =
                    targetEl.getBoundingClientRect().top + window.pageYOffset - (headerHeight + extraGap);

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

                clickTimeout = setTimeout(function () {
                    isManualClick = false;
                }, 650);
            }
        });

        // 2. Desktop-Only Scroll-Spy (Disabled on Mobile <= 767px)
        function handleScrollSpy() {
            if (window.innerWidth > 767) {
                if (!observer) {
                    observer = new IntersectionObserver(
                        function (entries) {
                            if (isManualClick) return;

                            entries.forEach(function (entry) {
                                if (entry.isIntersecting) {
                                    setActiveLink(`#${entry.target.id}`);
                                }
                            });
                        },
                        { rootMargin: "-20% 0px -65% 0px" }
                    );

                    $sections.each(function () {
                        observer.observe(this);
                    });
                }
            } else if (observer) {
                observer.disconnect();
                observer = null;
            }
        }

        handleScrollSpy();
        $(window).on("resize", handleScrollSpy);
    }


    //Pillar Showcase Accordion CSS 
    $('.pillar-showcase-section').each(function() {
            const $section = $(this);
            const $items = $section.find('.pillar-accordion-item');
            const $images = $section.find('.pillar-showcase-img');

            $items.find('.pillar-accordion-trigger').on('click', function() {
                const $currentItem = $(this).closest('.pillar-accordion-item');
                const targetIndex = $currentItem.attr('data-pillar-index');

                // Update accordion items
                $items.each(function() {
                    const $el = $(this);
                    const isActive = $el.is($currentItem);
                    $el.toggleClass('is-active', isActive);
                    $el.find('.pillar-accordion-trigger').attr('aria-expanded', isActive);
                });

                // Cross-fade matching image
                $images.each(function() {
                    const $img = $(this);
                    const isMatch = $img.attr('data-pillar-img') === targetIndex;
                    $img.toggleClass('is-active', isMatch);
                });
            });
    });

    // Matrix Display Section 
    $('.matrix-display-section').each(function() {
        const $section = $(this);
        const $tabs = $section.find('.matrix-display-trigger');
        const $panels = $section.find('.matrix-display-panel');

        $tabs.on('click', function() {
            const $currentTab = $(this);
            const target = $currentTab.attr('data-matrix-target');

            $tabs.each(function() {
                const $tab = $(this);
                const isActive = $tab.is($currentTab);
                $tab.toggleClass('is-active', isActive)
                    .attr('aria-selected', isActive);
            });

            $panels.each(function() {
                const $panel = $(this);
                const isMatch = $panel.attr('data-matrix-panel') === target;
                $panel.toggleClass('is-active', isMatch)
                      .prop('hidden', !isMatch);
            });
        });
    });

    jQuery(function($) {
    $('.cluster-deck-section.is-expandable').each(function() {
        const $section = $(this);
        const $list = $section.find('.cluster-deck-list');
        const $cards = $section.find('.cluster-deck-card');

        // Open detail view on card click
        $cards.on('click', function(e) {
            if ($(e.target).closest('.cluster-deck-close').length) {
                return;
            }

            const $card = $(this);
            if ($card.hasClass('is-expanded')) {
                return;
            }

            // Card ki actual position check karein (Left / Center / Right)
            const listOffset = $list.offset().left;
            const listWidth = $list.outerWidth();
            const cardCenter = ($card.offset().left - listOffset) + ($card.outerWidth() / 2);
            const ratio = cardCenter / listWidth;

            let directionClass = 'expand-from-center';
            if (ratio < 0.35) {
                directionClass = 'expand-from-left';
            } else if (ratio > 0.65) {
                directionClass = 'expand-from-right';
            }

            // Reset & apply animation class
            $cards.removeClass('is-expanded expand-from-left expand-from-center expand-from-right')
                  .attr('aria-expanded', 'false');

            $list.addClass('has-expanded');
            $card.addClass('is-expanded ' + directionClass)
                 .attr('aria-expanded', 'true');
        });

        // Keyboard support (Enter / Space)
        $cards.on('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                $(this).trigger('click');
            }
        });

        // Close button restores all cards in the grid
        $section.on('click', '.cluster-deck-close', function(e) {
            e.stopPropagation();
            $list.removeClass('has-expanded');
            $cards.removeClass('is-expanded expand-from-left expand-from-center expand-from-right')
                  .attr('aria-expanded', 'false');
        });
    });
});

}); // <-- Properly closes Line 1 jQuery(document).ready


// Mobile Menu Js
jQuery(function ($) {
    var $header = $('.site-header');
    var $menuToggle = $('.menu-toggle');
    var $mobileNavigation = $('.mobile-navigation');
    var mobileNav = $mobileNavigation.get(0);

    if (!mobileNav) {
        return;
    }

    var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function setPanelInert(isInert) {
        if (!mobileNav) {
            return;
        }

        if (isInert) {
            mobileNav.setAttribute('inert', '');
            mobileNav.setAttribute('aria-hidden', 'true');
            mobileNav.removeAttribute('open');
            mobileNav.inert = true;
        } else {
            mobileNav.removeAttribute('inert');
            mobileNav.setAttribute('aria-hidden', 'false');
            mobileNav.setAttribute('open', '');
            mobileNav.inert = false;
        }
    }

    function setBackgroundInert(isInert) {
        if (isInert) {
            var current = mobileNav;
            while (current && current !== document.body && current.parentElement) {
                var parent = current.parentElement;
                var children = parent.children;
                for (var i = 0; i < children.length; i++) {
                    var sibling = children[i];
                    if (sibling !== current && !sibling.contains(mobileNav)) {
                        if (sibling.classList && sibling.classList.contains('overlay')) {
                            continue;
                        }
                        var tag = sibling.tagName ? sibling.tagName.toUpperCase() : '';
                        if (tag !== 'SCRIPT' && tag !== 'STYLE' && tag !== 'LINK') {
                            if (!sibling.hasAttribute('inert')) {
                                sibling.setAttribute('inert', '');
                                sibling.setAttribute('data-menu-inert', 'true');
                                sibling.inert = true;
                            }
                        }
                    }
                }
                current = parent;
            }
        } else {
            var inerted = document.querySelectorAll('[data-menu-inert="true"]');
            for (var j = 0; j < inerted.length; j++) {
                inerted[j].removeAttribute('inert');
                inerted[j].removeAttribute('data-menu-inert');
                inerted[j].inert = false;
            }
        }
    }

    function getFocusableElements() {
        if (!mobileNav) {
            return [];
        }
        return $(mobileNav)
            .find(FOCUSABLE)
            .filter(function () {
                return $(this).is(':visible') && !this.disabled && !this.hasAttribute('inert');
            })
            .toArray();
    }

    function focusCloseButton() {
        if (!mobileNav || !$header.hasClass('menu-open')) {
            return false;
        }

        var closeBtn = $mobileNavigation.find('.menu-close').get(0);
        if (closeBtn) {
            try {
                closeBtn.focus({ preventScroll: true });
            } catch (e) {
                closeBtn.focus();
            }
            if (document.activeElement === closeBtn) {
                $(closeBtn).addClass('has-focus');
                return true;
            }
        }

        if (typeof mobileNav.focus === 'function') {
            try {
                mobileNav.focus({ preventScroll: true });
            } catch (e) {
                mobileNav.focus();
            }
        }

        return document.activeElement === closeBtn || document.activeElement === mobileNav;
    }

    function openMenu() {
        if ($header.hasClass('menu-open')) {
            return;
        }

        $header.addClass('menu-open');
        $menuToggle.attr('aria-expanded', 'true');

        setPanelInert(false);
        focusCloseButton();
        setBackgroundInert(true);
        focusCloseButton();

        window.requestAnimationFrame(function () {
            if ($header.hasClass('menu-open')) {
                focusCloseButton();
            }
        });

        setTimeout(function () {
            if ($header.hasClass('menu-open')) {
                focusCloseButton();
            }
        }, 10);

        setTimeout(function () {
            if ($header.hasClass('menu-open')) {
                focusCloseButton();
            }
        }, 50);

        setTimeout(function () {
            if ($header.hasClass('menu-open')) {
                focusCloseButton();
            }
        }, 150);
    }

    function closeMenu(returnFocus) {
        if (!$header.hasClass('menu-open')) {
            return;
        }

        if (returnFocus === undefined) {
            returnFocus = true;
        }

        $header.removeClass('menu-open');
        $menuToggle.attr('aria-expanded', 'false');
        $mobileNavigation.find('.menu-close').removeClass('has-focus');

        setBackgroundInert(false);

        if (returnFocus && $menuToggle.length && $menuToggle.is(':visible')) {
            var toggleBtn = $menuToggle.get(0);
            if (toggleBtn) {
                try {
                    toggleBtn.focus({ preventScroll: true });
                } catch (e) {
                    toggleBtn.focus();
                }
                setTimeout(function () {
                    if (toggleBtn && document.activeElement !== toggleBtn && !$header.hasClass('menu-open')) {
                        try {
                            toggleBtn.focus({ preventScroll: true });
                        } catch (e) {}
                    }
                }, 10);
                setTimeout(function () {
                    if (toggleBtn && document.activeElement !== toggleBtn && !$header.hasClass('menu-open')) {
                        try {
                            toggleBtn.focus({ preventScroll: true });
                        } catch (e) {}
                    }
                }, 50);
            }
        }

        setPanelInert(true);
    }

    $menuToggle.on('click', function (event) {
        event.preventDefault();
        if ($header.hasClass('menu-open')) {
            closeMenu(true);
        } else {
            openMenu();
        }
    });

    $mobileNavigation.find('.menu-close').on('click', function (event) {
        event.preventDefault();
        closeMenu(true);
    });

    $('.overlay').on('click', function () {
        closeMenu(true);
    });

    // 1. Parent dropdown link click -> sirf sub-menu toggle ho, menu band NA ho
    $mobileNavigation.on('click', '.menu-item-has-children > a', function (event) {
        event.preventDefault();
        event.stopPropagation();

        var $parentLi = $(this).closest('.menu-item-has-children');
        $parentLi.toggleClass('is-open');
    });

    // 2. Normal link click -> menu band ho (parent dropdown link par nahi)
    $mobileNavigation.on('click', 'a', function () {
        var $link = $(this);

        if ($link.parent().hasClass('menu-item-has-children')) {
            return;
        }

        closeMenu(false);
    });

    $(document).on('click', function (event) {
        if (
            $header.hasClass('menu-open') &&
            !$(event.target).closest('.site-header, .mobile-navigation').length
        ) {
            closeMenu(true);
        }
    });

    $mobileNavigation.on('cancel', function (event) {
        event.preventDefault();
        closeMenu(true);
    });

    $(document).on('keydown', function (event) {
        if (!$header.hasClass('menu-open')) {
            return;
        }

        if (event.key === 'Escape' || event.key === 'Esc' || event.keyCode === 27) {
            event.preventDefault();
            closeMenu(true);
            return;
        }

        if (event.key === 'Tab' || event.keyCode === 9) {
            var focusable = getFocusableElements();
            if (!focusable.length) {
                event.preventDefault();
                var closeBtn = $mobileNavigation.find('.menu-close').get(0);
                if (closeBtn) {
                    closeBtn.focus({ preventScroll: true });
                }
                return;
            }

            var firstEl = focusable[0];
            var lastEl = focusable[focusable.length - 1];
            var active = document.activeElement;

            if (!$.contains(mobileNav, active) && active !== mobileNav) {
                event.preventDefault();
                (event.shiftKey ? lastEl : firstEl).focus({ preventScroll: true });
                return;
            }

            if (event.shiftKey && (active === firstEl || active === mobileNav)) {
                event.preventDefault();
                lastEl.focus({ preventScroll: true });
            } else if (!event.shiftKey && (active === lastEl || active === mobileNav)) {
                event.preventDefault();
                firstEl.focus({ preventScroll: true });
            }
        }
    });

    $(document).on('focusin', function (event) {
        if (
            $header.hasClass('menu-open') &&
            !$.contains(mobileNav, event.target) &&
            event.target !== mobileNav
        ) {
            focusCloseButton();
        }
    });

    $mobileNavigation.find('.menu-close').on('blur', function () {
        $(this).removeClass('has-focus');
    });

    $(window).on('resize', function () {
        if (window.innerWidth > 991 && $header.hasClass('menu-open')) {
            closeMenu(false);
        }
    });

    setPanelInert(true);
});


// Slider js //
document.addEventListener("DOMContentLoaded", function () {
    const sliderTrack = document.querySelector(".research-track");
    const sliderItems = document.querySelectorAll(".research-slide");
    const previousButton = document.querySelector(".research-prev");
    const nextButton = document.querySelector(".research-next");
    const paginationDots = document.querySelectorAll(".research-dot");
    const sliderArea = document.querySelector(".research-slider");

    if (!sliderTrack || !sliderItems.length || !previousButton || !nextButton || !sliderArea) {
        return;
    }

    let activeSlide = 0;
    let autoPlay;

    function showSlide(index) {
        if (index >= sliderItems.length) {
            activeSlide = 0;
        } else if (index < 0) {
            activeSlide = sliderItems.length - 1;
        } else {
            activeSlide = index;
        }

        const slideWidth = sliderItems[0].offsetWidth;
        const gap = 20;

        sliderTrack.style.transform =
            `translateX(-${activeSlide * (slideWidth + gap)}px)`;

        paginationDots.forEach(function (dot, idx) {
            dot.classList.toggle("active", idx === activeSlide);
        });
    }

    function nextSlide() {
        showSlide(activeSlide + 1);
    }

    function previousSlide() {
        showSlide(activeSlide - 1);
    }

    nextButton.addEventListener("click", function () {
        nextSlide();
        restartAutoPlay();
    });

    previousButton.addEventListener("click", function () {
        previousSlide();
        restartAutoPlay();
    });

    paginationDots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            showSlide(index);
            restartAutoPlay();
        });
    });

    function startAutoPlay() {
        autoPlay = setInterval(function () {
            nextSlide();
        }, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlay);
    }

    function restartAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    sliderArea.addEventListener("mouseenter", stopAutoPlay);
    sliderArea.addEventListener("mouseleave", startAutoPlay);

    showSlide(0);
    startAutoPlay();

    window.addEventListener("resize", function () {
        showSlide(activeSlide);
    });
});


// Our Works Filters
jQuery(function ($) {
    var $filters = $('.our-works-filters');

    if (!$filters.length) {
        return;
    }

    $filters.on('click', '[data-works-mode]', function () {
        var mode = $(this).data('works-mode');

        $filters.find('[data-works-mode]')
            .removeClass('cta-action-primary')
            .attr('aria-pressed', 'false');

        $(this)
            .addClass('cta-action-primary')
            .attr('aria-pressed', 'true');

        $filters.find('.our-works-chips').attr('hidden', true);
        $filters.find('.our-works-chips[data-works-group="' + mode + '"]').removeAttr('hidden');
    });

    $filters.on('click', '.our-works-chip', function () {
        $(this).addClass('is-active').siblings('.our-works-chip').removeClass('is-active');
    });
});


// Testimonials Slider
jQuery(document).ready(function () {
    if (jQuery.fn.slick && jQuery('.testimonial-slider').length) {
        jQuery('.testimonial-slider').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            arrows: false,
            dots: true,
            autoplay: false,
            speed: 600,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 1
                    }
                },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1
                    }
                }
            ]
        });
    }
});


// Vercel prototype motion parity.
document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.site-header');
    if (header) {
        requestAnimationFrame(function () {
            header.classList.add('is-motion-ready');
        });
    }

    const clientSection = document.querySelector('.client-section');
    if (clientSection && 'IntersectionObserver' in window) {
        const chartObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add('is-chart-visible');
                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.2,
            rootMargin: '-10% 0px -10% 0px'
        });

        chartObserver.observe(clientSection);
    } else if (clientSection) {
        clientSection.classList.add('is-chart-visible');
    }
});


// Webinar Slider
(function (window) {
    'use strict';

    function initWebinarSlider(section) {
        if (!section || section.dataset.sliderInitialized === 'true') {
            return;
        }

        var viewport = section.querySelector('[data-slider-viewport]');
        var track = section.querySelector('[data-slider-track]');
        var prevBtn = section.querySelector('[data-slider-action="prev"]');
        var nextBtn = section.querySelector('[data-slider-action="next"]');
        var pagination = section.querySelector('[data-slider-pagination]');

        if (!viewport || !track) return;

        var originalCards = Array.prototype.slice.call(
            track.querySelectorAll('[data-slider-item]:not([data-slider-clone])')
        );
        var N = originalCards.length;
        if (N === 0) return;

        section.dataset.sliderInitialized = 'true';

        var existingClones = track.querySelectorAll('[data-slider-clone]');
        existingClones.forEach(function (c) {
            c.remove();
        });

        var firstRealCard = originalCards[0];
        originalCards.forEach(function (card) {
            var cloneBefore = card.cloneNode(true);
            cloneBefore.setAttribute('data-slider-clone', 'true');
            cloneBefore.classList.remove('is-active');
            track.insertBefore(cloneBefore, firstRealCard);
        });

        originalCards.forEach(function (card) {
            var cloneAfter = card.cloneNode(true);
            cloneAfter.setAttribute('data-slider-clone', 'true');
            cloneAfter.classList.remove('is-active');
            track.appendChild(cloneAfter);
        });

        var allCards = Array.prototype.slice.call(track.querySelectorAll('[data-slider-item]'));
        var currentIndex = N;
        var isTransitioning = false;
        var startX = 0;
        var isDragging = false;

        function buildPagination() {
            if (!pagination) return;
            pagination.innerHTML = '';
            for (var i = 0; i < N; i++) {
                (function (realIndex) {
                    var dot = document.createElement('button');
                    dot.type = 'button';
                    dot.className = 'iq-pagination-dot' + (realIndex === 0 ? ' is-active' : '');
                    dot.setAttribute('data-slider-dot-index', realIndex);
                    dot.setAttribute('aria-label', 'Go to slide ' + (realIndex + 1));
                    dot.addEventListener('click', function () {
                        if (isTransitioning) return;
                        currentIndex = N + realIndex;
                        updateSlider(true);
                    });
                    pagination.appendChild(dot);
                })(i);
            }
        }

        function updateSlider(animate) {
            track.style.transition = animate
                ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none';

            var inactiveCard = track.querySelector('[data-slider-item]:not(.is-active)');
            var cardWidth = inactiveCard ? inactiveCard.offsetWidth : 297;
            var gap = parseFloat(window.getComputedStyle(track).gap) || 24;
            var moveDistance = (cardWidth + gap) * currentIndex;
            track.style.transform = 'translateX(-' + moveDistance + 'px)';

            var realActive = ((currentIndex % N) + N) % N;

            allCards.forEach(function (card, idx) {
                card.classList.toggle('is-active', idx === currentIndex);
            });

            if (pagination) {
                var dots = pagination.querySelectorAll('.iq-pagination-dot');
                dots.forEach(function (dot, i) {
                    dot.classList.toggle('is-active', i === realActive);
                });
            }

            if (prevBtn) prevBtn.disabled = false;
            if (nextBtn) nextBtn.disabled = false;
        }

        track.addEventListener('transitionend', function (e) {
            if (e.target !== track) return;
            isTransitioning = false;

            if (currentIndex >= 2 * N) {
                currentIndex = currentIndex - N;
                updateSlider(false);
            } else if (currentIndex < N) {
                currentIndex = currentIndex + N;
                updateSlider(false);
            }
        });

        allCards.forEach(function (card, idx) {
            card.addEventListener('click', function (e) {
                if (idx !== currentIndex) {
                    e.preventDefault();
                    if (isTransitioning) return;
                    isTransitioning = true;
                    currentIndex = idx;
                    updateSlider(true);
                }
            });
        });

        function slideNext() {
            if (isTransitioning) return;
            isTransitioning = true;
            currentIndex++;
            updateSlider(true);
        }

        function slidePrev() {
            if (isTransitioning) return;
            isTransitioning = true;
            currentIndex--;
            updateSlider(true);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function (e) {
                e.preventDefault();
                slideNext();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function (e) {
                e.preventDefault();
                slidePrev();
            });
        }

        viewport.addEventListener('mousedown', function (e) {
            isDragging = true;
            startX = e.pageX;
            viewport.classList.add('is-dragging');
        });

        window.addEventListener('mouseup', function (e) {
            if (!isDragging) return;
            isDragging = false;
            viewport.classList.remove('is-dragging');
            var diff = e.pageX - startX;
            if (diff < -45) slideNext();
            else if (diff > 45) slidePrev();
        });

        viewport.addEventListener('touchstart', function (e) {
            startX = e.touches[0].clientX;
        }, { passive: true });

        viewport.addEventListener('touchend', function (e) {
            var endX = e.changedTouches[0].clientX;
            var diff = endX - startX;
            if (diff < -40) slideNext();
            else if (diff > 40) slidePrev();
        }, { passive: true });

        window.addEventListener('resize', function () {
            updateSlider(false);
        });

        buildPagination();
        updateSlider(false);
    }

    function initWebinarSliders(root) {
        var scope = root || document;
        var sections = scope.querySelectorAll('[data-slider-root]');
        sections.forEach(function (sec) {
            initWebinarSlider(sec);
        });
    }

    window.iQuantiInitWebinarSliders = initWebinarSliders;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            initWebinarSliders(document);
        });
    } else {
        initWebinarSliders(document);
    }
})(window);


// Sticky Contact Form JS
(function (window, document) {
    'use strict';

    var MQ = '(min-width: 1024px)';
    var TOP_GAP = 24;
    var BOTTOM_GAP = 0;
    var END_CLASS = 'sticky-contact-end';
    var HEADER_MOTION_MS = 350;
    var PAST_FIRST_SECTION_CLASS = 'is-passed-first-section';
    var PAST_HERO_CLASS = 'is-passed-hero';

    function initStickyContactForm(form) {
        if (!form || form.getAttribute('data-sticky-contact-init') === 'true') {
            return;
        }

        form.setAttribute('data-sticky-contact-init', 'true');

        var innerForm = form.matches('form') ? form : form.querySelector('form, .contact-form');
        var footer = document.querySelector('.site-footer');
        var header = document.querySelector('.site-header');
        var media = window.matchMedia(MQ);
        var slot = document.createElement('div');
        slot.className = 'sticky-contact-form-slot';
        slot.setAttribute('aria-hidden', 'true');
        form.parentNode.insertBefore(slot, form);

        var metrics = {
            top: 0,
            left: 0,
            width: 0,
            height: 0
        };
        var ticking = false;
        var headerMotionUntil = 0;
        var headerMotionRaf = 0;
        var lenisBound = false;

        function clearPinned() {
            form.classList.remove('is-sticky-fixed', 'is-sticky-bottom', PAST_FIRST_SECTION_CLASS, PAST_HERO_CLASS);
            if (innerForm && innerForm !== form) {
                innerForm.classList.remove(PAST_FIRST_SECTION_CLASS, PAST_HERO_CLASS);
            }
            form.style.position = '';
            form.style.top = '';
            form.style.left = '';
            form.style.width = '';
            form.style.marginLeft = '';
            form.style.maxHeight = '';
            slot.style.display = '';
            slot.style.height = '';
            slot.style.width = '';
        }

        function headerOffset() {
            if (!header) {
                header = document.querySelector('.site-header');
            }
            if (!header) {
                return TOP_GAP;
            }

            if (
                header.classList.contains('header-hidden') &&
                performance.now() >= headerMotionUntil
            ) {
                return TOP_GAP;
            }

            var bottom = Math.ceil(header.getBoundingClientRect().bottom);
            if (bottom <= 0) {
                return TOP_GAP;
            }

            return bottom + 12;
        }

        function boundaryStopY(el, formHeight, scrollY, useBottom, gap) {
            if (!el) {
                return Number.POSITIVE_INFINITY;
            }
            var rect = el.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0 && rect.bottom === 0 && rect.top === 0) {
                return Number.POSITIVE_INFINITY;
            }
            var edgeY = useBottom
                ? rect.bottom + scrollY
                : rect.top + scrollY;
            return edgeY - formHeight - gap;
        }

        function resolveStopY(formHeight, scrollY, startY) {
            var stopY = Number.POSITIVE_INFINITY;
            var customSel = form.getAttribute('data-sticky-end');

            if (customSel) {
                try {
                    var customEl = document.querySelector(customSel);
                    var candidate = boundaryStopY(
                        customEl,
                        formHeight,
                        scrollY,
                        true,
                        BOTTOM_GAP
                    );
                    if (candidate !== Number.POSITIVE_INFINITY && candidate > startY) {
                        stopY = Math.min(stopY, candidate);
                    }
                } catch (err) {
                    // Invalid selector
                }
            }

            var endNodes = document.querySelectorAll('.' + END_CLASS);
            for (var i = 0; i < endNodes.length; i++) {
                var candidateEnd = boundaryStopY(
                    endNodes[i],
                    formHeight,
                    scrollY,
                    true,
                    BOTTOM_GAP
                );
                if (candidateEnd !== Number.POSITIVE_INFINITY && candidateEnd > startY) {
                    stopY = Math.min(stopY, candidateEnd);
                }
            }

            var candidateFooter = boundaryStopY(
                footer,
                formHeight,
                scrollY,
                false,
                TOP_GAP
            );
            if (candidateFooter !== Number.POSITIVE_INFINITY && candidateFooter > startY) {
                stopY = Math.min(stopY, candidateFooter);
            }

            return stopY;
        }

        function measure() {
            clearPinned();
            if (!media.matches) {
                return;
            }

            var rect = form.getBoundingClientRect();
            metrics.top = rect.top + window.pageYOffset;
            metrics.left = rect.left + window.pageXOffset;
            metrics.width = rect.width;
            metrics.height = rect.height;
        }

        function update() {
            if (!media.matches) {
                clearPinned();
                return;
            }

            var scrollY = window.pageYOffset;
            if (
                window.iquantiLenis &&
                typeof window.iquantiLenis.scroll === 'number'
            ) {
                scrollY = Math.max(0, window.iquantiLenis.scroll);
            }

            var topOffset = headerOffset();
            var start = metrics.top - topOffset;

            if (scrollY < start) {
                clearPinned();
                return;
            }

            slot.style.display = 'block';
            slot.style.height = metrics.height + 'px';
            slot.style.width = metrics.width + 'px';

            var firstSection = form.closest('.iq-split-hero-section, .iq-contact-section') || form.closest('section');
            var nextSection = document.querySelector('.iq-contact-content-section') || (firstSection ? firstSection.nextElementSibling : null);
            var hasLeftFirstSection = false;

            if (nextSection) {
                var nextRect = nextSection.getBoundingClientRect();
                if (nextRect.top <= topOffset + 60) {
                    hasLeftFirstSection = true;
                }
            } else if (firstSection) {
                var firstRect = firstSection.getBoundingClientRect();
                if (firstRect.bottom <= topOffset + (metrics.height / 2)) {
                    hasLeftFirstSection = true;
                }
            }

            if (hasLeftFirstSection) {
                form.classList.add(PAST_FIRST_SECTION_CLASS, PAST_HERO_CLASS);
                if (innerForm && innerForm !== form) {
                    innerForm.classList.add(PAST_FIRST_SECTION_CLASS, PAST_HERO_CLASS);
                }
            } else {
                form.classList.remove(PAST_FIRST_SECTION_CLASS, PAST_HERO_CLASS);
                if (innerForm && innerForm !== form) {
                    innerForm.classList.remove(PAST_FIRST_SECTION_CLASS, PAST_HERO_CLASS);
                }
            }

            form.classList.add('is-sticky-fixed');
            form.style.position = 'fixed';
            form.style.left = metrics.left + 'px';
            form.style.width = metrics.width + 'px';
            form.style.marginLeft = '0';
            form.style.maxHeight =
                'calc(100vh - ' + (topOffset + TOP_GAP) + 'px)';

            var formHeight = form.getBoundingClientRect().height || metrics.height;
            var stopY = resolveStopY(formHeight, scrollY, start);

            if (scrollY + topOffset >= stopY) {
                form.classList.add('is-sticky-bottom');
                form.style.top = (stopY - scrollY) + 'px';
            } else {
                form.classList.remove('is-sticky-bottom');
                form.style.top = topOffset + 'px';
            }
        }

        function requestUpdate() {
            if (ticking) {
                return;
            }
            ticking = true;
            window.requestAnimationFrame(function () {
                ticking = false;
                update();
            });
        }

        function followHeaderMotion() {
            headerMotionUntil = performance.now() + HEADER_MOTION_MS;
            if (headerMotionRaf) {
                return;
            }

            function tick() {
                update();
                if (performance.now() < headerMotionUntil) {
                    headerMotionRaf = window.requestAnimationFrame(tick);
                } else {
                    headerMotionRaf = 0;
                    update();
                }
            }

            headerMotionRaf = window.requestAnimationFrame(tick);
        }

        function onResize() {
            measure();
            update();
        }

        function onHeaderClassChange() {
            followHeaderMotion();
        }

        function bindLenisScroll() {
            if (
                lenisBound ||
                !window.iquantiLenis ||
                typeof window.iquantiLenis.on !== 'function'
            ) {
                return !!lenisBound;
            }
            window.iquantiLenis.on('scroll', requestUpdate);
            lenisBound = true;
            return true;
        }

        function watchLenis() {
            if (bindLenisScroll()) {
                return;
            }

            document.addEventListener('iquanti:lenisready', function onReady() {
                document.removeEventListener('iquanti:lenisready', onReady);
                bindLenisScroll();
            });
        }

        measure();
        update();
        watchLenis();

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', onResize);
        if (typeof media.addEventListener === 'function') {
            media.addEventListener('change', onResize);
        } else if (typeof media.addListener === 'function') {
            media.addListener(onResize);
        }

        if (header && typeof window.MutationObserver === 'function') {
            var observer = new window.MutationObserver(onHeaderClassChange);
            observer.observe(header, {
                attributes: true,
                attributeFilter: ['class']
            });
        }
    }

    function boot() {
        var forms = document.querySelectorAll('.sticky-contact-form');
        for (var i = 0; i < forms.length; i++) {
            initStickyContactForm(forms[i]);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})(window, document);


// Sticky Mobile Contact Form (Works on Real Mobile + DevTools 100% Zoom)
jQuery(function ($) {
    var $stickyContactBtn = $('.iq-sticky-contact-btn');

    if ($stickyContactBtn.length) {
        function updateStickyButton() {
            var scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

            // 1. Scroll threshold check
            if (scrollPos > 80) {
                $stickyContactBtn.addClass('is-scrolled');
            } else {
                $stickyContactBtn.removeClass('is-scrolled');
            }

            // 2. Visible viewport ke bottom par pin rakhein (DevTools 100% zoom / mobile address bar fix)
            if (window.visualViewport) {
                var vv = window.visualViewport;
                var layoutHeight = document.documentElement.clientHeight;
                var hiddenBottom = layoutHeight - (vv.height + vv.offsetTop);

                // Agar viewport ka niche wala hissa monitor se kat raha hai, toh button ko upar shift karein
                var bottomOffset = Math.max(20, hiddenBottom + 20);
                $stickyContactBtn.css('bottom', bottomOffset + 'px');
            }
        }

        $(window).on('scroll resize', updateStickyButton);

        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', updateStickyButton);
            window.visualViewport.addEventListener('scroll', updateStickyButton);
        }

        updateStickyButton();
    }
});


// IQ Switcherbar / Faceted Deck Tabs JS
jQuery(function ($) {
    $('[data-faceted-deck]').each(function () {
        const $section = $(this);
        const $triggers = $section.find('.iq-switcher-bar-trigger');
        const $panels = $section.find('.iq-triple-grid');

        $triggers.off('click.iqFacetedTabs').on('click.iqFacetedTabs', function (e) {
            e.preventDefault();

            const $clicked = $(this);
            const targetId = $clicked.attr('data-tab-target');

            if (!targetId) return;

            // Update active button state & ARIA attributes
            $triggers
                .removeClass('is-selected')
                .attr('aria-selected', 'false');

            $clicked
                .addClass('is-selected')
                .attr('aria-selected', 'true');

            // Show matching panel and hide others
            $panels.each(function () {
                const $panel = $(this);
                const isMatch = $panel.attr('id') === targetId;
                $panel.prop('hidden', !isMatch);
            });

            // Refresh AOS animations if AOS is loaded on the page
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        });
    });
});