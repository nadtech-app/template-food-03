var nkPageInits = [],
    nkPageCleanups = [];
function nk_register_page(fn){
    nkPageInits.push(fn);
}
function nk_on_leave(fn){
    nkPageCleanups.push(fn);
}
jQuery(document).ready(function(){
    storesFunction();
    pricingFunction();
    menuControl();
    nk_smooth_scroll();
    nk_policy_tabs();
    nk_menu_touch_submenu();
    nk_home_pricing_tabs();
    nk_load_more_guard();
    nk_copy_link();
    nk_back_to_top();
    nk_intro_popup();
    AOSInit();
    nk_barba_init();
    nk_page_init(document);
})
function nk_page_init(root){
    FancyboxInit();
    NKcustomSelect(root);
    swiperInit();
    contactGoogleMapInit();
    nk_lenis_scrolltrigger();
    nk_partner_horizontal_scroll();
    nk_scroll_reveal('.brand-sec-4, .product-sec-1, .home-sec-7');
    nk_marquee('.nk-marquee');
    nk_home_hero();
    nk_home_stores();
    nk_home_explore_hover();
    nk_home_logo_ring();
    nkPageInits.forEach(function(fn){
        fn(root);
    });
    menuSyncHeight();
    nk_menu_scrollspy();
}
function menuSyncHeight(){
    if(screen.width > 767 && jQuery('section.menu-page').length){
        jQuery('.menu-list .item').each(function(){
            var id = jQuery(this).attr('id');
            var contentHeight = jQuery(this).outerHeight();
            var imageHeight = jQuery('#image-' + id).outerHeight();

            jQuery(this).outerHeight(Math.max(contentHeight, imageHeight));
            jQuery('#image-' + id).outerHeight(Math.max(contentHeight, imageHeight));
        })
    }
}
function nk_page_destroy(container){
    nkPageCleanups.splice(0).forEach(function(fn){
        try { fn(); } catch(err){}
    });
    jQuery(container).find('.swiper-initialized').each(function(){
        if(this.swiper) this.swiper.destroy(true, true);
    });
    if(window.Flatsome) Flatsome.detach(container);
}
function menuControl(){
    jQuery(document).on('click', '.click-toggle-menu', function(){
        jQuery('#site-menu').toggleClass('active');
    })
    jQuery('#site-menu .page-main-menu > ul > li.menu-item-has-children').click( function(e){
        if(jQuery(e.target).closest('.sub-menu').length) return;
        e.preventDefault();
        if(jQuery(this).hasClass('is-active')){
            jQuery(this).removeClass('is-active');
            jQuery(this).children('ul').slideUp();
        }
        else{
            jQuery('#site-menu .page-main-menu > ul > li.menu-item-has-children.is-active ul').slideUp();
            jQuery('#site-menu .page-main-menu > ul > li.menu-item-has-children').removeClass('is-active');
            jQuery(this).addClass('is-active');
            jQuery(this).children('ul').slideDown();
        }
    })
}
function swiperInit(){
    if(typeof Swiper === 'undefined') return;
    var relatedPosts = new Swiper('.related-posts-swiper', {
        slidesPerView: 3,
        speed: 800,
        navigation: {
            nextEl: '.related-posts .next',
            prevEl: '.related-posts .prev',
        },
        pagination: {
            el: '.related-posts .swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            992: {
                slidesPerView: 3,
            },
            300: {
                slidesPerView: 2
            },
        },
    })
    if(jQuery('.magazine-gallery-2').length){
        jQuery('.magazine-gallery-2').each(function(){
            var thisSection = jQuery(this).closest('section');

            new Swiper(this, {
                slidesPerView: 1,
                speed: 800,
                loop: true,
                initialSlide: 1,
                navigation: {
                    nextEl: thisSection.find('.next')[0],
                    prevEl: thisSection.find('.prev')[0],
                }
            })
        })
    }
}
function storesFunction(){
    jQuery(document).on('mouseenter', '.store-item', function(){
        jQuery(this).find('.show-when-hover').stop(true).slideDown();
    }).on('mouseleave', '.store-item', function(){
        jQuery(this).find('.show-when-hover').stop(true).slideUp();
    })

    jQuery(document).on('change', '.stores-filter select[name="area"]', function(){
        var form = jQuery(this).closest('.stores-filter'),
            provinces = form.data('provinces') || {},
            provinceSelect = form.find('select[name="province"]'),
            children = provinces[jQuery(this).val()] || [];

        provinceSelect.find('option').not(':first').remove();
        jQuery.each(children, function(i, child){
            jQuery('<option />', {value: child.slug, text: child.name}).appendTo(provinceSelect);
        })
        provinceSelect.val('all');
        NKcustomSelectRebuild(provinceSelect);
    })
}
function NKcustomSelect(root) {
    jQuery('select.custom-sl', root || document).each(function () {
        if(jQuery(this).parent('div.select').length) return;
        NKcustomSelectBuild(jQuery(this));
    });
    if(NKcustomSelect.bound) return;
    NKcustomSelect.bound = true;
    jQuery(document).click(function () {
        jQuery('div.select-styled').removeClass('active')
        jQuery('ul.select-options').slideUp()
    })
}
function NKcustomSelectRebuild($this) {
    $this.siblings('div.select-styled, ul.select-options').remove();
    $this.unwrap('div.select');
    NKcustomSelectBuild($this);
}
function NKcustomSelectBuild($this) {
    var numberOfOptions = $this.children('option').length
    $this.addClass('select-hidden')
    var val = $this.val();
    $this.wrap('<div class="select"></div>')
    $this.after('<div class="select-styled"><span></span></div>')
    $this.hide();
    var $styledSelect = $this.next('div.select-styled')
    var $list = jQuery('<ul />', {'class': 'select-options'}).insertAfter($styledSelect)
    $styledSelect.children("span").text($this.children('option:selected').text());
    for (var i = 0; i < numberOfOptions; i++) {
        var active = (val == $this.children('option').eq(i).val()) ? 'active' : '';
        jQuery('<li />', {
            text: $this.children('option').eq(i).text(),
            rel: $this.children('option').eq(i).val(),
            crclass: $this.children('option').eq(i).attr('class'),
            'data-class-section': $this.children('option').eq(i).attr('data-class-section'),
            class: active,
        }).appendTo($list)
    }
    var $listItems = $list.children('li')
    $styledSelect.click(function (e) {
        e.stopPropagation()
        jQuery('div.select-styled.active').not(this).each(function () {
            jQuery(this).removeClass('active').next('ul.select-options').slideUp()
        })
        jQuery(this).toggleClass('active').next('ul.select-options').slideToggle()
    })
    $listItems.click(function (e) {
        $listItems.removeClass("active")
        jQuery(this).addClass("active")
        e.stopPropagation();
        $styledSelect.children("span").text(jQuery(this).text()).removeClass('active');
        $this.val(jQuery(this).attr('rel'));
        $this.trigger('change');
        $list.slideUp();
    })
    $list.hide();
}
function tt_translate_text(text){
    if( translateText[text] && translateText[text] != undefined ){
        return translateText[text];
    }
    return text;
}
function FancyboxInit(){
    if(typeof Fancybox === 'undefined' || FancyboxInit.bound) return;
    FancyboxInit.bound = true;
    Fancybox.bind('[data-fancybox]', {});
}
function AOSInit(){
    if(typeof AOS === 'undefined') return;
    AOS.init({
        disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
        startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
        initClassName: 'aos-init', // class applied after initialization
        animatedClassName: 'aos-animate', // class applied on animation
        useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
        disableMutationObserver: false, // disables automatic mutations' detections (advanced)
        debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
        throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)


        // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
        once: false,
        offset: 150, // offset (in px) from the original trigger point
        delay: 300, // values from 0 to 3000, with step 50ms
        duration: 1400, // values from 0 to 3000, with step 50ms
        easing: 'ease-out-back', // default easing for AOS animations
        mirror: false, // whether elements should animate out while scrolling past them
        anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation
    });
}
function contactMapInit(){
    var mapEl = jQuery('.contact-sec-2 #map');
    if(!mapEl.length || typeof L === 'undefined') return;

    var list = jQuery('.contact-sec-2 .list'),
        zoom = 16,
        key = mapEl.data('key'),
        map = L.map(mapEl[0]),
        markers = L.layerGroup().addTo(map);

    if(key){
        // MapTiler 512px tiles: 4x fewer requests than 256px
        L.tileLayer(`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${key}`, {
            tileSize: 512,
            zoomOffset: -1,
            minZoom: 1,
            maxZoom: 19,
            crossOrigin: true,
            attribution: '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>',
        }).addTo(map);

        // Logo is required by MapTiler free plan
        var logo = L.control({position: 'bottomleft'});
        logo.onAdd = function(){
            var el = L.DomUtil.create('div', 'maptiler-logo');
            el.innerHTML = '<a href="https://www.maptiler.com" target="_blank"><img src="https://api.maptiler.com/resources/logo.svg" alt="MapTiler logo"></a>';
            return el;
        };
        logo.addTo(map);
    }
    else{
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);
    }

    // Only stores currently in the list are pinned
    function renderMarkers(){
        markers.clearLayers();
        list.find('.item[data-lat]').each(function(){
            var item = jQuery(this);
            L.marker([item.data('lat'), item.data('lng')]).addTo(markers)
            .bindPopup(item.find('template.map-popup-html').html())
            .on('click', function(){
                activateStore(item, true);
                list.stop().animate({scrollTop: item.offset().top - list.offset().top + list.scrollTop()}, 400);
            });
        });
    }
    function activateStore(item, animate){
        list.find('.item').removeClass('active');
        item.addClass('active');
        if(item.data('lat') === undefined) return;

        // setView only animates when the target is near the current view, otherwise jumps.
        // flyTo was loading tiles at every zoom level in between (200+ requests per click)
        map.setView([item.data('lat'), item.data('lng')], zoom, animate ? {} : {animate: false});
    }

    renderMarkers();
    if(list.find('.item').length){
        activateStore(list.find('.item').first(), false);
    }

    jQuery(document).on('click.nkContact', '.contact-sec-2 .list .item', function(){
        map.closePopup();
        activateStore(jQuery(this), true);
    })
    // List re-rendered by the stores filter (ajax.js)
    jQuery(document).on('stores:updated.nkContact', function(e, grid){
        if(!grid.is(list)) return;
        renderMarkers();
        if(list.find('.item').length){
            activateStore(list.find('.item').first(), true);
        }
    })
    nk_on_leave(function(){
        jQuery(document).off('.nkContact');
        map.remove();
    });
}
function pricingFunction(){
    // Branch in col-left -> show its prices in col-right
    jQuery(document).on('click', '.pricing-card .branches .item', function(){
        var thisItem = jQuery(this);
        thisItem.addClass('active').siblings('.item').removeClass('active');
        jQuery('.pricing-card .col-right .store-price').removeClass('active');
        jQuery('.pricing-card .col-right .store-' + thisItem.data('id')).addClass('active');
    })
}
function nk_partner_horizontal_scroll(){
    if(!jQuery('.partner-sec-3 .scroll-section').length) return;
    if(typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    var section = jQuery('.partner-sec-3')[0],
        scroller = jQuery('.partner-sec-3 .scroll-section')[0],
        track = jQuery('.partner-sec-3 .scroll-section > .flex-box')[0];

    function distance(){
        return Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    }

    function headerHeight(){
        var header = jQuery('#header .header-wrapper');
        return header.length ? header.outerHeight() : 0;
    }

    var wrap = jQuery(section).closest('.partner-sec-3-wrap'),
        bgImage = wrap.length ? getComputedStyle(wrap[0]).backgroundImage : 'none',
        bgSize = null;

    function fitSectionHeight(){

        section.style.minHeight = (window.innerHeight - headerHeight()) + 'px';
    }
    function splitBackground(){
        if(!wrap.length || !bgSize) return;
        var logos = wrap.find('.partners-logo-sec'),
            secH = section.offsetHeight,
            totalH = secH + (logos.length ? logos.outerHeight() : 0),
            W = wrap[0].clientWidth,
            scale = Math.max(W / bgSize.w, totalH / bgSize.h),
            bw = bgSize.w * scale,
            bh = bgSize.h * scale;
        wrap[0].style.setProperty('--nk-bg-img', bgImage);
        wrap[0].style.setProperty('--nk-bg-w', bw + 'px');
        wrap[0].style.setProperty('--nk-bg-h', bh + 'px');
        wrap[0].style.setProperty('--nk-bg-x', ((W - bw) / 2) + 'px');
        wrap[0].style.setProperty('--nk-bg-y', ((totalH - bh) / 2) + 'px');
        wrap[0].style.setProperty('--nk-sec-h', secH + 'px');
        wrap.addClass('nk-bg-split');
    }
    function clearBackground(){
        wrap.removeClass('nk-bg-split');
        section.style.minHeight = '';
    }

    var urlMatch = /url\(["']?([^"')]+)["']?\)/.exec(bgImage);
    if(urlMatch){
        var probe = new Image();
        probe.onload = function(){
            bgSize = { w: probe.naturalWidth, h: probe.naturalHeight };
            if(window.matchMedia('(min-width: 1200px)').matches) splitBackground();
        };
        probe.src = urlMatch[1];
    }

    var mm = gsap.matchMedia();
    nk_on_leave(function(){
        mm.revert();
    });
    mm.add('(min-width: 1200px)', function(){
        fitSectionHeight();
        gsap.to(track, {
            x: function(){ return -distance(); },
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: function(){ return 'top ' + headerHeight() + 'px'; },
                end: function(){ return '+=' + distance(); },
                pin: true,
                scrub: true,
                invalidateOnRefresh: true,
                onRefreshInit: fitSectionHeight,
                onRefresh: splitBackground,
            },
        });
        splitBackground();
        return function(){
            clearBackground();
        };
    });
}
function nk_scroll_reveal(selector){
    var sections = jQuery(selector);
    if(!sections.length) return;

    if(!('IntersectionObserver' in window)){
        sections.addClass('is-active');
        return;
    }
    var limit = 0.4,
        thresholds = [];
    if(jQuery('.product-sec-1').length){
        limit = 0.9;
    }
    for(var i = 0; i <= 20; i++){
        thresholds.push(i / 20);
    }
    var observer = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){

            var base = Math.min(entry.boundingClientRect.height, window.innerHeight),
                ratio = base > 0 ? entry.intersectionRect.height / base : 0;
            if(ratio >= limit){
                jQuery(entry.target).addClass('is-active');
            }
            else if(entry.boundingClientRect.top > 0){
                jQuery(entry.target).removeClass('is-active');
            }
        });
    }, { threshold: thresholds });
    sections.each(function(){
        observer.observe(this);
    });
    nk_on_leave(function(){
        observer.disconnect();
    });
}
function nk_marquee(selector){
    jQuery(selector).each(function(){
        var marquee = jQuery(this),
            track = marquee.find('.marquee-track'),
            items = track.children();
        if(items.length < 2) return;

        var speed = 48,
            reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            setWidth = 0,
            x = 0,
            hovering = false,
            dragging = false,
            dragStartX = 0,
            dragStartPos = 0,
            lastTime = null,
            alive = true;

        function rootSize(){
            return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        }

        function measure(){
            var gap = parseFloat(track.css('column-gap')) || 0;
            setWidth = 0;
            items.each(function(){
                setWidth += jQuery(this).outerWidth() + gap;
            });
        }

        function fill(){
            track.children('.is-clone').remove();
            measure();
            var copies = Math.max(1, Math.ceil(marquee.outerWidth() / Math.max(setWidth, 1)) + 1);
            for(var i = 0; i < copies; i++){
                items.clone().addClass('is-clone').attr('aria-hidden', 'true').appendTo(track);
            }
        }

        function wrap(){
            if(setWidth <= 0) return;
            x = x % setWidth;
            if(x > 0) x -= setWidth;
        }
        function render(){
            track.css('transform', 'translate3d(' + x + 'px, 0, 0)');
        }
        function tick(time){
            if(!alive) return;
            if(lastTime !== null && !hovering && !dragging && !reduceMotion){
                var dt = Math.min(time - lastTime, 100) / 1000;
                x -= speed * (rootSize() / 19.2) * dt;
                wrap();
                render();
            }
            lastTime = time;
            requestAnimationFrame(tick);
        }

        fill();
        x = -11.51 * rootSize();
        wrap();
        render();
        requestAnimationFrame(tick);

        if(marquee.data('pause-hover')){
            marquee.on('mouseenter', function(){ hovering = true; });
            marquee.on('mouseleave', function(){ hovering = false; });
        }

        marquee.on('pointerdown', function(e){
            if(e.pointerType === 'mouse' && e.button !== 0) return;
            dragging = true;
            dragStartX = e.clientX;
            dragStartPos = x;
            marquee.addClass('is-dragging');
            this.setPointerCapture(e.pointerId);
        });
        marquee.on('pointermove', function(e){
            if(!dragging) return;
            x = dragStartPos + (e.clientX - dragStartX);
            wrap();
            render();
        });
        marquee.on('pointerup pointercancel', function(e){
            if(!dragging) return;
            dragging = false;
            marquee.removeClass('is-dragging');
            if(this.hasPointerCapture(e.pointerId)) this.releasePointerCapture(e.pointerId);
        });

        var resizeTimer;
        jQuery(window).on('resize.nkMarquee', function(){
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function(){
                fill();
                wrap();
                render();
            }, 200);
        });
        nk_on_leave(function(){
            alive = false;
            clearTimeout(resizeTimer);
            jQuery(window).off('resize.nkMarquee');
        });
    });
}
function nk_policy_tabs(){
    jQuery(document).on('click', '.policy-sec-3 .policy-tabs a[data-tab]', function(e){
        e.preventDefault();
        var link = jQuery(this),
            section = link.closest('.policy-sec-3'),
            tab = link.data('tab');
        if(link.hasClass('active')) return;

        section.find('.policy-tabs a[data-tab]').removeClass('active').attr('aria-selected', 'false');
        link.addClass('active').attr('aria-selected', 'true');
        section.find('.program-panel').removeClass('active');
        section.find('.program-panel[data-tab="' + tab + '"]').addClass('active');
    });
}
function nk_menu_touch_submenu(){
    var selector = '#site-menu .page-main-menu > ul > li.menu-item-has-children';
    if(!jQuery(selector).length) return;

    jQuery(document).on('touchstart', selector + ' > a', function(){
        var item = jQuery(this).parent();
        item.data('nk-was-open', item.hasClass('is-active'));
    });
    jQuery(document).on('click', selector + ' > a', function(e){
        if(!window.matchMedia('(hover: none)').matches) return;
        var item = jQuery(this).parent();
        if(!item.data('nk-was-open')){
            e.preventDefault();
            item.addClass('is-active').children('ul').stop(true).slideDown();
            item.data('nk-was-open', true);
        }
    });
}
function nk_home_hero(){
    var el = document.querySelector('.home-hero-swiper');
    if(!el || typeof Swiper === 'undefined') return;

    var delay = 5000;
    function handleSlide(swiper){
        jQuery(el).find('video').each(function(){ this.pause(); });
        var slide = swiper.slides[swiper.activeIndex],
            video = slide ? slide.querySelector('video') : null;
        if(video){
            swiper.autoplay.stop();
            video.currentTime = 0;
            var play = video.play();
            if(play && play.catch){

                play.catch(function(){ swiper.autoplay.start(); });
            }
        }
        else if(!swiper.autoplay.running){
            swiper.autoplay.start();
        }
    }
    var single = jQuery(el).find('.swiper-slide').length < 2;
    var swiper = new Swiper(el, {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 1000,
        rewind: true,
        allowTouchMove: !single,
        autoplay: single ? false : { delay: delay, disableOnInteraction: false },
        on: {
            init: function(){ handleSlide(this); },
            slideChange: function(){ handleSlide(this); }
        }
    });
    jQuery(el).find('video').on('ended', function(){
        if(single){
            this.currentTime = 0;
            this.play();
            return;
        }
        swiper.slideNext();
    });
}
function nk_home_stores(){
    var el = document.querySelector('.home-stores-swiper');
    if(!el || typeof Swiper === 'undefined') return;

    var section = jQuery(el).closest('section'),
        wrapper = jQuery(el).children('.swiper-wrapper'),
        originals = wrapper.children('.swiper-slide'),
        canLoop = originals.length > 1;

    if(canLoop){
        var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            gap = window.innerWidth >= 1200 ? 62 * rem / 19.2 : (window.innerWidth >= 768 ? 40 : 20),
            slideW = (originals.first().outerWidth() || 300) + gap,
            visible = Math.ceil(Math.max(el.clientWidth, window.innerWidth) / slideW) + 1,
            need = visible * 2 + 1;
        while(wrapper.children('.swiper-slide').length < need){
            originals.clone().addClass('is-clone').appendTo(wrapper);
        }
    }

    new Swiper(el, {
        slidesPerView: 'auto',
        centeredSlides: true,
        loop: canLoop,
        speed: 800,
        spaceBetween: 20,
        navigation: {
            nextEl: section.find('.slider-arrows .next')[0],
            prevEl: section.find('.slider-arrows .prev')[0],
        },
        breakpoints: {
            768: { spaceBetween: 40 },
            1200: { spaceBetween: 30 * (parseFloat(getComputedStyle(document.documentElement).fontSize) / 19.2) }
        }
    });
}
function nk_home_explore_hover(){
    var section = jQuery('.home-sec-3');
    if(!section.length) return;

    function show(key){
        var target = section.find('.bg-item[data-bg="' + key + '"]');
        if(!target.length) target = section.find('.bg-item[data-bg="default"]');
        section.find('.bg-item').not(target).removeClass('active');
        target.addClass('active');
    }
    section.on('mouseenter', '.nav-item', function(){
        jQuery(this).addClass('is-hover').siblings('.nav-item').removeClass('is-hover');
        show(jQuery(this).data('bg'));
    });
    section.on('mouseleave', '.col-right', function(){
        section.find('.nav-item').removeClass('is-hover');
        show('default');
    });
}
function nk_home_pricing_tabs(){
    jQuery(document).on('click', '.home-sec-5 .home-area-tabs a[data-area]', function(e){
        e.preventDefault();
        var link = jQuery(this),
            section = link.closest('.home-sec-5'),
            area = link.data('area');
        if(link.hasClass('active')) return;

        section.find('.home-area-tabs a[data-area]').removeClass('active');
        link.addClass('active');
        var list = section.find('.branches').removeClass('active').filter('[data-area="' + area + '"]').addClass('active');

        list.find('.item').first().trigger('click');
    });
}
function nk_load_more_guard(){
    document.addEventListener('click', function(e){
        var el = e.target.closest ? e.target.closest('div.btn-load-more, .load-more-search') : null;
        if(!el) return;

        var btn = jQuery(el),
            now = Date.now(),
            last = btn.data('nk-clicked') || 0,
            page = parseInt(btn.data('page'), 10),
            max = parseInt(btn.data('max'), 10),

            done = btn.hasClass('load-more-search') ? page > max : page >= max;

        if(btn.hasClass('btn-loading') || now - last < 800 || (!isNaN(page) && !isNaN(max) && done)){
            e.preventDefault();
            e.stopImmediatePropagation();
            return;
        }
        btn.data('nk-clicked', now);
    }, true);
}
function nk_copy_link(){
    function label(key, fallback){
        return (typeof translateText !== 'undefined' && translateText[key]) ? translateText[key] : fallback;
    }
    function done(btn){
        var copied = label('Copied', 'Copied'),
            original = btn.attr('aria-label');
        btn.addClass('is-copied').attr({ 'aria-label': copied, 'title': copied });
        clearTimeout(btn.data('nk-copy-timer'));
        btn.data('nk-copy-timer', setTimeout(function(){
            btn.removeClass('is-copied').attr({ 'aria-label': original, 'title': original });
        }, 2000));
    }
    function fallbackCopy(text){
        var input = jQuery('<textarea readonly>').val(text).css({ position: 'fixed', top: 0, left: '-9999px' }).appendTo('body');
        input[0].select();
        try { document.execCommand('copy'); } catch(err){}
        input.remove();
    }
    jQuery(document).on('click', '.click-copy', function(){
        var btn = jQuery(this),
            text = btn.data('copy') || location.href;
        if(navigator.clipboard && window.isSecureContext){
            navigator.clipboard.writeText(text).then(function(){ done(btn); }, function(){ fallbackCopy(text); done(btn); });
        }
        else{
            fallbackCopy(text);
            done(btn);
        }
    });

    jQuery(document).on('keydown', '.click-copy', function(e){
        if(e.key === 'Enter' || e.key === ' '){
            e.preventDefault();
            jQuery(this).trigger('click');
        }
    });
}
function nk_back_to_top(){
    var btn = jQuery('.nk-back-to-top'),
        ticking = false;
    if(!btn.length) return;
    function toggle(){
        btn.toggleClass('is-show', window.scrollY > window.innerHeight / 2);
        ticking = false;
    }
    toggle();
    window.addEventListener('scroll', function(){
        if(!ticking){
            ticking = true;
            requestAnimationFrame(toggle);
        }
    }, { passive: true });

    jQuery(document).on('click', '.nk-back-to-top', function(e){
        e.preventDefault();
        if(window.nkLenis){
            window.nkLenis.scrollTo(0);
            return;
        }
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
}

function nk_smooth_scroll(){
    if(typeof Lenis === 'undefined') return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var lenis = new Lenis({
            autoRaf: true,
            lerp: 0.08,
            wheelMultiplier: 0.85,
            allowNestedScroll: true,
            prevent: function(node){
                return !!(node.closest && node.closest('.fancybox__container, .leaflet-container, .gm-style'));
            },
        });
    window.nkLenis = lenis;

    var menu = document.getElementById('site-menu');
    if(menu){
        new MutationObserver(function(){
            if(menu.classList.contains('active')) lenis.stop();
            else lenis.start();
        }).observe(menu, { attributes: true, attributeFilter: ['class'] });
    }
}
function nk_lenis_scrolltrigger(){
    var lenis = window.nkLenis;
    if(!lenis || lenis.nkScrollTrigger || typeof ScrollTrigger === 'undefined') return;
    lenis.nkScrollTrigger = true;
    lenis.on('scroll', ScrollTrigger.update);
    ScrollTrigger.addEventListener('refresh', function(){
        lenis.resize();
    });
}

function nk_barba_init(){
    if(typeof barba === 'undefined') return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        duration = reduce ? 0 : 350,
        exclude = (typeof nk !== 'undefined' && nk.barba_exclude) ? nk.barba_exclude : [],
        langHomes = (typeof nk !== 'undefined' && nk.lang_homes) ? nk.lang_homes : {},
        headSelector = 'meta[name="description"], meta[name="robots"], link[rel="canonical"], meta[property^="og:"], meta[property^="article:"], meta[name^="twitter:"], link[rel="alternate"][hreflang], script[type="application/ld+json"]';

    function path(url){
        var u = new URL(url, location.href);
        return u.pathname.replace(/\/+$/, '');
    }
    function langOf(url){
        var found = null, length = 0;
        Object.keys(langHomes).forEach(function(lang){
            var home = langHomes[lang];
            if(url.indexOf(home) === 0 && home.length > length){
                found = lang;
                length = home.length;
            }
        });
        return found;
    }
    function fade(el, from, to){
        if(!duration || !el.animate) return Promise.resolve();
        var animation = el.animate([{ opacity: from }, { opacity: to }], { duration: duration, easing: 'ease', fill: 'forwards' });
        return Promise.race([
            animation.finished,
            new Promise(function(resolve){ setTimeout(resolve, duration + 150); })
        ]);
    }
    function syncHead(doc){
        document.title = doc.title;
        jQuery(document.head).find(headSelector).remove();
        jQuery(doc.head).find(headSelector).each(function(){
            document.head.appendChild(document.importNode(this, true));
        });
    }
    function syncLayout(doc){
        document.body.className = doc.body.className;
        ['header', 'main'].forEach(function(id){
            var next = doc.getElementById(id), current = document.getElementById(id);
            if(next && current) current.className = next.className;
        });
        var nextLang = doc.querySelectorAll('.language-switcher-items');
        document.querySelectorAll('.language-switcher-items').forEach(function(el, i){
            if(nextLang[i]) el.innerHTML = nextLang[i].innerHTML;
        });
        document.querySelectorAll('li[id^="menu-item-"]').forEach(function(li){
            var next = doc.getElementById(li.id);
            if(!next) return;
            var open = li.classList.contains('is-active');
            li.className = next.className;
            if(open) li.classList.add('is-active');
        });
    }
    function loadAssets(doc){
        var queue = Promise.resolve();
        doc.querySelectorAll('link[rel="stylesheet"][id], style[id], script[id]').forEach(function(node){
            if(document.getElementById(node.id)) return;
            if(node.tagName === 'SCRIPT' && node.type && !/javascript|module/.test(node.type)) return;
            if(node.tagName !== 'SCRIPT'){
                document.head.appendChild(document.importNode(node, true));
                return;
            }
            queue = queue.then(function(){
                return new Promise(function(resolve){
                    var script = document.createElement('script');
                    script.id = node.id;
                    if(node.src){
                        script.src = node.src;
                        script.onload = script.onerror = function(){ resolve(); };
                        document.body.appendChild(script);
                    }
                    else{
                        script.textContent = node.textContent;
                        document.body.appendChild(script);
                        resolve();
                    }
                });
            });
        });
        return queue;
    }
    function scrollTop(url){
        var hash = new URL(url, location.href).hash,
            target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null,
            top = target ? target.getBoundingClientRect().top + window.scrollY : 0;
        if(window.nkLenis){
            window.nkLenis.resize();
            window.nkLenis.scrollTo(top, { immediate: true, force: true });
        }
        window.scrollTo(0, top);
        // Sync ScrollTrigger's cached scroll, otherwise refresh() restores the previous page's position
        if(typeof ScrollTrigger !== 'undefined') ScrollTrigger.getScrollFunc(window)(top);
    }

    barba.init({
        timeout: 10000,
        prevent: function(data){
            var el = data.el, href = data.href;
            if(data.event && data.event.defaultPrevented) return true;
            if(el.closest('#wpadminbar, .language-switcher-items, [data-fancybox], .no-barba') || el.hasAttribute('hreflang')) return true;
            if(/\/wp-(admin|login)|\.(pdf|jpe?g|png|gif|webp|svg|zip|rar|docx?|xlsx?|mp4|mp3)(\?|$)/i.test(href)) return true;
            if(typeof nk !== 'undefined' && nk.lang && langOf(href) && langOf(href) !== nk.lang) return true;
            var url = new URL(href, location.href);
            if(url.hash && url.pathname === location.pathname && url.search === location.search) return true;
            return exclude.some(function(item){
                return path(item) === path(href);
            });
        },
        transitions: [{
            name: 'nk-fade',
            leave: function(data){
                jQuery('#site-menu').removeClass('active');
                return fade(data.current.container, 1, 0).then(function(){
                    nk_page_destroy(data.current.container);
                    data.current.container.remove();
                });
            },
            beforeEnter: function(data){
                var doc = new DOMParser().parseFromString(data.next.html, 'text/html');
                data.next.container.style.opacity = 0;
                syncHead(doc);
                syncLayout(doc);
                return loadAssets(doc).then(function(){
                    scrollTop(data.next.url.href);
                });
            },
            enter: function(data){
                nk_page_init(data.next.container);
                if(window.Flatsome) Flatsome.attach(data.next.container);
                if(window.wpcf7 && wpcf7.init){
                    data.next.container.querySelectorAll('.wpcf7 > form').forEach(function(form){
                        wpcf7.init(form);
                    });
                }
                return fade(data.next.container, 0, 1).then(function(){
                    data.next.container.style.opacity = '';
                    data.next.container.getAnimations && data.next.container.getAnimations().forEach(function(a){ a.cancel(); });
                });
            },
            after: function(data){
                if(typeof AOS !== 'undefined') AOS.refreshHard();
                if(typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
                if(window.nkLenis) window.nkLenis.resize();
            }
        }]
    });
}

function nk_menu_scrollspy(){
    var links = jQuery('.menu-page .sticky-menu a[href^="#"]');
    if(!links.length) return;

    var offset = 100,
        desktop = window.matchMedia('(min-width: 768px)'),
        ticking = false;
    if(screen.witdth < 768){
        offset = 80;
    }

    function target(link){
        var id = (link.getAttribute('href') || '').slice(1);
        return id ? document.getElementById(id) : null;
    }
    function update(){
        ticking = false;
        if(!desktop.matches) return;
        var pos = window.scrollY + offset + 1;
        links.each(function(){
            var item = target(this);
            if(!item) return;
            var top = item.getBoundingClientRect().top + window.scrollY,
                bottom = top + item.offsetHeight;
            jQuery(this).toggleClass('active', pos >= top && pos < bottom);
        });
    }
    function onScroll(){
        if(ticking) return;
        ticking = true;
        requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    jQuery(document).on('click.nkMenuSpy', '.menu-page .sticky-menu a[href^="#"]', function(e){
        // if(!desktop.matches) return;
        var item = target(this);
        if(!item) return;
        e.preventDefault();
        var top = item.getBoundingClientRect().top + window.scrollY - offset;
        if(window.nkLenis){
            window.nkLenis.scrollTo(top);
        }
        else{
            window.scrollTo({ top: top, behavior: 'smooth' });
        }
    });
    update();

    nk_on_leave(function(){
        window.removeEventListener('scroll', onScroll);
        jQuery(document).off('.nkMenuSpy');
    });
}

function nk_home_logo_ring(){
    var logo = document.querySelector('.home-sec-2 .sec-logo'),
        img = logo ? logo.querySelector('img') : null;
    if(!img || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    var ns = 'http://www.w3.org/2000/svg',
        svg = document.createElementNS(ns, 'svg'),
        circle = document.createElementNS(ns, 'circle');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;transform:rotate(-90deg);';
    circle.setAttribute('cx', '50');
    circle.setAttribute('cy', '50');
    circle.setAttribute('r', '50');
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', '#C9A24B');
    circle.setAttribute('pathLength', '100');
    svg.appendChild(circle);
    logo.style.position = 'relative';
    logo.appendChild(svg);

    // 1px on screen: the viewBox is 100 units wide
    function strokeWidth(){
        circle.setAttribute('stroke-width', 100 / Math.max(logo.offsetWidth, 1));
    }
    strokeWidth();
    jQuery(window).on('resize.nkLogoRing', strokeWidth);

    var ctx = gsap.context(function(){
        // Two arcs drawn together: 0 -> 180deg and 180 -> 360deg
        gsap.set(circle, { strokeDasharray: '0 50' });
        gsap.set(img, { scale: 0, transformOrigin: '50% 50%' });
        gsap.timeline({
            scrollTrigger: {
                trigger: logo,
                start: 'top 75%',
                end: 'center 50%',
                scrub: true,
            },
        })
        .fromTo(circle, { strokeDasharray: '0 50' }, { strokeDasharray: '50 0', ease: 'none', duration: 0.5 })
        .fromTo(img, { scale: 0 }, { scale: 1, ease: 'none', duration: 1, transformOrigin: '50% 50%' }, 'zoom')
        .to(svg, { autoAlpha: 0, ease: 'none', duration: 0.2 }, 'zoom+=0.8');
    });

    nk_on_leave(function(){
        jQuery(window).off('resize.nkLogoRing');
        ctx.revert();
        svg.remove();
        logo.style.position = '';
    });
}

function contactGoogleMapInit(){
    var mapEl = jQuery('.contact-sec-2 #map'),
        key = mapEl.data('google-key');
    if(!mapEl.length || !key) return;

    function start(){
        if(!mapEl[0].isConnected) return;

        var list = jQuery('.contact-sec-2 .list'),
            zoom = 16,
            map = new google.maps.Map(mapEl[0], {
                center: { lat: 16.0544, lng: 108.2022 },
                zoom: 5,
                gestureHandling: 'greedy',
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
            }),
            info = new google.maps.InfoWindow(),
            markers = [];

        // Only stores currently in the list are pinned
        function renderMarkers(){
            markers.forEach(function(marker){ marker.setMap(null); });
            markers = [];
            list.find('.item[data-lat]').each(function(){
                var item = jQuery(this),
                    marker = new google.maps.Marker({
                        position: { lat: parseFloat(item.data('lat')), lng: parseFloat(item.data('lng')) },
                        map: map,
                    });
                marker.addListener('click', function(){
                    info.setContent(item.find('template.map-popup-html').html());
                    info.open({ anchor: marker, map: map });
                    activateStore(item, true);
                    list.stop().animate({scrollTop: item.offset().top - list.offset().top + list.scrollTop()}, 400);
                });
                markers.push(marker);
            });
        }
        function activateStore(item, animate){
            list.find('.item').removeClass('active');
            item.addClass('active');
            if(item.data('lat') === undefined) return;

            var position = { lat: parseFloat(item.data('lat')), lng: parseFloat(item.data('lng')) };
            map.setZoom(zoom);
            if(animate){
                map.panTo(position);
            }
            else{
                map.setCenter(position);
            }
        }

        renderMarkers();
        if(list.find('.item').length){
            activateStore(list.find('.item').first(), false);
        }

        jQuery(document).on('click.nkContact', '.contact-sec-2 .list .item', function(){
            info.close();
            activateStore(jQuery(this), true);
        })
        // List re-rendered by the stores filter (ajax.js)
        jQuery(document).on('stores:updated.nkContact', function(e, grid){
            if(!grid.is(list)) return;
            info.close();
            renderMarkers();
            if(list.find('.item').length){
                activateStore(list.find('.item').first(), true);
            }
        })
        nk_on_leave(function(){
            jQuery(document).off('.nkContact');
            info.close();
            markers.forEach(function(marker){ marker.setMap(null); });
        });
    }

    if(window.google && google.maps && google.maps.Map){
        start();
        return;
    }
    window.nkGoogleMapReady = start;
    if(document.getElementById('nk-google-map-api')) return;

    var lang = (typeof nk !== 'undefined' && nk.lang) ? nk.lang : 'vi',
        script = document.createElement('script');
    script.id = 'nk-google-map-api';
    script.async = true;
    script.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(key) + '&language=' + lang + '&region=VN&loading=async&callback=nkGoogleMapReady';
    document.head.appendChild(script);
}

function nk_intro_popup(){
    var popup = jQuery('.nk-intro-popup'),
        key = 'nkIntroPopup';
    if(!popup.length) return;
    try {
        if(sessionStorage.getItem(key)) return;
    } catch(err){}

    function open(){
        try { sessionStorage.setItem(key, '1'); } catch(err){}
        popup.prop('hidden', false);
        popup[0].offsetWidth;
        popup.addClass('is-open');
        if(window.nkLenis) window.nkLenis.stop();
        popup.find('.popup-close').trigger('focus');
        jQuery(document).on('keydown.nkIntro', function(e){
            if(e.key === 'Escape') close();
        });
    }
    function close(){
        popup.removeClass('is-open');
        if(window.nkLenis) window.nkLenis.start();
        jQuery(document).off('keydown.nkIntro');
        setTimeout(function(){ popup.prop('hidden', true); }, 400);
    }

    popup.on('click', '.popup-close, .popup-link', close);
    popup.on('click', function(e){
        if(e.target === this) close();
    });

    // Wait for the home page loader to finish
    var delay = document.querySelector('.load_home_page') ? 2000 : 500;
    if(document.readyState === 'complete'){
        setTimeout(open, delay);
    }
    else{
        window.addEventListener('load', function(){ setTimeout(open, delay); });
    }
}

