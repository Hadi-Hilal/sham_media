/*
 Bridge between Inertia/Vue page navigation and legacy jQuery theme scripts (public/site/js/main.js).
 This exposes window.siteThemeInit(), which can be safely called multiple times
 (initial page load and after each Inertia navigation) to (re)bind interactive UI behaviors.
*/

if (typeof window !== 'undefined') {
  window.siteThemeInit = function siteThemeInit() {
    console.log('🚀 siteThemeInit called');
    try {
      const $ = window.jQuery || window.$;
      if (!$) {
        console.warn('⚠️ jQuery not available yet');
        return; // jQuery not loaded yet
      }
      console.log('✅ jQuery is available');

      // 1) Mobile menu (meanmenu)
      try {
        const $mobileMenu = $('#mobile-menu');
        // If meanmenu already rendered, remove generated markup to avoid duplicates
        $('.mean-bar').remove();
        if ($mobileMenu.length && typeof $mobileMenu.meanmenu === 'function') {
          $mobileMenu.meanmenu({
            meanMenuContainer: '.mobile-menu',
            meanScreenWidth: '991',
            meanExpand: ['<i class="fa-regular fa-angle-right"></i>'],
          });
        }
      } catch (e) { /* swallow */ }

      // 2) Offcanvas toggles (namespaced to avoid duplicate handlers)
      try {
        console.log('🔍 theme-bridge: Setting up offcanvas close handlers');
        $('.offcanvas__close, .offcanvas__overlay')
          .off('click.themeBridge')
          .on('click.themeBridge', function (e) {
            console.log('🎯 jQuery: Close handler fired', e.target);
            e.preventDefault();
            e.stopPropagation();
            $('.offcanvas__area').removeClass('info-open');
            $('.offcanvas__overlay').removeClass('overlay-open');
            $('.offcanvas__overlay-white').removeClass('overlay-open');
          });
        console.log('✅ theme-bridge: Offcanvas close handlers attached');

        $(window)
          .off('scroll.themeBridge')
          .on('scroll.themeBridge', function () {
            if ($('body').scrollTop() > 0 || $('html').scrollTop() > 0) {
              $('.offcanvas__area').removeClass('info-open');
              $('.offcanvas__overlay').removeClass('overlay-open');
            }
          });

        // Use event delegation to handle clicks on sidebar toggle and its children
        const $sidebarToggle = $('.sidebar__toggle');
        console.log('🔍 theme-bridge: sidebar__toggle elements found:', $sidebarToggle.length);
        
        $(document)
          .off('click.themeBridge', '.sidebar__toggle, .sidebar__toggle *')
          .on('click.themeBridge', '.sidebar__toggle, .sidebar__toggle *', function (e) {
            console.log('🎯 jQuery click handler fired on sidebar__toggle', e);
            e.preventDefault();
            e.stopPropagation();
            const $offcanvasArea = $('.offcanvas__area');
            const $offcanvasOverlay = $('.offcanvas__overlay');
            const $offcanvasOverlayWhite = $('.offcanvas__overlay-white');
            console.log('🔍 jQuery offcanvas elements:', {
              area: $offcanvasArea.length,
              overlay: $offcanvasOverlay.length,
              overlayWhite: $offcanvasOverlayWhite.length
            });
            if ($offcanvasArea.length && $offcanvasOverlay.length) {
              $offcanvasArea.addClass('info-open');
              $offcanvasOverlay.addClass('overlay-open');
              if ($offcanvasOverlayWhite.length) {
                $offcanvasOverlayWhite.addClass('overlay-open');
              }
              console.log('✅ jQuery: Classes added to offcanvas elements');
            } else {
              console.error('❌ jQuery: Offcanvas elements not found');
            }
          });
        console.log('✅ theme-bridge: jQuery click handler attached');
      } catch (e) { 
        if (console && console.warn) console.warn('Offcanvas toggle setup error:', e);
      }

      // 3) Sticky header
      try {
        $(window)
          .off('scroll.stickyBridge')
          .on('scroll.stickyBridge', function () {
            const scrollTop = $(this).scrollTop();
            if (scrollTop > 250) {
              $('#header-sticky').addClass('rs-sticky');
            } else {
              $('#header-sticky').removeClass('rs-sticky');
            }
          })
          .triggerHandler('scroll');

        // Ensure Digimax navbar sticks and stays visible on scroll
        $(window)
          .off('scroll.navbarStickyBridge')
          .on('scroll.navbarStickyBridge', function () {
            const scrollTop = $(this).scrollTop();
            const $navbar = $('.navbar');
            const $ctaBtn = $('.navbar .navbar-nav.action .btn');

            if (scrollTop > 100) {
              $navbar.addClass('navbar-sticky');
              $navbar.removeClass('hide');
              $ctaBtn.addClass('btn-bordered').removeClass('btn-bordered-white');
            } else {
              $navbar.removeClass('navbar-sticky');
              $ctaBtn.removeClass('btn-bordered').addClass('btn-bordered-white');
            }
          })
          .triggerHandler('scroll');
      } catch (e) { /* swallow */ }

      // 4) Popup search
      try {
        $('#popup-search-box').removeClass('toggled');
        $('.dl-search-icon')
          .off('click.themeBridge')
          .on('click.themeBridge', function (e) {
            e.stopPropagation();
            $('#popup-search-box').toggleClass('toggled');
            $('#popup-search').trigger('focus');
          });
        $('#popup-search-box input')
          .off('click.themeBridge')
          .on('click.themeBridge', function (e) { e.stopPropagation(); });
        $('#popup-search-box, body')
          .off('click.themeBridge')
          .on('click.themeBridge', function () { $('#popup-search-box').removeClass('toggled'); });
      } catch (e) { /* swallow */ }

      // 5) Back to top progress/button
      try {
        var progressPath = document.querySelector('.backtotop-wrap path');
        if (progressPath) {
          var pathLength = progressPath.getTotalLength();
          progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
          progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
          progressPath.style.strokeDashoffset = pathLength;
          progressPath.getBoundingClientRect();
          progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';

          const updateProgress = function () {
            var scroll = $(window).scrollTop();
            var height = $(document).height() - $(window).height();
            var progress = pathLength - (scroll * pathLength) / height;
            progressPath.style.strokeDashoffset = progress;
          };
          $(window).off('scroll.backtopBridge').on('scroll.backtopBridge', updateProgress);
          updateProgress();
        }
        var offset = 150, duration = 550;
        $(window).off('scroll.backtopToggleBridge').on('scroll.backtopToggleBridge', function () {
          if ($(this).scrollTop() > offset) {
            $('.backtotop-wrap').addClass('active-progress');
          } else {
            $('.backtotop-wrap').removeClass('active-progress');
          }
        });
        $('.backtotop-wrap').off('click.backtopBridge').on('click.backtopBridge', function (event) {
          event.preventDefault();
          $('html, body').animate({ scrollTop: 0 }, duration);
          return false;
        });
      } catch (e) { /* swallow */ }

      // 6) Nice select (only when not initialized yet)
      try {
        const $selects = $('.lan-select select, .nice-select-select select');
        if ($selects.length && typeof $selects.niceSelect === 'function') {
          $selects.each(function () {
            const $sel = $(this);
            // If already transformed, skip (plugin adds a sibling .nice-select)
            if ($sel.next('.nice-select').length === 0) {
              $sel.niceSelect();
            }
          });
        }
        
        // Special handling for shop sort select
        const $shopSort = $('#shop-sort-select');
        if ($shopSort.length) {
          // Remove existing nice-select wrapper if any
          $shopSort.next('.nice-select').remove();
          if (typeof $shopSort.niceSelect === 'function') {
            $shopSort.niceSelect();
            // The nice-select plugin triggers change on the original select
            // So the Vue @change handler should still work
          }
        }
      } catch (e) { /* swallow */ }

      // 7) WOW animations
      try {
        if (window.WOW) {
          const wow = new window.WOW({ boxClass: 'wow', animateClass: 'animated', offset: 0, mobile: false, live: true });
          wow.init();
        }
      } catch (e) { /* swallow */ }

      // 7.1) AOS animations (refresh for dynamically-rendered content)
      try {
        if (window.AOS && typeof window.AOS.init === 'function') {
          window.AOS.init();
          if (typeof window.AOS.refreshHard === 'function') {
            window.AOS.refreshHard();
          } else if (typeof window.AOS.refresh === 'function') {
            window.AOS.refresh();
          }
        }
      } catch (e) { /* swallow */ }

      // 8) Banner Swiper (idempotent)
      try {
        const el = document.querySelector('.banner_parallax-slider');
        if (el && window.Swiper && !el.swiper) {
          const opts = {
            speed: 2000,
            autoplay: { delay: 5000 },
            parallax: true,
            loop: true,
            navigation: { nextEl: '.banner__button-prev', prevEl: '.banner__button-next' },
            on: {
              init: function () {
                var swiper = this;
                for (var i = 0; i < swiper.slides.length; i++) {
                  $(swiper.slides[i]).find('.banner__thumb-bg').attr({ 'data-swiper-parallax': 0.75 * swiper.width });
                }
              },
              resize: function () { this.update(); },
            },
          };
          // eslint-disable-next-line no-new
          new window.Swiper(el, opts);
        }
      } catch (e) { /* swallow */ }
    } catch (err) {
      if (console && console.warn) console.warn('siteThemeInit failed:', err);
    }
  };
}
