import { useSSRContext, ref, computed, onMounted, nextTick, onUnmounted, unref, withCtx, createVNode, createTextVNode, toDisplayString, mergeProps, openBlock, createBlock, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, vModelText, watch, vModelSelect, onBeforeUnmount, withKeys, reactive, resolveComponent, vModelCheckbox, createSSRApp, h } from "vue";
import { ssrRenderStyle, ssrRenderAttr, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderList, ssrRenderSlot, ssrRenderAttrs, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { usePage, router, Link, Head, useForm, createInertiaApp } from "@inertiajs/vue3";
import createServer from "@inertiajs/vue3/server";
import { renderToString } from "@vue/server-renderer";
const COOKIE_CONSENT_KEY = "cookie_consent_status";
const _sfc_main$p = {
  __name: "App",
  __ssrInlineRender: true,
  setup(__props) {
    const showCookieBanner = ref(false);
    const showScrollTop = ref(false);
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const settings = computed(() => page.props.settings);
    const storage_path = computed(() => page.props.storage_path);
    const locale = computed(() => page.props.locale);
    const seo = computed(() => page.props.seo);
    const servicesList = computed(() => page.props.servicesList || []);
    const auth = computed(() => page.props.auth);
    const pages = computed(() => page.props.pages || []);
    const footerServices = computed(() => servicesList.value.slice(0, 5));
    const footerPages = computed(() => pages.value.slice(0, 5));
    const searchQuery = ref("");
    const whatsappLink = computed(() => {
      var _a;
      const value = (_a = settings.value) == null ? void 0 : _a.whatsapp;
      if (!value) {
        return "#";
      }
      const digits = String(value).replace(/\D/g, "");
      return digits ? `https://wa.me/${digits}` : "#";
    });
    const getServiceUrl = (service) => {
      if (!service || !service.slug) {
        return route("services.index");
      }
      try {
        return route("services.index", { category: service.slug });
      } catch (e) {
        return route("services.index");
      }
    };
    const isActive = (routeName) => {
      return route().current(routeName);
    };
    const initCookieBanner = () => {
      if (typeof window === "undefined") return;
      try {
        const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
        showCookieBanner.value = stored !== "accepted";
      } catch (e) {
        showCookieBanner.value = true;
      }
    };
    const closeSearchModal = () => {
      if (typeof window === "undefined") return;
      try {
        if (window.$) {
          window.$("#search").modal("hide");
        }
      } catch (e) {
      }
      const body = document.body;
      if (body) {
        body.classList.remove("modal-open");
        body.style.removeProperty("overflow");
        body.style.removeProperty("padding-right");
      }
      if (document.documentElement) {
        document.documentElement.style.removeProperty("overflow");
      }
      document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
    };
    const closeMenuModal = () => {
      if (typeof window === "undefined") return;
      try {
        if (window.$) {
          window.$("#menu").modal("hide");
        }
      } catch (e) {
      }
      const body = document.body;
      if (body) {
        body.classList.remove("modal-open");
        body.style.removeProperty("overflow");
        body.style.removeProperty("padding-right");
      }
      if (document.documentElement) {
        document.documentElement.style.removeProperty("overflow");
      }
      document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
    };
    const handleScroll = () => {
      if (typeof window === "undefined") return;
      const offset = 300;
      showScrollTop.value = window.scrollY > offset;
    };
    onMounted(async () => {
      const preloader = document.getElementById("preloader");
      if (preloader) {
        preloader.style.display = "none";
      }
      initCookieBanner();
      try {
        const params = new URLSearchParams(window.location.search);
        searchQuery.value = params.get("search") || "";
      } catch (e) {
        searchQuery.value = "";
      }
      await nextTick();
      router.on("start", () => {
        closeSearchModal();
        closeMenuModal();
      });
      router.on("finish", () => {
        closeSearchModal();
        closeMenuModal();
      });
      const initScrollToTop = () => {
        if (typeof window !== "undefined") {
          handleScroll();
          window.addEventListener("scroll", handleScroll);
        }
      };
      initScrollToTop();
      router.on("success", () => {
        if (typeof window !== "undefined") {
          handleScroll();
        }
      });
    });
    onUnmounted(() => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleScroll);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<!--[--><div id="scrollUp" title="Scroll To Top" style="${ssrRenderStyle({ display: showScrollTop.value ? "block" : "none" })}"><i class="fas fa-arrow-up"></i></div>`);
      if (whatsappLink.value !== "#") {
        _push(`<a class="whatsapp-float"${ssrRenderAttr("href", whatsappLink.value)} target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<header id="header"><nav class="navbar navbar-expand"><div class="container-fluid px-3 header">`);
      _push(ssrRenderComponent(unref(Link), {
        class: "navbar-brand",
        href: _ctx.route("home")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img class="navbar-brand-regular logo"${ssrRenderAttr("src", storage_path.value + settings.value.white_logo)} alt="white logo"${_scopeId}><img class="navbar-brand-sticky logo"${ssrRenderAttr("src", storage_path.value + settings.value.dark_logo)} alt="dark logo"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                class: "navbar-brand-regular logo",
                src: storage_path.value + settings.value.white_logo,
                alt: "white logo"
              }, null, 8, ["src"]),
              createVNode("img", {
                class: "navbar-brand-sticky logo",
                src: storage_path.value + settings.value.dark_logo,
                alt: "dark logo"
              }, null, 8, ["src"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="ml-auto"></div><ul class="navbar-nav items"><li class="${ssrRenderClass([{ active: isActive("home") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Home"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Home")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("about-us") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("about-us"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("About Us"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("About Us")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("services.index") || isActive("services.show") }, "nav-item dropdown"])}"><a class="nav-link" href="#">${ssrInterpolate(trans("Our Services"))} <i class="fas fa-angle-down ml-1"></i></a><ul class="dropdown-menu"><!--[-->`);
      ssrRenderList(servicesList.value, (service) => {
        _push(`<li class="nav-item">`);
        _push(ssrRenderComponent(unref(Link), {
          href: getServiceUrl(service),
          class: "nav-link",
          onClick: closeMenuModal
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(service.title[locale.value] || service.title)}`);
            } else {
              return [
                createTextVNode(toDisplayString(service.title[locale.value] || service.title), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--><li class="nav-item">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("services.index"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("View All Services"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("View All Services")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></li><li class="${ssrRenderClass([{ active: isActive("projects.index") || isActive("projects.show") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("projects.index"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Our Projects"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Our Projects")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("blogs.index") || isActive("blogs.show") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("blogs.index"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Blogs"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Blogs")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("contact-us") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("contact-us"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Contact Us"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Contact Us")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([pages.value.length === 0 ? "d-none" : "", "nav-item dropdown"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: pages.value.length ? _ctx.route("page.view", pages.value[0].slug) : "#",
        class: "nav-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Pages"))} <i class="fas fa-angle-down ml-1"${_scopeId}></i>`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Pages")) + " ", 1),
              createVNode("i", { class: "fas fa-angle-down ml-1" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<ul class="dropdown-menu"><!--[-->`);
      ssrRenderList(pages.value, (page2) => {
        _push(`<li class="nav-item">`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("page.view", page2.slug),
          class: "nav-link",
          onClick: closeMenuModal
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(page2.title[locale.value])}`);
            } else {
              return [
                createTextVNode(toDisplayString(page2.title[locale.value]), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></li>`);
      if (((_a = auth.value) == null ? void 0 : _a.type) === "admin") {
        _push(`<li class="${ssrRenderClass([{ active: isActive("admin.dashboard.index") }, "nav-item"])}"><a${ssrRenderAttr("href", _ctx.route("admin.dashboard.index"))} class="nav-link">${ssrInterpolate(trans("Dashboard"))}</a></li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ul><ul class="navbar-nav icons d-none d-lg-flex"><li class="nav-item"><a href="#" class="nav-link" data-toggle="modal" data-target="#search"><i class="fas fa-search"></i></a></li><li class="nav-item social"><a${ssrRenderAttr("href", settings.value.facebook || "#")} class="nav-link" target="_blank" rel="noopener"><i class="fab fa-facebook-f"></i></a></li><li class="nav-item social"><a${ssrRenderAttr("href", settings.value.instagram || "#")} class="nav-link" target="_blank" rel="noopener"><i class="fab fa-instagram"></i></a></li></ul><ul class="navbar-nav toggle d-xl-none"><li class="nav-item"><a href="#menu" class="nav-link" data-toggle="modal" data-target="#menu"><i class="fas fa-bars toggle-icon m-0"></i></a></li></ul><ul class="navbar-nav action align-items-center"><li class="nav-item ml-3">`);
      if (locale.value === "ar") {
        _push(`<a href="#" class="cursor-pointer"><i class="fa fa-globe mx-1"></i> EN </a>`);
      } else if (locale.value === "en") {
        _push(`<a href="#" class="cursor-pointer"><i class="fa fa-globe mx-1"></i> AR </a>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</li></ul></div></nav></header><div id="search" class="modal fade p-0"><div class="modal-dialog dialog-animated"><div class="modal-content h-100"><div class="modal-header" data-dismiss="modal">${ssrInterpolate(trans("Search"))} <i class="far fa-times-circle icon-close"></i></div><div class="modal-body"><form class="row"><div class="col-12 align-self-center"><div class="row"><div class="col-12 pb-3"><h2 class="search-title mb-3">${ssrInterpolate(trans("What are you looking for?"))}</h2><p>${ssrInterpolate(trans("Enter a keyword to search the site."))}</p></div></div><div class="row"><div class="col-12 input-group"><input${ssrRenderAttr("value", searchQuery.value)} type="text" class="form-control"${ssrRenderAttr("placeholder", trans("Enter your keywords"))} aria-label="Search"></div></div><div class="row"><div class="col-12 input-group align-self-center"><button type="submit" class="btn btn-bordered mt-3">${ssrInterpolate(trans("Search"))}</button></div></div></div></form></div></div></div></div><main>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main>`);
      if (showCookieBanner.value) {
        _push(`<div class="${ssrRenderClass([{ "cookie-banner-rtl": locale.value === "ar" }, "cookie-banner"])}"><div class="cookie-banner__text">${ssrInterpolate(trans("We use cookies to improve your experience. By using our site, you agree to our cookie policy."))}</div><div class="cookie-banner__actions"><button type="button" class="cookie-banner__btn cookie-banner__btn-accept">${ssrInterpolate(trans("Accept"))}</button><button type="button" class="cookie-banner__btn cookie-banner__btn-decline">${ssrInterpolate(trans("Close"))}</button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<footer class="section footer-area"><div class="footer-top ptb_50"><div class="container"><div class="row"><div class="col-12 col-sm-6 col-lg-3"><div class="footer-items">`);
      _push(ssrRenderComponent(unref(Link), {
        class: "footer-logo d-inline-block",
        href: _ctx.route("home")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img class="logo"${ssrRenderAttr("src", storage_path.value + settings.value.white_logo)}${ssrRenderAttr("alt", seo.value.website_name)}${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                class: "logo",
                src: storage_path.value + settings.value.white_logo,
                alt: seo.value.website_name
              }, null, 8, ["src", "alt"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<p class="mb-2">${ssrInterpolate(seo.value.main_title || seo.value.website_desc)}</p><ul class="social-icons list-inline pt-2"><li class="list-inline-item px-1"><a${ssrRenderAttr("href", settings.value.facebook || "#")} target="_blank" rel="noopener"><i class="fab fa-facebook"></i></a></li><li class="list-inline-item px-1"><a${ssrRenderAttr("href", settings.value.instagram || "#")} target="_blank" rel="noopener"><i class="fab fa-instagram"></i></a></li><li class="list-inline-item px-1"><a${ssrRenderAttr("href", settings.value.youtube || "#")} target="_blank" rel="noopener"><i class="fab fa-youtube"></i></a></li></ul></div></div><div class="col-12 col-sm-6 col-lg-3"><div class="footer-items"><h3 class="footer-title text-uppercase mb-2">${ssrInterpolate(trans("Pages"))}</h3><ul><li class="py-2">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("testimonials.rate-us")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Rate Us"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Rate Us")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="py-2">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("testimonials.index")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Testimonials"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Testimonials")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><!--[-->`);
      ssrRenderList(footerPages.value, (page2) => {
        _push(`<li class="py-2">`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("page.view", page2.slug)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(page2.title[locale.value])}`);
            } else {
              return [
                createTextVNode(toDisplayString(page2.title[locale.value]), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div></div><div class="col-12 col-sm-6 col-lg-3"><div class="footer-items"><h3 class="footer-title text-uppercase mb-2">${ssrInterpolate(trans("Quick Links"))}</h3><ul><li class="py-2">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("services.index")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Our Services"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Our Services")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="py-2">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("projects.index")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Our Projects"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Our Projects")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="py-2">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("blogs.index")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Blogs"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Blogs")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="py-2">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("contact-us")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Contact Us"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Contact Us")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div></div><div class="col-12 col-sm-6 col-lg-3"><div class="footer-items"><h3 class="footer-title text-uppercase mb-2">${ssrInterpolate(trans("Services"))}</h3><ul><!--[-->`);
      ssrRenderList(footerServices.value, (service) => {
        _push(`<li class="py-2">`);
        _push(ssrRenderComponent(unref(Link), {
          href: getServiceUrl(service)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(service.title[locale.value] || service.title)}`);
            } else {
              return [
                createTextVNode(toDisplayString(service.title[locale.value] || service.title), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div></div></div></div></div><div class="footer-bottom"><div class="container"><div class="row"><div class="col-12"><div class="copyright-area d-flex flex-wrap justify-content-center justify-content-sm-between text-center py-4"><div class="copyright-left"> © 2026 ${ssrInterpolate(seo.value.website_name)} ${ssrInterpolate(trans("All rights are reserved"))}. </div><div class="copyright-right">${ssrInterpolate(trans("Developed By"))} <a href="http://sham-media.net" target="_blank" rel="noopener">${ssrInterpolate(trans("Sham Media"))}</a></div></div></div></div></div></div></footer><div id="menu" class="modal fade p-0"><div class="modal-dialog dialog-animated"><div class="modal-content h-100"><div class="modal-header" data-dismiss="modal">${ssrInterpolate(trans("Menu"))} <i class="far fa-times-circle icon-close"></i></div><div class="menu modal-body"><div class="row w-100"><div class="items p-0 col-12 text-center"><ul class="navbar-nav items"><li class="${ssrRenderClass([{ active: isActive("home") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Home"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Home")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("about-us") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("about-us"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("About Us"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("About Us")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("services.index") || isActive("services.show") }, "nav-item dropdown"])}"><a class="nav-link" href="#">${ssrInterpolate(trans("Our Services"))} <i class="fas fa-angle-down ml-1"></i></a><ul class="dropdown-menu"><!--[-->`);
      ssrRenderList(servicesList.value, (service) => {
        _push(`<li class="nav-item">`);
        _push(ssrRenderComponent(unref(Link), {
          href: getServiceUrl(service),
          class: "nav-link",
          onClick: closeMenuModal
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(service.title[locale.value] || service.title)}`);
            } else {
              return [
                createTextVNode(toDisplayString(service.title[locale.value] || service.title), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--><li class="nav-item">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("services.index"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("View All Services"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("View All Services")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></li><li class="${ssrRenderClass([{ active: isActive("projects.index") || isActive("projects.show") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("projects.index"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Our Projects"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Our Projects")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("blogs.index") || isActive("blogs.show") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("blogs.index"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Blogs"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Blogs")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([{ active: isActive("contact-us") }, "nav-item"])}">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("contact-us"),
        class: "nav-link",
        onClick: closeMenuModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Contact Us"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Contact Us")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="${ssrRenderClass([pages.value.length === 0 ? "d-none" : "", "nav-item dropdown"])}"><a class="nav-link" href="#">${ssrInterpolate(trans("Pages"))} <i class="fas fa-angle-down ml-1"></i></a><ul class="dropdown-menu"><!--[-->`);
      ssrRenderList(pages.value, (page2) => {
        _push(`<li class="nav-item">`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("page.view", page2.slug),
          class: "nav-link",
          onClick: closeMenuModal
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(page2.title[locale.value])}`);
            } else {
              return [
                createTextVNode(toDisplayString(page2.title[locale.value]), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></li>`);
      if (((_b = auth.value) == null ? void 0 : _b.type) === "admin") {
        _push(`<li class="${ssrRenderClass([{ active: isActive("admin.dashboard.index") }, "nav-item"])}"><a${ssrRenderAttr("href", _ctx.route("admin.dashboard.index"))} class="nav-link">${ssrInterpolate(trans("Dashboard"))}</a></li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ul></div></div></div></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup$p = _sfc_main$p.setup;
_sfc_main$p.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/App.vue");
  return _sfc_setup$p ? _sfc_setup$p(props, ctx) : void 0;
};
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$o = {
  __name: "ServiceCard",
  __ssrInlineRender: true,
  props: {
    service: {
      type: Object,
      required: true
    },
    highlight: {
      type: String,
      default: ""
    },
    variant: {
      type: String,
      default: "grid",
      // 'grid' or 'slider'
      validator: (value) => ["grid", "slider"].includes(value)
    }
  },
  setup(__props) {
    const props = __props;
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const locale = computed(() => page.props.locale || "en");
    const cardClass = computed(() => {
      if (props.variant === "slider") {
        return "services-1__item";
      }
      return "";
    });
    const hasLink = computed(() => {
      var _a, _b;
      return Boolean(((_a = props.service) == null ? void 0 : _a.custom_url) || ((_b = props.service) == null ? void 0 : _b.slug));
    });
    const truncate = (text, length) => {
      if (!text) return "";
      return text.length > length ? text.substring(0, length) + "..." : text;
    };
    const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const escapeHtml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    const highlightText = (value) => {
      const text = value == null ? "" : String(value);
      const query = String(props.highlight || "").trim();
      if (!text) return "";
      if (!query) return escapeHtml(text);
      const markerStart = "[[[H]]]";
      const markerEnd = "[[[/H]]]";
      const pattern = new RegExp(`(${escapeRegExp(query)})`, "gi");
      const marked = text.replace(pattern, `${markerStart}$1${markerEnd}`);
      const escaped = escapeHtml(marked);
      return escaped.replaceAll(escapeHtml(markerStart), '<mark class="search-highlight">').replaceAll(escapeHtml(markerEnd), "</mark>");
    };
    const getServiceUrl = (service) => {
      if (!service || !service.slug) {
        return (service == null ? void 0 : service.custom_url) || "#";
      }
      try {
        if (service.custom_url) {
          return service.custom_url;
        }
        return route("services.show", service.slug);
      } catch (e) {
        return service.custom_url || "#";
      }
    };
    const getServiceTitle = (service) => {
      if (!service || !service.title) {
        return "";
      }
      if (typeof service.title === "string") {
        return service.title;
      }
      if (typeof service.title === "object") {
        return service.title[locale.value] || service.title["en"] || service.title[Object.keys(service.title)[0]] || "";
      }
      return "";
    };
    const getServiceDesc = (service) => {
      if (!service || !service.description) {
        return "";
      }
      if (typeof service.description === "string") {
        return service.description;
      }
      if (typeof service.description === "object") {
        return service.description[locale.value] || service.description["en"] || service.description[Object.keys(service.description)[0]] || "";
      }
      return "";
    };
    const highlightedTitle = computed(() => highlightText(getServiceTitle(props.service)));
    const highlightedDesc = computed(() => highlightText(truncate(getServiceDesc(props.service), 120)));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["service-card pb-2", cardClass.value]
      }, _attrs))} data-v-7a2fd18f>`);
      if (__props.variant === "slider") {
        _push(`<div data-v-7a2fd18f><div class="services__item__thumb-border" data-v-7a2fd18f><div class="services__item__thumb" data-v-7a2fd18f>`);
        if (hasLink.value) {
          _push(ssrRenderComponent(unref(Link), {
            href: getServiceUrl(__props.service)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", __props.service.image_link)}${ssrRenderAttr("alt", getServiceTitle(__props.service))} data-v-7a2fd18f${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: __props.service.image_link,
                    alt: getServiceTitle(__props.service)
                  }, null, 8, ["src", "alt"])
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<img${ssrRenderAttr("src", __props.service.image_link)}${ssrRenderAttr("alt", getServiceTitle(__props.service))} data-v-7a2fd18f>`);
        }
        _push(`</div></div><div class="services__item__text" data-v-7a2fd18f><h2 class="services__item__title" data-v-7a2fd18f>`);
        if (hasLink.value) {
          _push(ssrRenderComponent(unref(Link), {
            href: getServiceUrl(__props.service)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span data-v-7a2fd18f${_scopeId}>${highlightedTitle.value ?? ""}</span>`);
              } else {
                return [
                  createVNode("span", { innerHTML: highlightedTitle.value }, null, 8, ["innerHTML"])
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<span data-v-7a2fd18f>${highlightedTitle.value ?? ""}</span>`);
        }
        _push(`</h2>`);
        if (__props.service.items_count) {
          _push(`<span data-v-7a2fd18f>${ssrInterpolate(__props.service.items_count)} ${ssrInterpolate(trans("Items"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<div class="single-service service-card__panel p-4" data-v-7a2fd18f><span class="icon-bg-2 service-card__icon" data-v-7a2fd18f>`);
        if (__props.service.image_link) {
          _push(`<img${ssrRenderAttr("src", __props.service.image_link)}${ssrRenderAttr("alt", getServiceTitle(__props.service))} class="service-card__icon-img" loading="lazy" data-v-7a2fd18f>`);
        } else {
          _push(`<i class="flaticon-monitoring color-2" data-v-7a2fd18f></i>`);
        }
        _push(`</span>`);
        if (hasLink.value) {
          _push(ssrRenderComponent(unref(Link), {
            href: getServiceUrl(__props.service)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<h3 class="my-3" data-v-7a2fd18f${_scopeId}><span data-v-7a2fd18f${_scopeId}>${highlightedTitle.value ?? ""}</span></h3>`);
              } else {
                return [
                  createVNode("h3", { class: "my-3" }, [
                    createVNode("span", { innerHTML: highlightedTitle.value }, null, 8, ["innerHTML"])
                  ])
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<h3 class="my-3" data-v-7a2fd18f><span data-v-7a2fd18f>${highlightedTitle.value ?? ""}</span></h3>`);
        }
        _push(`<p class="service-card__desc" data-v-7a2fd18f>${highlightedDesc.value ?? ""}</p>`);
        if (hasLink.value) {
          _push(ssrRenderComponent(unref(Link), {
            href: getServiceUrl(__props.service),
            class: "service-btn service-card__btn mt-3",
            "aria-label": trans("Learn More about") + " " + getServiceTitle(__props.service),
            title: trans("Learn More about") + " " + getServiceTitle(__props.service)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(trans("Learn More"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(trans("Learn More")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$o = _sfc_main$o.setup;
_sfc_main$o.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ServiceCard.vue");
  return _sfc_setup$o ? _sfc_setup$o(props, ctx) : void 0;
};
const ServiceCard = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["__scopeId", "data-v-7a2fd18f"]]);
const _sfc_main$n = {
  __name: "SeoHead",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      default: null
    },
    description: {
      type: String,
      default: null
    },
    image: {
      type: String,
      default: null
    },
    url: {
      type: String,
      default: null
    },
    type: {
      type: String,
      default: "website"
      // website, article, product, etc.
    },
    keywords: {
      type: String,
      default: null
    },
    robots: {
      type: String,
      default: "index, follow"
    },
    articleData: {
      type: Object,
      default: null
      // { publishedTime, modifiedTime, author, section, tags }
    },
    structuredDataSchema: {
      type: Object,
      default: null
      // Custom JSON-LD schema
    }
  },
  setup(__props) {
    const props = __props;
    const page = usePage();
    const seo = computed(() => page.props.seo || {});
    const settings = computed(() => page.props.settings || {});
    const locale = computed(() => page.props.locale || "en");
    const storagePath = computed(() => page.props.storage_path || "");
    const assetPath = computed(() => page.props.asset_path || "");
    const pageMeta = computed(() => page.props.meta || {});
    const metaTitle = computed(() => {
      if (props.title) return props.title;
      return pageMeta.value.title || seo.value.website_name || "Sham Media";
    });
    const metaDescription = computed(() => {
      if (props.description) return props.description;
      return pageMeta.value.description || seo.value.website_desc || "";
    });
    const canonicalUrl = computed(() => {
      if (props.url) return props.url;
      return pageMeta.value.canonical || (typeof window !== "undefined" ? window.location.href : "");
    });
    const siteName = computed(() => seo.value.website_name || "Sham Media");
    const ogTitle = computed(() => {
      var _a;
      if (props.title) return props.title;
      return ((_a = pageMeta.value.og) == null ? void 0 : _a.title) || pageMeta.value.title || metaTitle.value;
    });
    const ogDescription = computed(() => {
      var _a;
      if (props.description) return props.description;
      return ((_a = pageMeta.value.og) == null ? void 0 : _a.description) || pageMeta.value.description || metaDescription.value;
    });
    const ogImage = computed(() => {
      var _a;
      let image = props.image || ((_a = pageMeta.value.og) == null ? void 0 : _a.image) || pageMeta.value.image || settings.value.meta_img;
      if (!image) return "";
      if (image.startsWith("http://") || image.startsWith("https://")) {
        return image;
      }
      if (image.startsWith("/")) {
        return assetPath.value.replace(/\/$/, "") + image;
      }
      return storagePath.value + image;
    });
    const ogUrl = computed(() => {
      if (props.url) return props.url;
      return canonicalUrl.value;
    });
    const ogType = computed(() => props.type || "website");
    const ogLocale = computed(() => {
      const localeMap = {
        "en": "en_US",
        "ar": "ar_SA"
      };
      return localeMap[locale.value] || "en_US";
    });
    const twitterCard = computed(() => {
      return ogImage.value ? "summary_large_image" : "summary";
    });
    const twitterTitle = computed(() => {
      var _a;
      if (props.title) return props.title;
      return ((_a = pageMeta.value.twitter) == null ? void 0 : _a.title) || pageMeta.value.title || metaTitle.value;
    });
    const twitterDescription = computed(() => {
      var _a;
      if (props.description) return props.description;
      return ((_a = pageMeta.value.twitter) == null ? void 0 : _a.description) || pageMeta.value.description || metaDescription.value;
    });
    const twitterImage = computed(() => ogImage.value);
    const twitterSite = computed(() => settings.value.twitter_handle || null);
    const twitterCreator = computed(() => settings.value.twitter_creator || null);
    const articleTags = computed(() => {
      var _a;
      if (!((_a = props.articleData) == null ? void 0 : _a.tags)) return [];
      if (Array.isArray(props.articleData.tags)) {
        return props.articleData.tags;
      }
      if (typeof props.articleData.tags === "string") {
        return props.articleData.tags.split(",").map((t) => t.trim()).filter((t) => t);
      }
      return [];
    });
    const structuredData = computed(() => {
      if (props.structuredDataSchema) {
        return JSON.stringify(props.structuredDataSchema);
      }
      const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
      const currentUrl = canonicalUrl.value;
      if (props.type === "article" && props.articleData) {
        return JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": metaTitle.value,
          "description": metaDescription.value,
          "image": ogImage.value ? [ogImage.value] : void 0,
          "datePublished": props.articleData.publishedTime || void 0,
          "dateModified": props.articleData.modifiedTime || props.articleData.publishedTime || void 0,
          "author": {
            "@type": "Person",
            "name": props.articleData.author || siteName.value
          },
          "publisher": {
            "@type": "Organization",
            "name": siteName.value,
            "logo": {
              "@type": "ImageObject",
              "url": assetPath.value + "images/logo.png"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": currentUrl
          }
        });
      }
      if (props.type === "product" || props.type === "service") {
        return JSON.stringify({
          "@context": "https://schema.org",
          "@type": props.type === "service" ? "Service" : "Product",
          "name": metaTitle.value,
          "description": metaDescription.value,
          "image": ogImage.value ? [ogImage.value] : void 0,
          "url": currentUrl
        });
      }
      return JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": metaTitle.value,
        "description": metaDescription.value,
        "url": currentUrl,
        "inLanguage": locale.value,
        "isPartOf": {
          "@type": "WebSite",
          "name": siteName.value,
          "url": baseUrl
        }
      });
    });
    let structuredDataScript = null;
    onMounted(() => {
      if (typeof document !== "undefined" && structuredData.value) {
        const existing = document.querySelector("script[data-seo-structured-data]");
        if (existing) {
          existing.remove();
        }
        structuredDataScript = document.createElement("script");
        structuredDataScript.type = "application/ld+json";
        structuredDataScript.setAttribute("data-seo-structured-data", "true");
        structuredDataScript.textContent = structuredData.value;
        document.head.appendChild(structuredDataScript);
      }
    });
    onUnmounted(() => {
      if (structuredDataScript && structuredDataScript.parentNode) {
        structuredDataScript.parentNode.removeChild(structuredDataScript);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Head), _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title${_scopeId}>${ssrInterpolate(metaTitle.value)}</title><meta name="description"${ssrRenderAttr("content", metaDescription.value)}${_scopeId}><meta name="robots"${ssrRenderAttr("content", __props.robots)}${_scopeId}>`);
            if (__props.keywords) {
              _push2(`<meta name="keywords"${ssrRenderAttr("content", __props.keywords)}${_scopeId}>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<link rel="canonical"${ssrRenderAttr("href", canonicalUrl.value)}${_scopeId}><meta property="og:title"${ssrRenderAttr("content", ogTitle.value)}${_scopeId}><meta property="og:description"${ssrRenderAttr("content", ogDescription.value)}${_scopeId}><meta property="og:image"${ssrRenderAttr("content", ogImage.value)}${_scopeId}><meta property="og:url"${ssrRenderAttr("content", ogUrl.value)}${_scopeId}><meta property="og:type"${ssrRenderAttr("content", ogType.value)}${_scopeId}><meta property="og:site_name"${ssrRenderAttr("content", siteName.value)}${_scopeId}><meta property="og:locale"${ssrRenderAttr("content", ogLocale.value)}${_scopeId}><meta name="twitter:card"${ssrRenderAttr("content", twitterCard.value)}${_scopeId}><meta name="twitter:title"${ssrRenderAttr("content", twitterTitle.value)}${_scopeId}><meta name="twitter:description"${ssrRenderAttr("content", twitterDescription.value)}${_scopeId}><meta name="twitter:image"${ssrRenderAttr("content", twitterImage.value)}${_scopeId}>`);
            if (twitterSite.value) {
              _push2(`<meta name="twitter:site"${ssrRenderAttr("content", twitterSite.value)}${_scopeId}>`);
            } else {
              _push2(`<!---->`);
            }
            if (twitterCreator.value) {
              _push2(`<meta name="twitter:creator"${ssrRenderAttr("content", twitterCreator.value)}${_scopeId}>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.articleData) {
              _push2(`<!--[-->`);
              if (__props.articleData.publishedTime) {
                _push2(`<meta property="article:published_time"${ssrRenderAttr("content", __props.articleData.publishedTime)}${_scopeId}>`);
              } else {
                _push2(`<!---->`);
              }
              if (__props.articleData.modifiedTime) {
                _push2(`<meta property="article:modified_time"${ssrRenderAttr("content", __props.articleData.modifiedTime)}${_scopeId}>`);
              } else {
                _push2(`<!---->`);
              }
              if (__props.articleData.author) {
                _push2(`<meta property="article:author"${ssrRenderAttr("content", __props.articleData.author)}${_scopeId}>`);
              } else {
                _push2(`<!---->`);
              }
              if (__props.articleData.section) {
                _push2(`<meta property="article:section"${ssrRenderAttr("content", __props.articleData.section)}${_scopeId}>`);
              } else {
                _push2(`<!---->`);
              }
              if (__props.articleData.tags) {
                _push2(`<!--[-->`);
                ssrRenderList(articleTags.value, (tag) => {
                  _push2(`<meta property="article:tag"${ssrRenderAttr("content", tag)}${_scopeId}>`);
                });
                _push2(`<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("title", null, toDisplayString(metaTitle.value), 1),
              createVNode("meta", {
                name: "description",
                content: metaDescription.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                name: "robots",
                content: __props.robots
              }, null, 8, ["content"]),
              __props.keywords ? (openBlock(), createBlock("meta", {
                key: 0,
                name: "keywords",
                content: __props.keywords
              }, null, 8, ["content"])) : createCommentVNode("", true),
              createVNode("link", {
                rel: "canonical",
                href: canonicalUrl.value
              }, null, 8, ["href"]),
              createVNode("meta", {
                property: "og:title",
                content: ogTitle.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                property: "og:description",
                content: ogDescription.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                property: "og:image",
                content: ogImage.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                property: "og:url",
                content: ogUrl.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                property: "og:type",
                content: ogType.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                property: "og:site_name",
                content: siteName.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                property: "og:locale",
                content: ogLocale.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                name: "twitter:card",
                content: twitterCard.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                name: "twitter:title",
                content: twitterTitle.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                name: "twitter:description",
                content: twitterDescription.value
              }, null, 8, ["content"]),
              createVNode("meta", {
                name: "twitter:image",
                content: twitterImage.value
              }, null, 8, ["content"]),
              twitterSite.value ? (openBlock(), createBlock("meta", {
                key: 1,
                name: "twitter:site",
                content: twitterSite.value
              }, null, 8, ["content"])) : createCommentVNode("", true),
              twitterCreator.value ? (openBlock(), createBlock("meta", {
                key: 2,
                name: "twitter:creator",
                content: twitterCreator.value
              }, null, 8, ["content"])) : createCommentVNode("", true),
              __props.articleData ? (openBlock(), createBlock(Fragment, { key: 3 }, [
                __props.articleData.publishedTime ? (openBlock(), createBlock("meta", {
                  key: 0,
                  property: "article:published_time",
                  content: __props.articleData.publishedTime
                }, null, 8, ["content"])) : createCommentVNode("", true),
                __props.articleData.modifiedTime ? (openBlock(), createBlock("meta", {
                  key: 1,
                  property: "article:modified_time",
                  content: __props.articleData.modifiedTime
                }, null, 8, ["content"])) : createCommentVNode("", true),
                __props.articleData.author ? (openBlock(), createBlock("meta", {
                  key: 2,
                  property: "article:author",
                  content: __props.articleData.author
                }, null, 8, ["content"])) : createCommentVNode("", true),
                __props.articleData.section ? (openBlock(), createBlock("meta", {
                  key: 3,
                  property: "article:section",
                  content: __props.articleData.section
                }, null, 8, ["content"])) : createCommentVNode("", true),
                __props.articleData.tags ? (openBlock(true), createBlock(Fragment, { key: 4 }, renderList(articleTags.value, (tag) => {
                  return openBlock(), createBlock("meta", {
                    key: tag,
                    property: "article:tag",
                    content: tag
                  }, null, 8, ["content"]);
                }), 128)) : createCommentVNode("", true)
              ], 64)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$n = _sfc_main$n.setup;
_sfc_main$n.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/SeoHead.vue");
  return _sfc_setup$n ? _sfc_setup$n(props, ctx) : void 0;
};
const _sfc_main$m = {
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings);
    const asset_path = computed(() => page.props.asset_path || "");
    const themePath = computed(() => `${asset_path.value}site/`);
    const storage_path = computed(() => page.props.storage_path || "");
    const heroBackground = computed(() => {
      var _a;
      const heroImg = (_a = settings.value) == null ? void 0 : _a.hero_img;
      if (heroImg) {
        const imageUrl = `${storage_path.value}${heroImg}`.replace(/([^:]\/)\/+/g, "$1");
        return {
          backgroundImage: `url('${imageUrl}')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
          backgroundSize: "cover",
          backgroundAttachment: "scroll"
          // Changed from 'fixed' for better Firefox compatibility
        };
      }
      return {};
    });
    const locale = computed(() => page.props.locale);
    const posts = computed(() => page.props.posts || []);
    const services = computed(() => page.props.services || []);
    const serviceCategories = computed(() => page.props.serviceCategories || []);
    computed(() => page.props.slides || []);
    const clients = computed(() => page.props.clients || []);
    computed(() => page.props.faqs || []);
    const testimonials = computed(() => page.props.testimonials || []);
    const projects = computed(() => page.props.projects || []);
    const portfolioProjects = computed(() => projects.value.slice(0, 6));
    const testimonialList = computed(() => testimonials.value.slice(0, 3));
    const contactPhone = computed(
      () => {
        var _a, _b, _c, _d;
        return ((_a = settings.value) == null ? void 0 : _a.phone) || ((_b = settings.value) == null ? void 0 : _b.mobile) || ((_c = settings.value) == null ? void 0 : _c.contact_phone) || ((_d = settings.value) == null ? void 0 : _d.phone1) || "";
      }
    );
    const contactEmail = computed(
      () => {
        var _a, _b, _c;
        return ((_a = settings.value) == null ? void 0 : _a.email) || ((_b = settings.value) == null ? void 0 : _b.contact_email) || ((_c = settings.value) == null ? void 0 : _c.mail) || "";
      }
    );
    const truncate = (text, length = 120) => {
      if (!text) return "";
      return text.length > length ? `${text.slice(0, length)}...` : text;
    };
    const translateField = (value) => {
      if (!value) {
        return "";
      }
      if (typeof value === "string") {
        return value;
      }
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || "";
      }
      return "";
    };
    const getCategoryUrl = (category) => {
      if (!category || !category.slug) {
        return route("services.index");
      }
      try {
        return route("services.index", { category: category.slug });
      } catch (e) {
        return route("services.index");
      }
    };
    const serviceCategoryCards = computed(() => {
      return (serviceCategories.value || []).map((category) => ({
        id: category.id,
        title: category.title,
        slug: category.slug,
        description: translateField(category == null ? void 0 : category.description) || (category == null ? void 0 : category.description) || "",
        image_link: (category == null ? void 0 : category.image_link) || "",
        custom_url: getCategoryUrl(category)
      }));
    });
    const getProjectTitle = (project) => translateField(project == null ? void 0 : project.title) || (project == null ? void 0 : project.title) || "";
    const getServiceTitle = (service) => translateField(service == null ? void 0 : service.title) || (service == null ? void 0 : service.title) || "";
    const getProjectDesc = (project) => translateField(project == null ? void 0 : project.description) || (project == null ? void 0 : project.description) || "";
    const getProjectUrl = (project) => {
      if (!project || !project.slug) {
        return route("projects.index");
      }
      try {
        return route("projects.show", project.slug);
      } catch (e) {
        return route("projects.index");
      }
    };
    const getTestimonialName = (testimonial) => translateField(testimonial == null ? void 0 : testimonial.name) || (testimonial == null ? void 0 : testimonial.name) || "";
    const getTestimonialPosition = (testimonial) => translateField(testimonial == null ? void 0 : testimonial.position) || (testimonial == null ? void 0 : testimonial.position) || "";
    const getTestimonialQuote = (testimonial) => translateField(testimonial == null ? void 0 : testimonial.quote) || (testimonial == null ? void 0 : testimonial.quote) || "";
    const translatedClientName = (client) => translateField(client.name);
    const clientsWithMinLength = computed(() => {
      const raw = clients.value || [];
      if (!raw.length) return [];
      const min = 10;
      const result = [];
      let repeatKey = 0;
      while (result.length < min) {
        for (const c of raw) {
          result.push({
            ...c,
            _repeatKey: repeatKey
          });
          if (result.length >= min) break;
        }
        repeatKey++;
        if (repeatKey > 10) break;
      }
      return result;
    });
    const projectServices = computed(() => {
      const items = /* @__PURE__ */ new Map();
      for (const project of portfolioProjects.value) {
        const service = project == null ? void 0 : project.service;
        const key = (service == null ? void 0 : service.slug) || (service == null ? void 0 : service.id);
        if (key && !items.has(key)) {
          items.set(key, service);
        }
      }
      return Array.from(items.values());
    });
    const activeProjectFilter = ref("all");
    const filteredPortfolioProjects = computed(() => {
      if (activeProjectFilter.value === "all") {
        return portfolioProjects.value;
      }
      const selected = String(activeProjectFilter.value);
      return portfolioProjects.value.filter((project) => {
        var _a, _b;
        const key = ((_a = project == null ? void 0 : project.service) == null ? void 0 : _a.slug) || ((_b = project == null ? void 0 : project.service) == null ? void 0 : _b.id);
        return key && String(key) === selected;
      });
    });
    const getProjectGroups = (project) => {
      var _a, _b;
      const groups = ["all"];
      const serviceKey = ((_a = project == null ? void 0 : project.service) == null ? void 0 : _a.slug) || ((_b = project == null ? void 0 : project.service) == null ? void 0 : _b.id);
      if (serviceKey) {
        groups.push(serviceKey);
      }
      return JSON.stringify(groups);
    };
    onMounted(() => {
      nextTick(() => {
        try {
          if (typeof window !== "undefined") {
            const counters = document.querySelectorAll(".latest-counter__content .count");
            const animateCount = (el) => {
              if (!el || el.dataset.countInitialized === "1") return;
              const rawText = el.textContent || "";
              const target = parseInt(rawText.replace(/[^\d]/g, ""), 10);
              if (!target || isNaN(target)) return;
              el.dataset.countInitialized = "1";
              const duration = 8e3;
              const start = 0;
              const startTime = performance.now();
              const step = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const value = Math.floor(start + (target - start) * progress);
                el.textContent = value.toString();
                if (progress < 1) {
                  requestAnimationFrame(step);
                } else {
                  el.textContent = target.toString();
                }
              };
              requestAnimationFrame(step);
            };
            if (counters.length) {
              if ("IntersectionObserver" in window) {
                const observer = new IntersectionObserver((entries, obs) => {
                  entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                      animateCount(entry.target);
                      obs.unobserve(entry.target);
                    }
                  });
                }, { threshold: 0.3 });
                counters.forEach((el) => observer.observe(el));
              } else {
                counters.forEach((el) => animateCount(el));
              }
            }
          }
        } catch (e) {
        }
        try {
          const profileWrapper = document.querySelector(".profile-circle-wrapper");
          if (profileWrapper) {
            profileWrapper.classList.add("circle-animation");
            document.querySelectorAll(".profile-circle-wrapper .profile-icon").forEach((el) => {
              el.style.display = "block";
            });
          }
        } catch (e) {
        }
        if (window.Swiper) {
          const brandEl = document.querySelector(".brand__active");
          if (brandEl && !brandEl.swiper) {
            new window.Swiper(".brand__active", {
              slidesPerView: 3,
              spaceBetween: 30,
              loop: true,
              autoplay: {
                delay: 2e3,
                disableOnInteraction: false
              },
              breakpoints: {
                1200: {
                  slidesPerView: 3
                },
                992: {
                  slidesPerView: 3
                },
                768: {
                  slidesPerView: 2
                },
                576: {
                  slidesPerView: 2
                },
                0: {
                  slidesPerView: 1
                }
              }
            });
          }
          const servicesEl = document.querySelector(".services-5__active");
          if (servicesEl && !servicesEl.swiper && services.value.length) {
            const servicesCount = services.value.length;
            new window.Swiper(".services-5__active", {
              slidesPerView: 4,
              spaceBetween: 30,
              loop: servicesCount > 4,
              autoplay: servicesCount > 4 ? {
                delay: 2500,
                disableOnInteraction: false
              } : false,
              navigation: {
                prevEl: ".services-5__button-prev",
                nextEl: ".services-5__button-next"
              },
              breakpoints: {
                1400: {
                  slidesPerView: 4
                },
                1200: {
                  slidesPerView: 3
                },
                992: {
                  slidesPerView: 3
                },
                768: {
                  slidesPerView: 2
                },
                0: {
                  slidesPerView: 1
                }
              }
            });
          }
          const blogEl = document.querySelector(".mySwiper");
          if (blogEl && !blogEl.swiper) {
            const postsCount = posts.value.length;
            new window.Swiper(".mySwiper", {
              slidesPerView: 3,
              spaceBetween: 30,
              loop: postsCount > 3,
              // Only loop if we have more than 3 posts
              autoplay: postsCount > 3 ? {
                delay: 3e3,
                disableOnInteraction: false
              } : false,
              navigation: {
                prevEl: ".blog__slider-button-prev",
                nextEl: ".blog__slider-button-next"
              },
              breakpoints: {
                1200: {
                  slidesPerView: 3
                },
                992: {
                  slidesPerView: 3
                },
                768: {
                  slidesPerView: 2
                },
                576: {
                  slidesPerView: 2
                },
                0: {
                  slidesPerView: 1
                }
              }
            });
          }
          if (window.Swiper) {
            const clientsSwiperEl = document.querySelector(".clients-swiper");
            if (clientsSwiperEl && !clientsSwiperEl.swiper && clientsWithMinLength.value.length) {
              new window.Swiper(".clients-swiper", {
                slidesPerView: 5,
                spaceBetween: 25,
                loop: clientsWithMinLength.value.length >= 10,
                autoplay: {
                  delay: 2200,
                  disableOnInteraction: false
                },
                breakpoints: {
                  1400: { slidesPerView: 5 },
                  1200: { slidesPerView: 4 },
                  992: { slidesPerView: 3 },
                  768: { slidesPerView: 3 },
                  576: { slidesPerView: 2 },
                  0: { slidesPerView: 2 }
                }
              });
            }
          }
          if (testimonialList.value.length && window.jQuery && window.jQuery.fn && window.jQuery.fn.owlCarousel) {
            const $ = window.jQuery;
            const $reviews = $(".client-reviews.owl-carousel");
            if ($reviews.length && !$reviews.hasClass("owl-loaded")) {
              $reviews.owlCarousel({
                rtl: locale.value === "ar",
                loop: true,
                center: true,
                margin: 40,
                nav: false,
                dots: false,
                smartSpeed: 1e3,
                autoplay: true,
                autoplayTimeout: 4e3,
                animateOut: "slideOutDown",
                animateIn: "flipInX",
                responsive: {
                  0: { items: 1 },
                  576: { items: 1 },
                  768: { items: 2 },
                  992: { items: 3 }
                }
              });
            }
          }
        }
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${trans("Home")} | ${seo.value.website_name}`,
        description: seo.value.website_desc || seo.value.about_us || "",
        image: settings.value.hero_img ? storage_path.value + settings.value.hero_img : null,
        type: "website"
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section id="home" class="section welcome-area bg-overlay overflow-hidden d-flex align-items-center" style="${ssrRenderStyle(heroBackground.value)}" data-v-598eef3f${_scopeId}><div class="container" data-v-598eef3f${_scopeId}><div class="row align-items-center" data-v-598eef3f${_scopeId}><div class="col-12 col-md-7" data-v-598eef3f${_scopeId}><div class="welcome-intro" data-v-598eef3f${_scopeId}><h1 class="text-white" data-v-598eef3f${_scopeId}>${ssrInterpolate(seo.value.main_title)}</h1><p class="text-white my-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(seo.value.about_us)}</p><div class="button-group" data-v-598eef3f${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("services.index"),
              class: "btn btn-bordered-white"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<i class="bi bi-eye mx-1" data-v-598eef3f${_scopeId2}></i> ${ssrInterpolate(trans("Explore Our Services"))}`);
                } else {
                  return [
                    createVNode("i", { class: "bi bi-eye mx-1" }),
                    createTextVNode(" " + toDisplayString(trans("Explore Our Services")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("contact-us"),
              class: "btn btn-bordered-white d-none d-sm-inline-block"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<i class="bi bi-chat-square-dots mx-1" data-v-598eef3f${_scopeId2}></i> ${ssrInterpolate(trans("Contact Us"))}`);
                } else {
                  return [
                    createVNode("i", { class: "bi bi-chat-square-dots mx-1" }),
                    createTextVNode(" " + toDisplayString(trans("Contact Us")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div><div class="col-12 col-md-5" data-v-598eef3f${_scopeId}><div class="welcome-thumb-wrapper mt-5 mt-md-0" data-v-598eef3f${_scopeId}><span class="welcome-thumb-1" data-v-598eef3f${_scopeId}><img class="welcome-animation d-block ml-auto"${ssrRenderAttr("src", (asset_path.value + "images/home/thumb_1.webp").replace(/([^:]\/)\/+/g, "$1"))}${ssrRenderAttr("alt", trans("Welcome image"))} loading="lazy" decoding="async" data-v-598eef3f${_scopeId}></span><span class="welcome-thumb-5" data-v-598eef3f${_scopeId}><img class="welcome-animation d-block"${ssrRenderAttr("src", (asset_path.value + "images/home/thumb_5.webp").replace(/([^:]\/)\/+/g, "$1"))}${ssrRenderAttr("alt", trans("Welcome image"))} loading="lazy" decoding="async" data-v-598eef3f${_scopeId}></span><span class="welcome-thumb-6" data-v-598eef3f${_scopeId}><img class="welcome-animation d-block"${ssrRenderAttr("src", (asset_path.value + "images/home/thumb_6.webp").replace(/([^:]\/)\/+/g, "$1"))}${ssrRenderAttr("alt", trans("Welcome image"))} loading="lazy" decoding="async" data-v-598eef3f${_scopeId}></span></div></div></div></div><div class="shape shape-bottom" data-v-598eef3f${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none" fill="var(--theme-color-inverse)" data-v-598eef3f${_scopeId}><path class="shape-fill" d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z" data-v-598eef3f${_scopeId}></path></svg></div></section><section class="section promo-area ptb_100" data-v-598eef3f${_scopeId}><div class="container" data-v-598eef3f${_scopeId}><div class="row justify-content-center" data-v-598eef3f${_scopeId}><div class="col-12 col-md-10 col-lg-8" data-v-598eef3f${_scopeId}><div class="section-heading text-center mb-4" data-v-598eef3f${_scopeId}><h2 data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Our Clients"))}</h2><p class="mt-3" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("A glimpse of the partners who trust us"))}</p></div></div></div>`);
            if (clientsWithMinLength.value.length) {
              _push2(`<div class="row" data-v-598eef3f${_scopeId}><div class="col-12" data-v-598eef3f${_scopeId}><div class="swiper clients-swiper" data-v-598eef3f${_scopeId}><div class="swiper-wrapper" data-v-598eef3f${_scopeId}><!--[-->`);
              ssrRenderList(clientsWithMinLength.value, (client, index) => {
                _push2(`<div class="swiper-slide text-center p-3" data-v-598eef3f${_scopeId}>`);
                if (client.link) {
                  _push2(`<a${ssrRenderAttr("href", client.link)} target="_blank" rel="noopener" data-v-598eef3f${_scopeId}>`);
                  if (client.image) {
                    _push2(`<img${ssrRenderAttr("src", storage_path.value + client.image)}${ssrRenderAttr("alt", translatedClientName(client))} class="img-fluid mx-auto d-block" loading="lazy" data-v-598eef3f${_scopeId}>`);
                  } else {
                    _push2(`<span class="d-block" data-v-598eef3f${_scopeId}>${ssrInterpolate(translatedClientName(client))}</span>`);
                  }
                  _push2(`</a>`);
                } else {
                  _push2(`<!--[-->`);
                  if (client.image) {
                    _push2(`<img${ssrRenderAttr("src", storage_path.value + client.image)}${ssrRenderAttr("alt", translatedClientName(client))} class="img-fluid mx-auto d-block" loading="lazy" data-v-598eef3f${_scopeId}>`);
                  } else {
                    _push2(`<span class="d-block" data-v-598eef3f${_scopeId}>${ssrInterpolate(translatedClientName(client))}</span>`);
                  }
                  _push2(`<!--]-->`);
                }
                _push2(`</div>`);
              });
              _push2(`<!--]--></div></div></div></div>`);
            } else {
              _push2(`<div class="row" data-v-598eef3f${_scopeId}><div class="col-12" data-v-598eef3f${_scopeId}><div class="text-center text-muted" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("No clients available at the moment."))}</div></div></div>`);
            }
            _push2(`</div></section><section class="section content-area bg-grey ptb_150" data-v-598eef3f${_scopeId}><div class="shape shape-top" data-v-598eef3f${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none" fill="var(--theme-color-inverse)" data-v-598eef3f${_scopeId}><path class="shape-fill" d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
                c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
                c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z" data-v-598eef3f${_scopeId}></path></svg></div><div class="container" data-v-598eef3f${_scopeId}><div class="row justify-content-between" data-v-598eef3f${_scopeId}><div class="col-12 col-lg-6" data-v-598eef3f${_scopeId}><div class="content-inner text-center" data-v-598eef3f${_scopeId}><div class="section-heading text-center mb-3" data-v-598eef3f${_scopeId}><h2 data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("We build digital products that scale."))}</h2><p class="d-none d-sm-block mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("From clean code to scalable systems, we turn ideas into fast, secure, and future-ready software that grows with your business."))}</p><p class="d-block d-sm-none mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("From clean code to scalable systems, we turn ideas into fast, secure, and future-ready software that grows with your business."))}</p></div><ul class="content-list text-left" data-v-598eef3f${_scopeId}><li class="single-content-list media py-2" data-v-598eef3f${_scopeId}><div class="content-icon pr-4" data-v-598eef3f${_scopeId}><span class="color-1" data-v-598eef3f${_scopeId}><i class="fas fa-angle-double-right" data-v-598eef3f${_scopeId}></i></span></div><div class="content-text media-body" data-v-598eef3f${_scopeId}><span data-v-598eef3f${_scopeId}><b data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Web & System Development"))}</b><br data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Custom websites and systems built for performance, security, and real-world usage - not just good looks."))}</span></div></li><li class="single-content-list media py-2" data-v-598eef3f${_scopeId}><div class="content-icon pr-4" data-v-598eef3f${_scopeId}><span class="color-1" data-v-598eef3f${_scopeId}><i class="fas fa-angle-double-right" data-v-598eef3f${_scopeId}></i></span></div><div class="content-text media-body" data-v-598eef3f${_scopeId}><span data-v-598eef3f${_scopeId}><b data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Mobile & Application Development"))}</b><br data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Smart, user-friendly applications designed to scale, perform, and keep users coming back."))}</span></div></li></ul>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("services.index"),
              class: "btn btn-bordered mt-4",
              "aria-label": trans("Learn More about our services"),
              title: trans("Learn More about our services")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Learn More"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Learn More")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="col-12 col-lg-6" data-v-598eef3f${_scopeId}><div class="service-thumb mx-auto pt-4 pt-lg-0" data-v-598eef3f${_scopeId}><img${ssrRenderAttr("src", asset_path.value + "images/home/coding.png")}${ssrRenderAttr("alt", trans("Digital growth illustration"))} data-v-598eef3f${_scopeId}></div></div></div></div><div class="shape shape-bottom" data-v-598eef3f${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none" fill="var(--theme-color-inverse)" data-v-598eef3f${_scopeId}><path class="shape-fill" d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z" data-v-598eef3f${_scopeId}></path></svg></div></section><section class="section content-area ptb_150" data-v-598eef3f${_scopeId}><div class="container" data-v-598eef3f${_scopeId}><div class="row justify-content-between" data-v-598eef3f${_scopeId}><div class="col-12 col-lg-6" data-v-598eef3f${_scopeId}><div class="profile-circle-wrapper circle-animation d-none d-sm-block" data-v-598eef3f${_scopeId}><div class="profile-inner" data-v-598eef3f${_scopeId}><div class="profile-circle circle-lg" data-v-598eef3f${_scopeId}><span class="profile-icon icon-1" data-v-598eef3f${_scopeId}><img class="icon-1-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_1.svg")} data-v-598eef3f${_scopeId}></span><span class="profile-icon icon-2" data-v-598eef3f${_scopeId}><img class="icon-2-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_2.svg")} data-v-598eef3f${_scopeId}></span><span class="profile-icon icon-3" data-v-598eef3f${_scopeId}><img class="icon-3-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_1.svg")} data-v-598eef3f${_scopeId}></span><span class="profile-icon icon-4" data-v-598eef3f${_scopeId}><img class="icon-4-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_2.svg")} data-v-598eef3f${_scopeId}></span></div><div class="profile-circle circle-md" data-v-598eef3f${_scopeId}><span class="profile-icon icon-5" data-v-598eef3f${_scopeId}><img class="icon-5-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_3.svg")} data-v-598eef3f${_scopeId}></span><span class="profile-icon icon-6" data-v-598eef3f${_scopeId}><img class="icon-6-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_3.svg")} data-v-598eef3f${_scopeId}></span><span class="profile-icon icon-7" data-v-598eef3f${_scopeId}><img class="icon-7-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_3.svg")} data-v-598eef3f${_scopeId}></span></div><div class="profile-circle circle-sm" data-v-598eef3f${_scopeId}><span class="profile-icon icon-8" data-v-598eef3f${_scopeId}><img class="icon-8-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_4.svg")} data-v-598eef3f${_scopeId}></span><span class="profile-icon icon-9" data-v-598eef3f${_scopeId}><img class="icon-9-img"${ssrRenderAttr("src", asset_path.value + "images/home/profile_icon_4.svg")} data-v-598eef3f${_scopeId}></span></div></div><img class="folder-img"${ssrRenderAttr("src", asset_path.value + "images/home/folders.webp")} data-v-598eef3f${_scopeId}></div></div><div class="col-12 col-lg-6" data-v-598eef3f${_scopeId}><div class="content-inner text-center pt-sm-4 pt-lg-0 mt-sm-5 mt-lg-0" data-v-598eef3f${_scopeId}><div class="section-heading text-center mb-3" data-v-598eef3f${_scopeId}><h2 data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("We help brands grow smarter and faster."))}</h2><p class="d-none d-sm-block mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Through strategic marketing, scroll-stopping content, and data-driven social media, we turn attention into real business growth."))}</p><p class="d-block d-sm-none mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Through strategic marketing, scroll-stopping content, and data-driven social media, we turn attention into real business growth."))}</p></div><ul class="content-list text-left" data-v-598eef3f${_scopeId}><li class="single-content-list media py-2" data-v-598eef3f${_scopeId}><div class="content-icon pr-4" data-v-598eef3f${_scopeId}><span class="color-2" data-v-598eef3f${_scopeId}><i class="fas fa-angle-double-right" data-v-598eef3f${_scopeId}></i></span></div><div class="content-text media-body" data-v-598eef3f${_scopeId}><span data-v-598eef3f${_scopeId}><b data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Online Presence"))}</b><br data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("We build a strong, consistent digital presence that makes your brand instantly recognizable and impossible to ignore across all platforms."))}</span></div></li><li class="single-content-list media py-2" data-v-598eef3f${_scopeId}><div class="content-icon pr-4" data-v-598eef3f${_scopeId}><span class="color-2" data-v-598eef3f${_scopeId}><i class="fas fa-angle-double-right" data-v-598eef3f${_scopeId}></i></span></div><div class="content-text media-body" data-v-598eef3f${_scopeId}><span data-v-598eef3f${_scopeId}><b data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Marketing Strategy"))}</b><br data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("No random posts. No guesswork. We craft clear marketing strategies based on your goals, your audience, and what actually converts."))}</span></div></li><li class="single-content-list media py-2" data-v-598eef3f${_scopeId}><div class="content-icon pr-4" data-v-598eef3f${_scopeId}><span class="color-2" data-v-598eef3f${_scopeId}><i class="fas fa-angle-double-right" data-v-598eef3f${_scopeId}></i></span></div><div class="content-text media-body" data-v-598eef3f${_scopeId}><span data-v-598eef3f${_scopeId}><b data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Promote Local Sales"))}</b><br data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("We help local businesses win locally - targeted campaigns that drive foot traffic, leads, and real sales in your area."))}</span></div></li></ul>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("services.index"),
              class: "btn btn-bordered mt-4",
              "aria-label": trans("Learn More about our services"),
              title: trans("Learn More about our services")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Learn More"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Learn More")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div></div></section><section id="service" class="section service-area bg-grey ptb_150" data-v-598eef3f${_scopeId}><div class="shape shape-top" data-v-598eef3f${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none" fill="var(--theme-color-inverse)" data-v-598eef3f${_scopeId}><path class="shape-fill" d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
                c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
                c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z" data-v-598eef3f${_scopeId}></path></svg></div><div class="container" data-v-598eef3f${_scopeId}><div class="row justify-content-center" data-v-598eef3f${_scopeId}><div class="col-12 col-md-10 col-lg-7" data-v-598eef3f${_scopeId}><div class="section-heading text-center" data-v-598eef3f${_scopeId}><h2 data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("We provide the best digital services"))}</h2><p class="d-none d-sm-block mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("End-to-end digital services built to deliver results - strategy, design, and development that move your business forward."))}</p><p class="d-block d-sm-none mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("End-to-end digital services built around your goals."))}</p></div></div></div>`);
            if (serviceCategoryCards.value.length) {
              _push2(`<div class="row" data-v-598eef3f${_scopeId}><!--[-->`);
              ssrRenderList(serviceCategoryCards.value, (category) => {
                _push2(`<div class="col-12 col-md-6 col-lg-4" data-v-598eef3f${_scopeId}>`);
                _push2(ssrRenderComponent(ServiceCard, { service: category }, null, _parent2, _scopeId));
                _push2(`</div>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<div class="row" data-v-598eef3f${_scopeId}><div class="col-12 text-center text-muted" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("No service categories available at the moment."))}</div></div>`);
            }
            _push2(`</div><div class="shape shape-bottom" data-v-598eef3f${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none" fill="var(--theme-color-inverse)" data-v-598eef3f${_scopeId}><path class="shape-fill" d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z" data-v-598eef3f${_scopeId}></path></svg></div></section>`);
            if (portfolioProjects.value.length) {
              _push2(`<section id="portfolio" class="portfolio-area overflow-hidden ptb_100" data-v-598eef3f${_scopeId}><div class="container" data-v-598eef3f${_scopeId}><div class="row justify-content-center" data-v-598eef3f${_scopeId}><div class="col-12 col-md-10 col-lg-7" data-v-598eef3f${_scopeId}><div class="section-heading text-center" data-v-598eef3f${_scopeId}><h2 data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Our Recent Works"))}</h2><p class="d-none d-sm-block mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("A selection of projects where thoughtful strategy met clean execution and measurable results."))}</p><p class="d-block d-sm-none mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Projects where strategy meets execution."))}</p></div></div></div><div class="row justify-content-center text-center" data-v-598eef3f${_scopeId}><div class="col-12" data-v-598eef3f${_scopeId}><ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center mb-4 mb-md-5" data-v-598eef3f${_scopeId}><li class="nav-item" data-v-598eef3f${_scopeId}><button type="button" class="${ssrRenderClass([{ active: activeProjectFilter.value === "all" }, "nav-link"])}"${ssrRenderAttr("aria-label", trans("Show all projects"))}${ssrRenderAttr("title", trans("Show all projects"))} data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("All"))}</button></li><!--[-->`);
              ssrRenderList(projectServices.value, (service) => {
                _push2(`<li class="nav-item" data-v-598eef3f${_scopeId}><button type="button" class="${ssrRenderClass([{ active: activeProjectFilter.value === (service.slug || service.id) }, "nav-link"])}"${ssrRenderAttr("aria-label", trans("Filter projects by") + ": " + getServiceTitle(service))}${ssrRenderAttr("title", trans("Filter projects by") + ": " + getServiceTitle(service))} data-v-598eef3f${_scopeId}>${ssrInterpolate(getServiceTitle(service))}</button></li>`);
              });
              _push2(`<!--]--></ul></div></div><div class="row items portfolio-items" data-v-598eef3f${_scopeId}><!--[-->`);
              ssrRenderList(filteredPortfolioProjects.value, (project) => {
                _push2(`<div class="col-12 col-sm-6 col-lg-4 portfolio-item"${ssrRenderAttr("data-groups", getProjectGroups(project))} data-v-598eef3f${_scopeId}><div class="single-case-studies" data-v-598eef3f${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getProjectUrl(project)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img${ssrRenderAttr("src", project.image_link)}${ssrRenderAttr("alt", getProjectTitle(project))} data-v-598eef3f${_scopeId2}>`);
                    } else {
                      return [
                        createVNode("img", {
                          src: project.image_link,
                          alt: getProjectTitle(project)
                        }, null, 8, ["src", "alt"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(ssrRenderComponent(unref(Link), {
                  href: getProjectUrl(project),
                  class: "case-studies-overlay"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<span class="overlay-text text-center p-3" data-v-598eef3f${_scopeId2}><h3 class="text-white mb-3" data-v-598eef3f${_scopeId2}>${ssrInterpolate(getProjectTitle(project))}</h3><p class="text-white" data-v-598eef3f${_scopeId2}>${ssrInterpolate(truncate(getProjectDesc(project), 90))}</p></span>`);
                    } else {
                      return [
                        createVNode("span", { class: "overlay-text text-center p-3" }, [
                          createVNode("h3", { class: "text-white mb-3" }, toDisplayString(getProjectTitle(project)), 1),
                          createVNode("p", { class: "text-white" }, toDisplayString(truncate(getProjectDesc(project), 90)), 1)
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              });
              _push2(`<!--]--></div><div class="row justify-content-center" data-v-598eef3f${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("projects.index"),
                class: "btn btn-bordered mt-4 w-25",
                "aria-label": trans("View more projects"),
                title: trans("View more projects")
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(trans("View More"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(trans("View More")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
            if (testimonialList.value.length) {
              _push2(`<section id="review" class="section review-area bg-overlay ptb_100" data-v-598eef3f${_scopeId}><div class="container" data-v-598eef3f${_scopeId}><div class="row justify-content-center" data-v-598eef3f${_scopeId}><div class="col-12 col-md-10 col-lg-7" data-v-598eef3f${_scopeId}><div class="section-heading text-center" data-v-598eef3f${_scopeId}><h2 class="text-white" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("What our clients say"))}</h2><p class="text-white d-none d-sm-block mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Real feedback from teams we helped grow through design, development, and marketing."))}</p><p class="text-white d-block d-sm-none mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Real feedback from teams we support."))}</p></div></div></div><div class="row" data-v-598eef3f${_scopeId}><div class="client-reviews owl-carousel" data-v-598eef3f${_scopeId}><!--[-->`);
              ssrRenderList(testimonialList.value, (testimonial) => {
                _push2(`<div class="single-review p-5" data-v-598eef3f${_scopeId}><div class="review-content" data-v-598eef3f${_scopeId}><div class="review-text" data-v-598eef3f${_scopeId}><p data-v-598eef3f${_scopeId}>${ssrInterpolate(getTestimonialQuote(testimonial))}</p></div><div class="quot-icon" data-v-598eef3f${_scopeId}><img class="avatar-sm"${ssrRenderAttr("src", themePath.value + "img/quote.png")}${ssrRenderAttr("alt", trans("Quote icon"))} data-v-598eef3f${_scopeId}></div></div><div class="reviewer media mt-3" data-v-598eef3f${_scopeId}><div class="reviewer-thumb" data-v-598eef3f${_scopeId}></div><div class="reviewer-meta media-body align-self-center ml-4" data-v-598eef3f${_scopeId}><h5 class="reviewer-name color-primary mb-2" data-v-598eef3f${_scopeId}>${ssrInterpolate(getTestimonialName(testimonial))}</h5><h6 class="text-secondary fw-6" data-v-598eef3f${_scopeId}>${ssrInterpolate(getTestimonialPosition(testimonial))}</h6></div></div></div>`);
              });
              _push2(`<!--]--></div></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<section id="contact" class="contact-area ptb_100" data-v-598eef3f${_scopeId}><div class="container" data-v-598eef3f${_scopeId}><div class="row justify-content-between align-items-center" data-v-598eef3f${_scopeId}><div class="col-12 col-lg-5" data-v-598eef3f${_scopeId}><div class="section-heading text-center mb-3" data-v-598eef3f${_scopeId}><h2 data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Contact Us"))}</h2><p class="d-none d-sm-block mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Tell us about your project or ask a quick question - we reply fast and with clarity."))}</p><p class="d-block d-sm-none mt-4" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Tell us about your project and we'll reply fast."))}</p></div><div class="contact-us" data-v-598eef3f${_scopeId}><ul data-v-598eef3f${_scopeId}>`);
            if (contactPhone.value) {
              _push2(`<li class="contact-info color-1 bg-hover active hover-bottom text-center p-5 m-3" data-v-598eef3f${_scopeId}><span data-v-598eef3f${_scopeId}><i class="fas fa-mobile-alt fa-3x" data-v-598eef3f${_scopeId}></i></span><a class="d-block my-2"${ssrRenderAttr("href", `tel:${contactPhone.value}`)} data-v-598eef3f${_scopeId}><h3 data-v-598eef3f${_scopeId}>${ssrInterpolate(contactPhone.value)}</h3></a><p data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Call us for any inquiries"))}</p></li>`);
            } else {
              _push2(`<!---->`);
            }
            if (contactEmail.value) {
              _push2(`<li class="contact-info color-3 bg-hover active hover-bottom text-center p-5 m-3" data-v-598eef3f${_scopeId}><span data-v-598eef3f${_scopeId}><i class="fas fa-envelope-open-text fa-3x" data-v-598eef3f${_scopeId}></i></span><a class="d-block my-2"${ssrRenderAttr("href", `mailto:${contactEmail.value}`)} data-v-598eef3f${_scopeId}><h3 data-v-598eef3f${_scopeId}>${ssrInterpolate(contactEmail.value)}</h3></a><p data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Send us an email anytime"))}</p></li>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</ul></div></div><div class="col-12 col-lg-6 pt-4 pt-lg-0" data-v-598eef3f${_scopeId}><div class="contact-box text-center" data-v-598eef3f${_scopeId}><p class="mb-2" data-v-598eef3f${_scopeId}>${ssrInterpolate(trans("Fill out the form below and we'll get back to you as soon as possible"))}</p><form id="contact-form" method="POST" action="#" data-v-598eef3f${_scopeId}><div class="row" data-v-598eef3f${_scopeId}><div class="col-12" data-v-598eef3f${_scopeId}><div class="form-group" data-v-598eef3f${_scopeId}><input type="text" class="form-control" name="name"${ssrRenderAttr("placeholder", trans("Name"))} required="required" data-v-598eef3f${_scopeId}></div><div class="form-group" data-v-598eef3f${_scopeId}><input type="text" class="form-control" name="company"${ssrRenderAttr("placeholder", trans("Company Name"))} required="required" data-v-598eef3f${_scopeId}></div><div class="form-group" data-v-598eef3f${_scopeId}><input type="email" class="form-control" name="email"${ssrRenderAttr("placeholder", trans("Email"))} required="required" data-v-598eef3f${_scopeId}></div><div class="form-group" data-v-598eef3f${_scopeId}><input type="text" class="form-control" name="subject"${ssrRenderAttr("placeholder", trans("Phone"))} required="required" data-v-598eef3f${_scopeId}></div></div><div class="col-12" data-v-598eef3f${_scopeId}><div class="form-group" data-v-598eef3f${_scopeId}><textarea class="form-control" name="message"${ssrRenderAttr("placeholder", trans("Message"))} required="required" data-v-598eef3f${_scopeId}></textarea></div></div><div class="col-12" data-v-598eef3f${_scopeId}><button type="submit" class="btn btn-bordered active btn-block mt-3"${ssrRenderAttr("aria-label", trans("Send Message"))}${ssrRenderAttr("title", trans("Send Message"))} data-v-598eef3f${_scopeId}><span class="text-white pr-3" data-v-598eef3f${_scopeId}><i class="fas fa-paper-plane" aria-hidden="true" data-v-598eef3f${_scopeId}></i></span> ${ssrInterpolate(trans("Send Message"))}</button></div></div></form><p class="form-message" data-v-598eef3f${_scopeId}></p></div></div></div></div></section>`);
          } else {
            return [
              createVNode("section", {
                id: "home",
                class: "section welcome-area bg-overlay overflow-hidden d-flex align-items-center",
                style: heroBackground.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row align-items-center" }, [
                    createVNode("div", { class: "col-12 col-md-7" }, [
                      createVNode("div", { class: "welcome-intro" }, [
                        createVNode("h1", { class: "text-white" }, toDisplayString(seo.value.main_title), 1),
                        createVNode("p", { class: "text-white my-4" }, toDisplayString(seo.value.about_us), 1),
                        createVNode("div", { class: "button-group" }, [
                          createVNode(unref(Link), {
                            href: _ctx.route("services.index"),
                            class: "btn btn-bordered-white"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", { class: "bi bi-eye mx-1" }),
                              createTextVNode(" " + toDisplayString(trans("Explore Our Services")), 1)
                            ]),
                            _: 1
                          }, 8, ["href"]),
                          createVNode(unref(Link), {
                            href: _ctx.route("contact-us"),
                            class: "btn btn-bordered-white d-none d-sm-inline-block"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", { class: "bi bi-chat-square-dots mx-1" }),
                              createTextVNode(" " + toDisplayString(trans("Contact Us")), 1)
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-md-5" }, [
                      createVNode("div", { class: "welcome-thumb-wrapper mt-5 mt-md-0" }, [
                        createVNode("span", { class: "welcome-thumb-1" }, [
                          createVNode("img", {
                            class: "welcome-animation d-block ml-auto",
                            src: (asset_path.value + "images/home/thumb_1.webp").replace(/([^:]\/)\/+/g, "$1"),
                            alt: trans("Welcome image"),
                            loading: "lazy",
                            decoding: "async"
                          }, null, 8, ["src", "alt"])
                        ]),
                        createVNode("span", { class: "welcome-thumb-5" }, [
                          createVNode("img", {
                            class: "welcome-animation d-block",
                            src: (asset_path.value + "images/home/thumb_5.webp").replace(/([^:]\/)\/+/g, "$1"),
                            alt: trans("Welcome image"),
                            loading: "lazy",
                            decoding: "async"
                          }, null, 8, ["src", "alt"])
                        ]),
                        createVNode("span", { class: "welcome-thumb-6" }, [
                          createVNode("img", {
                            class: "welcome-animation d-block",
                            src: (asset_path.value + "images/home/thumb_6.webp").replace(/([^:]\/)\/+/g, "$1"),
                            alt: trans("Welcome image"),
                            loading: "lazy",
                            decoding: "async"
                          }, null, 8, ["src", "alt"])
                        ])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "shape shape-bottom" }, [
                  (openBlock(), createBlock("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 1000 100",
                    preserveAspectRatio: "none",
                    fill: "var(--theme-color-inverse)"
                  }, [
                    createVNode("path", {
                      class: "shape-fill",
                      d: "M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7\n        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4\n        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                    })
                  ]))
                ])
              ], 4),
              createVNode("section", { class: "section promo-area ptb_100" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-8" }, [
                      createVNode("div", { class: "section-heading text-center mb-4" }, [
                        createVNode("h2", null, toDisplayString(trans("Our Clients")), 1),
                        createVNode("p", { class: "mt-3" }, toDisplayString(trans("A glimpse of the partners who trust us")), 1)
                      ])
                    ])
                  ]),
                  clientsWithMinLength.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "swiper clients-swiper" }, [
                        createVNode("div", { class: "swiper-wrapper" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(clientsWithMinLength.value, (client, index) => {
                            return openBlock(), createBlock("div", {
                              key: client.id ? `${client.id}-${client._repeatKey || 0}` : index,
                              class: "swiper-slide text-center p-3"
                            }, [
                              client.link ? (openBlock(), createBlock("a", {
                                key: 0,
                                href: client.link,
                                target: "_blank",
                                rel: "noopener"
                              }, [
                                client.image ? (openBlock(), createBlock("img", {
                                  key: 0,
                                  src: storage_path.value + client.image,
                                  alt: translatedClientName(client),
                                  class: "img-fluid mx-auto d-block",
                                  loading: "lazy"
                                }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
                                  key: 1,
                                  class: "d-block"
                                }, toDisplayString(translatedClientName(client)), 1))
                              ], 8, ["href"])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                                client.image ? (openBlock(), createBlock("img", {
                                  key: 0,
                                  src: storage_path.value + client.image,
                                  alt: translatedClientName(client),
                                  class: "img-fluid mx-auto d-block",
                                  loading: "lazy"
                                }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
                                  key: 1,
                                  class: "d-block"
                                }, toDisplayString(translatedClientName(client)), 1))
                              ], 64))
                            ]);
                          }), 128))
                        ])
                      ])
                    ])
                  ])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "row"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "text-center text-muted" }, toDisplayString(trans("No clients available at the moment.")), 1)
                    ])
                  ]))
                ])
              ]),
              createVNode("section", { class: "section content-area bg-grey ptb_150" }, [
                createVNode("div", { class: "shape shape-top" }, [
                  (openBlock(), createBlock("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 1000 100",
                    preserveAspectRatio: "none",
                    fill: "var(--theme-color-inverse)"
                  }, [
                    createVNode("path", {
                      class: "shape-fill",
                      d: "M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7\n                c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4\n                c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                    })
                  ]))
                ]),
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-between" }, [
                    createVNode("div", { class: "col-12 col-lg-6" }, [
                      createVNode("div", { class: "content-inner text-center" }, [
                        createVNode("div", { class: "section-heading text-center mb-3" }, [
                          createVNode("h2", null, toDisplayString(trans("We build digital products that scale.")), 1),
                          createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("From clean code to scalable systems, we turn ideas into fast, secure, and future-ready software that grows with your business.")), 1),
                          createVNode("p", { class: "d-block d-sm-none mt-4" }, toDisplayString(trans("From clean code to scalable systems, we turn ideas into fast, secure, and future-ready software that grows with your business.")), 1)
                        ]),
                        createVNode("ul", { class: "content-list text-left" }, [
                          createVNode("li", { class: "single-content-list media py-2" }, [
                            createVNode("div", { class: "content-icon pr-4" }, [
                              createVNode("span", { class: "color-1" }, [
                                createVNode("i", { class: "fas fa-angle-double-right" })
                              ])
                            ]),
                            createVNode("div", { class: "content-text media-body" }, [
                              createVNode("span", null, [
                                createVNode("b", null, toDisplayString(trans("Web & System Development")), 1),
                                createVNode("br"),
                                createTextVNode(toDisplayString(trans("Custom websites and systems built for performance, security, and real-world usage - not just good looks.")), 1)
                              ])
                            ])
                          ]),
                          createVNode("li", { class: "single-content-list media py-2" }, [
                            createVNode("div", { class: "content-icon pr-4" }, [
                              createVNode("span", { class: "color-1" }, [
                                createVNode("i", { class: "fas fa-angle-double-right" })
                              ])
                            ]),
                            createVNode("div", { class: "content-text media-body" }, [
                              createVNode("span", null, [
                                createVNode("b", null, toDisplayString(trans("Mobile & Application Development")), 1),
                                createVNode("br"),
                                createTextVNode(toDisplayString(trans("Smart, user-friendly applications designed to scale, perform, and keep users coming back.")), 1)
                              ])
                            ])
                          ])
                        ]),
                        createVNode(unref(Link), {
                          href: _ctx.route("services.index"),
                          class: "btn btn-bordered mt-4",
                          "aria-label": trans("Learn More about our services"),
                          title: trans("Learn More about our services")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(trans("Learn More")), 1)
                          ]),
                          _: 1
                        }, 8, ["href", "aria-label", "title"])
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-lg-6" }, [
                      createVNode("div", { class: "service-thumb mx-auto pt-4 pt-lg-0" }, [
                        createVNode("img", {
                          src: asset_path.value + "images/home/coding.png",
                          alt: trans("Digital growth illustration")
                        }, null, 8, ["src", "alt"])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "shape shape-bottom" }, [
                  (openBlock(), createBlock("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 1000 100",
                    preserveAspectRatio: "none",
                    fill: "var(--theme-color-inverse)"
                  }, [
                    createVNode("path", {
                      class: "shape-fill",
                      d: "M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7\n        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4\n        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                    })
                  ]))
                ])
              ]),
              createVNode("section", { class: "section content-area ptb_150" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-between" }, [
                    createVNode("div", { class: "col-12 col-lg-6" }, [
                      createVNode("div", { class: "profile-circle-wrapper circle-animation d-none d-sm-block" }, [
                        createVNode("div", { class: "profile-inner" }, [
                          createVNode("div", { class: "profile-circle circle-lg" }, [
                            createVNode("span", { class: "profile-icon icon-1" }, [
                              createVNode("img", {
                                class: "icon-1-img",
                                src: asset_path.value + "images/home/profile_icon_1.svg"
                              }, null, 8, ["src"])
                            ]),
                            createVNode("span", { class: "profile-icon icon-2" }, [
                              createVNode("img", {
                                class: "icon-2-img",
                                src: asset_path.value + "images/home/profile_icon_2.svg"
                              }, null, 8, ["src"])
                            ]),
                            createVNode("span", { class: "profile-icon icon-3" }, [
                              createVNode("img", {
                                class: "icon-3-img",
                                src: asset_path.value + "images/home/profile_icon_1.svg"
                              }, null, 8, ["src"])
                            ]),
                            createVNode("span", { class: "profile-icon icon-4" }, [
                              createVNode("img", {
                                class: "icon-4-img",
                                src: asset_path.value + "images/home/profile_icon_2.svg"
                              }, null, 8, ["src"])
                            ])
                          ]),
                          createVNode("div", { class: "profile-circle circle-md" }, [
                            createVNode("span", { class: "profile-icon icon-5" }, [
                              createVNode("img", {
                                class: "icon-5-img",
                                src: asset_path.value + "images/home/profile_icon_3.svg"
                              }, null, 8, ["src"])
                            ]),
                            createVNode("span", { class: "profile-icon icon-6" }, [
                              createVNode("img", {
                                class: "icon-6-img",
                                src: asset_path.value + "images/home/profile_icon_3.svg"
                              }, null, 8, ["src"])
                            ]),
                            createVNode("span", { class: "profile-icon icon-7" }, [
                              createVNode("img", {
                                class: "icon-7-img",
                                src: asset_path.value + "images/home/profile_icon_3.svg"
                              }, null, 8, ["src"])
                            ])
                          ]),
                          createVNode("div", { class: "profile-circle circle-sm" }, [
                            createVNode("span", { class: "profile-icon icon-8" }, [
                              createVNode("img", {
                                class: "icon-8-img",
                                src: asset_path.value + "images/home/profile_icon_4.svg"
                              }, null, 8, ["src"])
                            ]),
                            createVNode("span", { class: "profile-icon icon-9" }, [
                              createVNode("img", {
                                class: "icon-9-img",
                                src: asset_path.value + "images/home/profile_icon_4.svg"
                              }, null, 8, ["src"])
                            ])
                          ])
                        ]),
                        createVNode("img", {
                          class: "folder-img",
                          src: asset_path.value + "images/home/folders.webp"
                        }, null, 8, ["src"])
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-lg-6" }, [
                      createVNode("div", { class: "content-inner text-center pt-sm-4 pt-lg-0 mt-sm-5 mt-lg-0" }, [
                        createVNode("div", { class: "section-heading text-center mb-3" }, [
                          createVNode("h2", null, toDisplayString(trans("We help brands grow smarter and faster.")), 1),
                          createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("Through strategic marketing, scroll-stopping content, and data-driven social media, we turn attention into real business growth.")), 1),
                          createVNode("p", { class: "d-block d-sm-none mt-4" }, toDisplayString(trans("Through strategic marketing, scroll-stopping content, and data-driven social media, we turn attention into real business growth.")), 1)
                        ]),
                        createVNode("ul", { class: "content-list text-left" }, [
                          createVNode("li", { class: "single-content-list media py-2" }, [
                            createVNode("div", { class: "content-icon pr-4" }, [
                              createVNode("span", { class: "color-2" }, [
                                createVNode("i", { class: "fas fa-angle-double-right" })
                              ])
                            ]),
                            createVNode("div", { class: "content-text media-body" }, [
                              createVNode("span", null, [
                                createVNode("b", null, toDisplayString(trans("Online Presence")), 1),
                                createVNode("br"),
                                createTextVNode(toDisplayString(trans("We build a strong, consistent digital presence that makes your brand instantly recognizable and impossible to ignore across all platforms.")), 1)
                              ])
                            ])
                          ]),
                          createVNode("li", { class: "single-content-list media py-2" }, [
                            createVNode("div", { class: "content-icon pr-4" }, [
                              createVNode("span", { class: "color-2" }, [
                                createVNode("i", { class: "fas fa-angle-double-right" })
                              ])
                            ]),
                            createVNode("div", { class: "content-text media-body" }, [
                              createVNode("span", null, [
                                createVNode("b", null, toDisplayString(trans("Marketing Strategy")), 1),
                                createVNode("br"),
                                createTextVNode(toDisplayString(trans("No random posts. No guesswork. We craft clear marketing strategies based on your goals, your audience, and what actually converts.")), 1)
                              ])
                            ])
                          ]),
                          createVNode("li", { class: "single-content-list media py-2" }, [
                            createVNode("div", { class: "content-icon pr-4" }, [
                              createVNode("span", { class: "color-2" }, [
                                createVNode("i", { class: "fas fa-angle-double-right" })
                              ])
                            ]),
                            createVNode("div", { class: "content-text media-body" }, [
                              createVNode("span", null, [
                                createVNode("b", null, toDisplayString(trans("Promote Local Sales")), 1),
                                createVNode("br"),
                                createTextVNode(toDisplayString(trans("We help local businesses win locally - targeted campaigns that drive foot traffic, leads, and real sales in your area.")), 1)
                              ])
                            ])
                          ])
                        ]),
                        createVNode(unref(Link), {
                          href: _ctx.route("services.index"),
                          class: "btn btn-bordered mt-4",
                          "aria-label": trans("Learn More about our services"),
                          title: trans("Learn More about our services")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(trans("Learn More")), 1)
                          ]),
                          _: 1
                        }, 8, ["href", "aria-label", "title"])
                      ])
                    ])
                  ])
                ])
              ]),
              createVNode("section", {
                id: "service",
                class: "section service-area bg-grey ptb_150"
              }, [
                createVNode("div", { class: "shape shape-top" }, [
                  (openBlock(), createBlock("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 1000 100",
                    preserveAspectRatio: "none",
                    fill: "var(--theme-color-inverse)"
                  }, [
                    createVNode("path", {
                      class: "shape-fill",
                      d: "M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7\n                c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4\n                c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                    })
                  ]))
                ]),
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-7" }, [
                      createVNode("div", { class: "section-heading text-center" }, [
                        createVNode("h2", null, toDisplayString(trans("We provide the best digital services")), 1),
                        createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("End-to-end digital services built to deliver results - strategy, design, and development that move your business forward.")), 1),
                        createVNode("p", { class: "d-block d-sm-none mt-4" }, toDisplayString(trans("End-to-end digital services built around your goals.")), 1)
                      ])
                    ])
                  ]),
                  serviceCategoryCards.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(serviceCategoryCards.value, (category) => {
                      return openBlock(), createBlock("div", {
                        key: category.id || category.slug,
                        class: "col-12 col-md-6 col-lg-4"
                      }, [
                        createVNode(ServiceCard, { service: category }, null, 8, ["service"])
                      ]);
                    }), 128))
                  ])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "row"
                  }, [
                    createVNode("div", { class: "col-12 text-center text-muted" }, toDisplayString(trans("No service categories available at the moment.")), 1)
                  ]))
                ]),
                createVNode("div", { class: "shape shape-bottom" }, [
                  (openBlock(), createBlock("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 1000 100",
                    preserveAspectRatio: "none",
                    fill: "var(--theme-color-inverse)"
                  }, [
                    createVNode("path", {
                      class: "shape-fill",
                      d: "M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7\n        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4\n        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                    })
                  ]))
                ])
              ]),
              portfolioProjects.value.length ? (openBlock(), createBlock("section", {
                key: 0,
                id: "portfolio",
                class: "portfolio-area overflow-hidden ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-7" }, [
                      createVNode("div", { class: "section-heading text-center" }, [
                        createVNode("h2", null, toDisplayString(trans("Our Recent Works")), 1),
                        createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("A selection of projects where thoughtful strategy met clean execution and measurable results.")), 1),
                        createVNode("p", { class: "d-block d-sm-none mt-4" }, toDisplayString(trans("Projects where strategy meets execution.")), 1)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row justify-content-center text-center" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center mb-4 mb-md-5" }, [
                        createVNode("li", { class: "nav-item" }, [
                          createVNode("button", {
                            type: "button",
                            class: ["nav-link", { active: activeProjectFilter.value === "all" }],
                            onClick: ($event) => activeProjectFilter.value = "all",
                            "aria-label": trans("Show all projects"),
                            title: trans("Show all projects")
                          }, toDisplayString(trans("All")), 11, ["onClick", "aria-label", "title"])
                        ]),
                        (openBlock(true), createBlock(Fragment, null, renderList(projectServices.value, (service) => {
                          return openBlock(), createBlock("li", {
                            key: service.id || service.slug,
                            class: "nav-item"
                          }, [
                            createVNode("button", {
                              type: "button",
                              class: ["nav-link", { active: activeProjectFilter.value === (service.slug || service.id) }],
                              onClick: ($event) => activeProjectFilter.value = service.slug || service.id,
                              "aria-label": trans("Filter projects by") + ": " + getServiceTitle(service),
                              title: trans("Filter projects by") + ": " + getServiceTitle(service)
                            }, toDisplayString(getServiceTitle(service)), 11, ["onClick", "aria-label", "title"])
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row items portfolio-items" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(filteredPortfolioProjects.value, (project) => {
                      return openBlock(), createBlock("div", {
                        key: project.id || project.slug,
                        class: "col-12 col-sm-6 col-lg-4 portfolio-item",
                        "data-groups": getProjectGroups(project)
                      }, [
                        createVNode("div", { class: "single-case-studies" }, [
                          createVNode(unref(Link), {
                            href: getProjectUrl(project)
                          }, {
                            default: withCtx(() => [
                              createVNode("img", {
                                src: project.image_link,
                                alt: getProjectTitle(project)
                              }, null, 8, ["src", "alt"])
                            ]),
                            _: 2
                          }, 1032, ["href"]),
                          createVNode(unref(Link), {
                            href: getProjectUrl(project),
                            class: "case-studies-overlay"
                          }, {
                            default: withCtx(() => [
                              createVNode("span", { class: "overlay-text text-center p-3" }, [
                                createVNode("h3", { class: "text-white mb-3" }, toDisplayString(getProjectTitle(project)), 1),
                                createVNode("p", { class: "text-white" }, toDisplayString(truncate(getProjectDesc(project), 90)), 1)
                              ])
                            ]),
                            _: 2
                          }, 1032, ["href"])
                        ])
                      ], 8, ["data-groups"]);
                    }), 128))
                  ]),
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("projects.index"),
                      class: "btn btn-bordered mt-4 w-25",
                      "aria-label": trans("View more projects"),
                      title: trans("View more projects")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(trans("View More")), 1)
                      ]),
                      _: 1
                    }, 8, ["href", "aria-label", "title"])
                  ])
                ])
              ])) : createCommentVNode("", true),
              testimonialList.value.length ? (openBlock(), createBlock("section", {
                key: 1,
                id: "review",
                class: "section review-area bg-overlay ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-7" }, [
                      createVNode("div", { class: "section-heading text-center" }, [
                        createVNode("h2", { class: "text-white" }, toDisplayString(trans("What our clients say")), 1),
                        createVNode("p", { class: "text-white d-none d-sm-block mt-4" }, toDisplayString(trans("Real feedback from teams we helped grow through design, development, and marketing.")), 1),
                        createVNode("p", { class: "text-white d-block d-sm-none mt-4" }, toDisplayString(trans("Real feedback from teams we support.")), 1)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "client-reviews owl-carousel" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(testimonialList.value, (testimonial) => {
                        return openBlock(), createBlock("div", {
                          key: testimonial.id,
                          class: "single-review p-5"
                        }, [
                          createVNode("div", { class: "review-content" }, [
                            createVNode("div", { class: "review-text" }, [
                              createVNode("p", null, toDisplayString(getTestimonialQuote(testimonial)), 1)
                            ]),
                            createVNode("div", { class: "quot-icon" }, [
                              createVNode("img", {
                                class: "avatar-sm",
                                src: themePath.value + "img/quote.png",
                                alt: trans("Quote icon")
                              }, null, 8, ["src", "alt"])
                            ])
                          ]),
                          createVNode("div", { class: "reviewer media mt-3" }, [
                            createVNode("div", { class: "reviewer-thumb" }),
                            createVNode("div", { class: "reviewer-meta media-body align-self-center ml-4" }, [
                              createVNode("h5", { class: "reviewer-name color-primary mb-2" }, toDisplayString(getTestimonialName(testimonial)), 1),
                              createVNode("h6", { class: "text-secondary fw-6" }, toDisplayString(getTestimonialPosition(testimonial)), 1)
                            ])
                          ])
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ])) : createCommentVNode("", true),
              createVNode("section", {
                id: "contact",
                class: "contact-area ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-between align-items-center" }, [
                    createVNode("div", { class: "col-12 col-lg-5" }, [
                      createVNode("div", { class: "section-heading text-center mb-3" }, [
                        createVNode("h2", null, toDisplayString(trans("Contact Us")), 1),
                        createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("Tell us about your project or ask a quick question - we reply fast and with clarity.")), 1),
                        createVNode("p", { class: "d-block d-sm-none mt-4" }, toDisplayString(trans("Tell us about your project and we'll reply fast.")), 1)
                      ]),
                      createVNode("div", { class: "contact-us" }, [
                        createVNode("ul", null, [
                          contactPhone.value ? (openBlock(), createBlock("li", {
                            key: 0,
                            class: "contact-info color-1 bg-hover active hover-bottom text-center p-5 m-3"
                          }, [
                            createVNode("span", null, [
                              createVNode("i", { class: "fas fa-mobile-alt fa-3x" })
                            ]),
                            createVNode("a", {
                              class: "d-block my-2",
                              href: `tel:${contactPhone.value}`
                            }, [
                              createVNode("h3", null, toDisplayString(contactPhone.value), 1)
                            ], 8, ["href"]),
                            createVNode("p", null, toDisplayString(trans("Call us for any inquiries")), 1)
                          ])) : createCommentVNode("", true),
                          contactEmail.value ? (openBlock(), createBlock("li", {
                            key: 1,
                            class: "contact-info color-3 bg-hover active hover-bottom text-center p-5 m-3"
                          }, [
                            createVNode("span", null, [
                              createVNode("i", { class: "fas fa-envelope-open-text fa-3x" })
                            ]),
                            createVNode("a", {
                              class: "d-block my-2",
                              href: `mailto:${contactEmail.value}`
                            }, [
                              createVNode("h3", null, toDisplayString(contactEmail.value), 1)
                            ], 8, ["href"]),
                            createVNode("p", null, toDisplayString(trans("Send us an email anytime")), 1)
                          ])) : createCommentVNode("", true)
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-lg-6 pt-4 pt-lg-0" }, [
                      createVNode("div", { class: "contact-box text-center" }, [
                        createVNode("p", { class: "mb-2" }, toDisplayString(trans("Fill out the form below and we'll get back to you as soon as possible")), 1),
                        createVNode("form", {
                          id: "contact-form",
                          method: "POST",
                          action: "#"
                        }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-12" }, [
                              createVNode("div", { class: "form-group" }, [
                                createVNode("input", {
                                  type: "text",
                                  class: "form-control",
                                  name: "name",
                                  placeholder: trans("Name"),
                                  required: "required"
                                }, null, 8, ["placeholder"])
                              ]),
                              createVNode("div", { class: "form-group" }, [
                                createVNode("input", {
                                  type: "text",
                                  class: "form-control",
                                  name: "company",
                                  placeholder: trans("Company Name"),
                                  required: "required"
                                }, null, 8, ["placeholder"])
                              ]),
                              createVNode("div", { class: "form-group" }, [
                                createVNode("input", {
                                  type: "email",
                                  class: "form-control",
                                  name: "email",
                                  placeholder: trans("Email"),
                                  required: "required"
                                }, null, 8, ["placeholder"])
                              ]),
                              createVNode("div", { class: "form-group" }, [
                                createVNode("input", {
                                  type: "text",
                                  class: "form-control",
                                  name: "subject",
                                  placeholder: trans("Phone"),
                                  required: "required"
                                }, null, 8, ["placeholder"])
                              ])
                            ]),
                            createVNode("div", { class: "col-12" }, [
                              createVNode("div", { class: "form-group" }, [
                                createVNode("textarea", {
                                  class: "form-control",
                                  name: "message",
                                  placeholder: trans("Message"),
                                  required: "required"
                                }, null, 8, ["placeholder"])
                              ])
                            ]),
                            createVNode("div", { class: "col-12" }, [
                              createVNode("button", {
                                type: "submit",
                                class: "btn btn-bordered active btn-block mt-3",
                                "aria-label": trans("Send Message"),
                                title: trans("Send Message")
                              }, [
                                createVNode("span", { class: "text-white pr-3" }, [
                                  createVNode("i", {
                                    class: "fas fa-paper-plane",
                                    "aria-hidden": "true"
                                  })
                                ]),
                                createTextVNode(" " + toDisplayString(trans("Send Message")), 1)
                              ], 8, ["aria-label", "title"])
                            ])
                          ])
                        ]),
                        createVNode("p", { class: "form-message" })
                      ])
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$m = _sfc_main$m.setup;
_sfc_main$m.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Base/resources/assets/js/Pages/Index.vue");
  return _sfc_setup$m ? _sfc_setup$m(props, ctx) : void 0;
};
const Index$2 = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["__scopeId", "data-v-598eef3f"]]);
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$2
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$l = {
  __name: "AboutUs",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const asset_path = computed(() => page.props.asset_path || "");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => ({ backgroundImage: `url('${asset_path.value}/images/about_us.png')` }));
    const locale = computed(() => page.props.locale || "en");
    const testimonials = computed(() => {
      const source = page.props.testimonials || { data: [], links: [], last_page: 1 };
      const data = Array.isArray(source.data) ? source.data.filter((testimonial) => testimonial && testimonial.id) : [];
      return {
        ...source,
        data
      };
    });
    const testimonialList = computed(() => testimonials.value.data.slice(0, 3));
    const translateField = (value) => {
      if (!value) {
        return "";
      }
      if (typeof value === "string") {
        return value;
      }
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        if (value[loc]) {
          return value[loc];
        }
        return value.en || value[Object.keys(value)[0]] || "";
      }
      return "";
    };
    const getTestimonialName = (testimonial) => translateField(testimonial == null ? void 0 : testimonial.name) || (testimonial == null ? void 0 : testimonial.name) || "";
    const getTestimonialPosition = (testimonial) => translateField(testimonial == null ? void 0 : testimonial.position) || (testimonial == null ? void 0 : testimonial.position) || "";
    const getTestimonialQuote = (testimonial) => translateField(testimonial == null ? void 0 : testimonial.quote) || (testimonial == null ? void 0 : testimonial.quote) || "";
    onMounted(() => {
      nextTick(() => {
        if (testimonialList.value.length && window.jQuery && window.jQuery.fn && window.jQuery.fn.owlCarousel) {
          const $ = window.jQuery;
          const $reviews = $(".client-reviews.owl-carousel");
          if ($reviews.length && !$reviews.hasClass("owl-loaded")) {
            $reviews.owlCarousel({
              rtl: locale.value === "ar",
              loop: true,
              center: true,
              margin: 40,
              nav: false,
              dots: false,
              smartSpeed: 1e3,
              autoplay: true,
              autoplayTimeout: 4e3,
              animateOut: "slideOutDown",
              animateIn: "flipInX",
              responsive: {
                0: { items: 1 },
                576: { items: 1 },
                768: { items: 2 },
                992: { items: 3 }
              }
            });
          }
        }
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("About Us"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("About Us")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-5c0dd276${_scopeId}><div class="container" data-v-5c0dd276${_scopeId}><div class="row" data-v-5c0dd276${_scopeId}><div class="col-12" data-v-5c0dd276${_scopeId}><div class="breadcrumb-content text-center" data-v-5c0dd276${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("About Us"))}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-5c0dd276${_scopeId}><li class="breadcrumb-item" data-v-5c0dd276${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("About Us"))}</li></ol></div></div></div></div></section><section class="section about-area ptb_50" data-v-5c0dd276${_scopeId}><div class="container" data-v-5c0dd276${_scopeId}><div class="row justify-content-between align-items-center" data-v-5c0dd276${_scopeId}><div class="col-12 col-lg-6" data-v-5c0dd276${_scopeId}><div class="about-thumb text-center" data-v-5c0dd276${_scopeId}>`);
            if (settings.value.about_us_img1) {
              _push2(`<img${ssrRenderAttr("src", storage_path.value + settings.value.about_us_img1)} alt="About Sham Media" data-v-5c0dd276${_scopeId}>`);
            } else {
              _push2(`<img${ssrRenderAttr("src", asset_path.value + "images/about-us/about_thumb_1.jpg")} alt="About Sham Media" data-v-5c0dd276${_scopeId}>`);
            }
            _push2(`</div></div><div class="col-12 col-lg-6" data-v-5c0dd276${_scopeId}><div class="about-content section-heading text-center text-lg-left pl-md-4 mt-5 mt-lg-0 mb-0" data-v-5c0dd276${_scopeId}><h2 class="mb-3" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Your Partner In Success"))}</h2><p data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Sham Media is your ideal destination for providing integrated and innovative solutions in the world of marketing and advertising. We work to achieve your vision through professional services that include high-quality photography and editing, thoughtful digital marketing, and efficient social media campaign management that ensures your digital excellence."))}</p><br data-v-5c0dd276${_scopeId}><p data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("We also provide advanced programming solutions, creative motion graphics designs, and 3D engineering designs that add a unique touch to your projects. Our goal is to enhance your brand identity in a professional manner that reflects your ambitions and achieves the success you deserve."))}</p><div class="couter-area mt-5" data-v-5c0dd276${_scopeId}><div class="single-counter d-block d-md-inline-block m-4 m-md-2" data-v-5c0dd276${_scopeId}><div class="counter-inner" data-v-5c0dd276${_scopeId}><div class="counter-item d-inline-block mb-3" data-v-5c0dd276${_scopeId}><span class="counter color-1 fw-7" data-v-5c0dd276${_scopeId}>${ssrInterpolate(settings.value.happy_clients || 17)}</span><span class="color-1 fw-7" data-v-5c0dd276${_scopeId}>+</span></div></div><h4 class="text-uppercase fw-7" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Happy Clients"))}</h4></div><div class="single-counter d-block d-md-inline-block m-4 m-md-2" data-v-5c0dd276${_scopeId}><div class="counter-inner" data-v-5c0dd276${_scopeId}><div class="counter-item d-inline-block mb-3" data-v-5c0dd276${_scopeId}><span class="counter color-2 fw-7" data-v-5c0dd276${_scopeId}>${ssrInterpolate(settings.value.projects_completed || 30)}</span><span class="color-2 fw-7" data-v-5c0dd276${_scopeId}>+</span></div></div><h4 class="text-uppercase fw-7" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Projects Completed"))}</h4></div><div class="single-counter d-block d-md-inline-block m-4 m-md-2" data-v-5c0dd276${_scopeId}><div class="counter-inner" data-v-5c0dd276${_scopeId}><div class="counter-item d-inline-block mb-3" data-v-5c0dd276${_scopeId}><span class="counter color-3 fw-7" data-v-5c0dd276${_scopeId}>${ssrInterpolate(settings.value.running_projects || 20)}</span><span class="color-3 fw-7" data-v-5c0dd276${_scopeId}>+</span></div></div><h4 class="text-uppercase fw-7" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Running Projects"))}</h4></div></div></div></div></div></div></section>`);
            if (testimonialList.value.length) {
              _push2(`<section id="review" class="section review-area bg-overlay ptb_100" data-v-5c0dd276${_scopeId}><div class="container" data-v-5c0dd276${_scopeId}><div class="row justify-content-center" data-v-5c0dd276${_scopeId}><div class="col-12 col-md-10 col-lg-7" data-v-5c0dd276${_scopeId}><div class="section-heading text-center" data-v-5c0dd276${_scopeId}><h2 class="text-white" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("What our clients say"))}</h2><p class="text-white d-none d-sm-block mt-4" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Real feedback from teams we helped grow through design, development, and marketing."))}</p><p class="text-white d-block d-sm-none mt-4" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Real feedback from teams we support."))}</p></div></div></div><div class="row" data-v-5c0dd276${_scopeId}><div class="client-reviews owl-carousel" data-v-5c0dd276${_scopeId}><!--[-->`);
              ssrRenderList(testimonialList.value, (testimonial) => {
                _push2(`<div class="single-review p-5" data-v-5c0dd276${_scopeId}><div class="review-content" data-v-5c0dd276${_scopeId}><div class="review-text" data-v-5c0dd276${_scopeId}><p data-v-5c0dd276${_scopeId}>${ssrInterpolate(getTestimonialQuote(testimonial))}</p></div><div class="quot-icon" data-v-5c0dd276${_scopeId}><img class="avatar-sm"${ssrRenderAttr("src", asset_path.value + "site/img/quote.png")}${ssrRenderAttr("alt", trans("Quote icon"))} data-v-5c0dd276${_scopeId}></div></div><div class="reviewer media mt-3" data-v-5c0dd276${_scopeId}><div class="reviewer-thumb" data-v-5c0dd276${_scopeId}></div><div class="reviewer-meta media-body align-self-center ml-4" data-v-5c0dd276${_scopeId}><h5 class="reviewer-name color-primary mb-2" data-v-5c0dd276${_scopeId}>${ssrInterpolate(getTestimonialName(testimonial))}</h5><h6 class="text-secondary fw-6" data-v-5c0dd276${_scopeId}>${ssrInterpolate(getTestimonialPosition(testimonial))}</h6></div></div></div>`);
              });
              _push2(`<!--]--></div></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<section class="section cta-section ptb_100" data-v-5c0dd276${_scopeId}><div class="container" data-v-5c0dd276${_scopeId}><div class="row justify-content-center" data-v-5c0dd276${_scopeId}><div class="col-12 col-lg-8 text-center" data-v-5c0dd276${_scopeId}><h2 class="mb-4" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Start with us now"))}</h2><p class="mb-5" data-v-5c0dd276${_scopeId}>${ssrInterpolate(trans("Ready to develop your digital presence? Sham Media team is ready to build an integrated marketing plan that suits your goals and budget. Start your journey now or contact us for a customized consultation."))}</p><div class="cta-buttons d-flex flex-wrap justify-content-center gap-3" data-v-5c0dd276${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("services.index"),
              class: "btn btn-primary btn-lg mx-1",
              "aria-label": trans("Start your marketing journey"),
              title: trans("Start your marketing journey")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Start your marketing journey"))} <i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left ms-2" : "fas fa-arrow-right ms-2")}" data-v-5c0dd276${_scopeId2}></i>`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Start your marketing journey")) + " ", 1),
                    createVNode("i", {
                      class: locale.value === "ar" ? "fas fa-arrow-left ms-2" : "fas fa-arrow-right ms-2"
                    }, null, 2)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("contact-us"),
              class: "btn btn-outline-secondary btn-lg",
              "aria-label": trans("Contact us now"),
              title: trans("Contact us now")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Contact us now"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Contact us now")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div></div></section>`);
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(trans("About Us")), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(trans("About Us")), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "section about-area ptb_50" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-between align-items-center" }, [
                    createVNode("div", { class: "col-12 col-lg-6" }, [
                      createVNode("div", { class: "about-thumb text-center" }, [
                        settings.value.about_us_img1 ? (openBlock(), createBlock("img", {
                          key: 0,
                          src: storage_path.value + settings.value.about_us_img1,
                          alt: "About Sham Media"
                        }, null, 8, ["src"])) : (openBlock(), createBlock("img", {
                          key: 1,
                          src: asset_path.value + "images/about-us/about_thumb_1.jpg",
                          alt: "About Sham Media"
                        }, null, 8, ["src"]))
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-lg-6" }, [
                      createVNode("div", { class: "about-content section-heading text-center text-lg-left pl-md-4 mt-5 mt-lg-0 mb-0" }, [
                        createVNode("h2", { class: "mb-3" }, toDisplayString(trans("Your Partner In Success")), 1),
                        createVNode("p", null, toDisplayString(trans("Sham Media is your ideal destination for providing integrated and innovative solutions in the world of marketing and advertising. We work to achieve your vision through professional services that include high-quality photography and editing, thoughtful digital marketing, and efficient social media campaign management that ensures your digital excellence.")), 1),
                        createVNode("br"),
                        createVNode("p", null, toDisplayString(trans("We also provide advanced programming solutions, creative motion graphics designs, and 3D engineering designs that add a unique touch to your projects. Our goal is to enhance your brand identity in a professional manner that reflects your ambitions and achieves the success you deserve.")), 1),
                        createVNode("div", { class: "couter-area mt-5" }, [
                          createVNode("div", { class: "single-counter d-block d-md-inline-block m-4 m-md-2" }, [
                            createVNode("div", { class: "counter-inner" }, [
                              createVNode("div", { class: "counter-item d-inline-block mb-3" }, [
                                createVNode("span", { class: "counter color-1 fw-7" }, toDisplayString(settings.value.happy_clients || 17), 1),
                                createVNode("span", { class: "color-1 fw-7" }, "+")
                              ])
                            ]),
                            createVNode("h4", { class: "text-uppercase fw-7" }, toDisplayString(trans("Happy Clients")), 1)
                          ]),
                          createVNode("div", { class: "single-counter d-block d-md-inline-block m-4 m-md-2" }, [
                            createVNode("div", { class: "counter-inner" }, [
                              createVNode("div", { class: "counter-item d-inline-block mb-3" }, [
                                createVNode("span", { class: "counter color-2 fw-7" }, toDisplayString(settings.value.projects_completed || 30), 1),
                                createVNode("span", { class: "color-2 fw-7" }, "+")
                              ])
                            ]),
                            createVNode("h4", { class: "text-uppercase fw-7" }, toDisplayString(trans("Projects Completed")), 1)
                          ]),
                          createVNode("div", { class: "single-counter d-block d-md-inline-block m-4 m-md-2" }, [
                            createVNode("div", { class: "counter-inner" }, [
                              createVNode("div", { class: "counter-item d-inline-block mb-3" }, [
                                createVNode("span", { class: "counter color-3 fw-7" }, toDisplayString(settings.value.running_projects || 20), 1),
                                createVNode("span", { class: "color-3 fw-7" }, "+")
                              ])
                            ]),
                            createVNode("h4", { class: "text-uppercase fw-7" }, toDisplayString(trans("Running Projects")), 1)
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ]),
              testimonialList.value.length ? (openBlock(), createBlock("section", {
                key: 0,
                id: "review",
                class: "section review-area bg-overlay ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-7" }, [
                      createVNode("div", { class: "section-heading text-center" }, [
                        createVNode("h2", { class: "text-white" }, toDisplayString(trans("What our clients say")), 1),
                        createVNode("p", { class: "text-white d-none d-sm-block mt-4" }, toDisplayString(trans("Real feedback from teams we helped grow through design, development, and marketing.")), 1),
                        createVNode("p", { class: "text-white d-block d-sm-none mt-4" }, toDisplayString(trans("Real feedback from teams we support.")), 1)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "client-reviews owl-carousel" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(testimonialList.value, (testimonial) => {
                        return openBlock(), createBlock("div", {
                          key: testimonial.id,
                          class: "single-review p-5"
                        }, [
                          createVNode("div", { class: "review-content" }, [
                            createVNode("div", { class: "review-text" }, [
                              createVNode("p", null, toDisplayString(getTestimonialQuote(testimonial)), 1)
                            ]),
                            createVNode("div", { class: "quot-icon" }, [
                              createVNode("img", {
                                class: "avatar-sm",
                                src: asset_path.value + "site/img/quote.png",
                                alt: trans("Quote icon")
                              }, null, 8, ["src", "alt"])
                            ])
                          ]),
                          createVNode("div", { class: "reviewer media mt-3" }, [
                            createVNode("div", { class: "reviewer-thumb" }),
                            createVNode("div", { class: "reviewer-meta media-body align-self-center ml-4" }, [
                              createVNode("h5", { class: "reviewer-name color-primary mb-2" }, toDisplayString(getTestimonialName(testimonial)), 1),
                              createVNode("h6", { class: "text-secondary fw-6" }, toDisplayString(getTestimonialPosition(testimonial)), 1)
                            ])
                          ])
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ])) : createCommentVNode("", true),
              createVNode("section", { class: "section cta-section ptb_100" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-lg-8 text-center" }, [
                      createVNode("h2", { class: "mb-4" }, toDisplayString(trans("Start with us now")), 1),
                      createVNode("p", { class: "mb-5" }, toDisplayString(trans("Ready to develop your digital presence? Sham Media team is ready to build an integrated marketing plan that suits your goals and budget. Start your journey now or contact us for a customized consultation.")), 1),
                      createVNode("div", { class: "cta-buttons d-flex flex-wrap justify-content-center gap-3" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("services.index"),
                          class: "btn btn-primary btn-lg mx-1",
                          "aria-label": trans("Start your marketing journey"),
                          title: trans("Start your marketing journey")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(trans("Start your marketing journey")) + " ", 1),
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-left ms-2" : "fas fa-arrow-right ms-2"
                            }, null, 2)
                          ]),
                          _: 1
                        }, 8, ["href", "aria-label", "title"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("contact-us"),
                          class: "btn btn-outline-secondary btn-lg",
                          "aria-label": trans("Contact us now"),
                          title: trans("Contact us now")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(trans("Contact us now")), 1)
                          ]),
                          _: 1
                        }, 8, ["href", "aria-label", "title"])
                      ])
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$l = _sfc_main$l.setup;
_sfc_main$l.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Cms/resources/assets/js/Pages/AboutUs.vue");
  return _sfc_setup$l ? _sfc_setup$l(props, ctx) : void 0;
};
const AboutUs = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["__scopeId", "data-v-5c0dd276"]]);
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: AboutUs
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$k = {
  __name: "BlogIndex",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const locale = computed(() => page.props.locale || "en");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const blogs = computed(() => page.props.blogs || { data: [], links: [], last_page: 1 });
    const categories = computed(() => page.props.categories || []);
    const filters = computed(() => page.props.filters || {});
    const activeCategorySlug = computed(() => filters.value.category || "");
    const formatDate = (dateString) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      if (Number.isNaN(date.getTime())) return dateString;
      return date.toLocaleDateString();
    };
    const truncate = (text, length = 100) => {
      if (!text) return "";
      return text.length > length ? `${text.slice(0, length)}...` : text;
    };
    const getBlogTitle = (blog) => {
      if (!blog || !blog.title) return "";
      if (typeof blog.title === "string") return blog.title;
      if (typeof blog.title === "object") {
        return blog.title[locale.value] || blog.title["en"] || blog.title[Object.keys(blog.title)[0]] || "";
      }
      return "";
    };
    const getBlogDescription = (blog) => {
      if (!blog || !blog.description) return "";
      if (typeof blog.description === "string") return blog.description;
      if (typeof blog.description === "object") {
        return blog.description[locale.value] || blog.description["en"] || blog.description[Object.keys(blog.description)[0]] || "";
      }
      return "";
    };
    const getBlogUrl = (blog) => {
      if (!blog || !blog.slug) return "#";
      try {
        return route("blogs.show", blog.slug);
      } catch (e) {
        return "#";
      }
    };
    const getCategoryName = (category) => {
      if (!category || !category.name) return "";
      if (typeof category.name === "string") return category.name;
      if (typeof category.name === "object") {
        return category.name[locale.value] || category.name["en"] || category.name[Object.keys(category.name)[0]] || "";
      }
      return "";
    };
    const getCategoryUrl = (category) => {
      if (!category || !category.slug) {
        return route("blogs.index");
      }
      try {
        return route("blogs.index", { category: category.slug });
      } catch (e) {
        return route("blogs.index");
      }
    };
    const pagination = computed(() => {
      var _a, _b, _c;
      const links = ((_a = blogs.value) == null ? void 0 : _a.links) || [];
      const pages = links.slice(1, -1).filter((link) => link.url && /^[0-9]+$/.test(link.label));
      return {
        prev: ((_b = links[0]) == null ? void 0 : _b.url) || null,
        next: ((_c = links[links.length - 1]) == null ? void 0 : _c.url) || null,
        pages
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${trans("Blogs")} | ${seo.value.website_name}`,
        description: `${trans("Browse our latest blog posts and articles")} - ${seo.value.website_desc || ""}`,
        type: "website"
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-37f2ce31${_scopeId}><div class="container" data-v-37f2ce31${_scopeId}><div class="row" data-v-37f2ce31${_scopeId}><div class="col-12" data-v-37f2ce31${_scopeId}><div class="breadcrumb-content text-center" data-v-37f2ce31${_scopeId}><h2 class="text-white text-uppercase mb-3 breadcrumb-title" data-v-37f2ce31${_scopeId}>${ssrInterpolate(trans("Blogs"))}</h2><ol class="breadcrumb d-flex justify-content-center flex-wrap" data-v-37f2ce31${_scopeId}><li class="breadcrumb-item" data-v-37f2ce31${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-37f2ce31${_scopeId}>${ssrInterpolate(trans("Blogs"))}</li></ol></div></div></div></div></section><section id="blog" class="section blog-area ptb_100" data-v-37f2ce31${_scopeId}><div class="container" data-v-37f2ce31${_scopeId}>`);
            if (categories.value.length) {
              _push2(`<div class="row mb-4 mb-md-5" data-v-37f2ce31${_scopeId}><div class="col-12" data-v-37f2ce31${_scopeId}><div class="category-tabs-wrapper" data-v-37f2ce31${_scopeId}><ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center category-tabs" data-v-37f2ce31${_scopeId}><li class="nav-item" data-v-37f2ce31${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("blogs.index"),
                class: ["nav-link", { active: !activeCategorySlug.value }]
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(trans("All"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(trans("All")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</li><!--[-->`);
              ssrRenderList(categories.value, (category) => {
                _push2(`<li class="nav-item" data-v-37f2ce31${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getCategoryUrl(category),
                  class: ["nav-link", { active: activeCategorySlug.value === category.slug }]
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(getCategoryName(category))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(getCategoryName(category)), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="row" data-v-37f2ce31${_scopeId}>`);
            if (blogs.value.data && blogs.value.data.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(blogs.value.data, (blog, index) => {
                _push2(`<div class="${ssrRenderClass(["col-12", "col-md-6", "col-lg-4", index % 3 !== 2 ? "res-margin" : ""])}" data-v-37f2ce31${_scopeId}><div class="single-blog" data-v-37f2ce31${_scopeId}><div class="blog-thumb" data-v-37f2ce31${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getBlogUrl(blog)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img${ssrRenderAttr("src", blog.image_link)}${ssrRenderAttr("alt", getBlogTitle(blog))} data-v-37f2ce31${_scopeId2}>`);
                    } else {
                      return [
                        createVNode("img", {
                          src: blog.image_link,
                          alt: getBlogTitle(blog)
                        }, null, 8, ["src", "alt"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div><div class="blog-content" data-v-37f2ce31${_scopeId}><ul class="meta-info d-flex justify-content-between" data-v-37f2ce31${_scopeId}><li data-v-37f2ce31${_scopeId}>${ssrInterpolate(trans("By"))} <a href="#" data-v-37f2ce31${_scopeId}>${ssrInterpolate(trans("Admin"))}</a></li><li data-v-37f2ce31${_scopeId}><a href="#" data-v-37f2ce31${_scopeId}>${ssrInterpolate(blog.created_at_formatted || formatDate(blog.created_at))}</a></li></ul><h3 class="blog-title my-3" data-v-37f2ce31${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getBlogUrl(blog)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(truncate(getBlogTitle(blog), 50))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(truncate(getBlogTitle(blog), 50)), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</h3><p data-v-37f2ce31${_scopeId}>${ssrInterpolate(truncate(getBlogDescription(blog), 75))}</p>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getBlogUrl(blog),
                  class: "blog-btn mt-3",
                  "aria-label": trans("Read More") + ": " + getBlogTitle(blog),
                  title: trans("Read More") + ": " + getBlogTitle(blog)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(trans("Read More"))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(trans("Read More")), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div></div>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="col-12" data-v-37f2ce31${_scopeId}><div class="text-center py-5" data-v-37f2ce31${_scopeId}><h3 class="text-muted" data-v-37f2ce31${_scopeId}>${ssrInterpolate(trans("No blogs found"))} <i class="fa fa-times text-danger" data-v-37f2ce31${_scopeId}></i></h3></div></div>`);
            }
            _push2(`</div>`);
            if (blogs.value.last_page > 1) {
              _push2(`<div class="row mt-4" data-v-37f2ce31${_scopeId}><div class="col-12" data-v-37f2ce31${_scopeId}><ul class="pagination justify-content-center flex-wrap" data-v-37f2ce31${_scopeId}><li class="${ssrRenderClass(["px-1", !pagination.value.prev ? "disabled" : ""])}" data-v-37f2ce31${_scopeId}>`);
              if (pagination.value.prev) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.prev,
                  "aria-label": "Previous",
                  class: "pagination-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-37f2ce31${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Previous" class="pagination-link" data-v-37f2ce31${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-37f2ce31${_scopeId}></i></a>`);
              }
              _push2(`</li><!--[-->`);
              ssrRenderList(pagination.value.pages, (link) => {
                _push2(`<li class="${ssrRenderClass(["px-1", link.active ? "active" : ""])}" data-v-37f2ce31${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: link.url,
                  class: "pagination-link",
                  "aria-label": trans("Go to page") + " " + link.label,
                  title: trans("Go to page") + " " + link.label
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(link.label)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(link.label), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--><li class="${ssrRenderClass(["px-1", !pagination.value.next ? "disabled" : ""])}" data-v-37f2ce31${_scopeId}>`);
              if (pagination.value.next) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.next,
                  "aria-label": "Next",
                  class: "pagination-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-37f2ce31${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Next" class="pagination-link" data-v-37f2ce31${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-37f2ce31${_scopeId}></i></a>`);
              }
              _push2(`</li></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section>`);
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3 breadcrumb-title" }, toDisplayString(trans("Blogs")), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center flex-wrap" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(trans("Blogs")), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", {
                id: "blog",
                class: "section blog-area ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  categories.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row mb-4 mb-md-5"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "category-tabs-wrapper" }, [
                        createVNode("ul", { class: "nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center category-tabs" }, [
                          createVNode("li", { class: "nav-item" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("blogs.index"),
                              class: ["nav-link", { active: !activeCategorySlug.value }]
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("All")), 1)
                              ]),
                              _: 1
                            }, 8, ["href", "class"])
                          ]),
                          (openBlock(true), createBlock(Fragment, null, renderList(categories.value, (category) => {
                            return openBlock(), createBlock("li", {
                              key: category.id || category.slug,
                              class: "nav-item"
                            }, [
                              createVNode(unref(Link), {
                                href: getCategoryUrl(category),
                                class: ["nav-link", { active: activeCategorySlug.value === category.slug }]
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(getCategoryName(category)), 1)
                                ]),
                                _: 2
                              }, 1032, ["href", "class"])
                            ]);
                          }), 128))
                        ])
                      ])
                    ])
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "row" }, [
                    blogs.value.data && blogs.value.data.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(blogs.value.data, (blog, index) => {
                      return openBlock(), createBlock("div", {
                        key: blog.id,
                        class: ["col-12", "col-md-6", "col-lg-4", index % 3 !== 2 ? "res-margin" : ""]
                      }, [
                        createVNode("div", { class: "single-blog" }, [
                          createVNode("div", { class: "blog-thumb" }, [
                            createVNode(unref(Link), {
                              href: getBlogUrl(blog)
                            }, {
                              default: withCtx(() => [
                                createVNode("img", {
                                  src: blog.image_link,
                                  alt: getBlogTitle(blog)
                                }, null, 8, ["src", "alt"])
                              ]),
                              _: 2
                            }, 1032, ["href"])
                          ]),
                          createVNode("div", { class: "blog-content" }, [
                            createVNode("ul", { class: "meta-info d-flex justify-content-between" }, [
                              createVNode("li", null, [
                                createTextVNode(toDisplayString(trans("By")) + " ", 1),
                                createVNode("a", { href: "#" }, toDisplayString(trans("Admin")), 1)
                              ]),
                              createVNode("li", null, [
                                createVNode("a", { href: "#" }, toDisplayString(blog.created_at_formatted || formatDate(blog.created_at)), 1)
                              ])
                            ]),
                            createVNode("h3", { class: "blog-title my-3" }, [
                              createVNode(unref(Link), {
                                href: getBlogUrl(blog)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(truncate(getBlogTitle(blog), 50)), 1)
                                ]),
                                _: 2
                              }, 1032, ["href"])
                            ]),
                            createVNode("p", null, toDisplayString(truncate(getBlogDescription(blog), 75)), 1),
                            createVNode(unref(Link), {
                              href: getBlogUrl(blog),
                              class: "blog-btn mt-3",
                              "aria-label": trans("Read More") + ": " + getBlogTitle(blog),
                              title: trans("Read More") + ": " + getBlogTitle(blog)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Read More")), 1)
                              ]),
                              _: 1
                            }, 8, ["href", "aria-label", "title"])
                          ])
                        ])
                      ], 2);
                    }), 128)) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "col-12"
                    }, [
                      createVNode("div", { class: "text-center py-5" }, [
                        createVNode("h3", { class: "text-muted" }, [
                          createTextVNode(toDisplayString(trans("No blogs found")) + " ", 1),
                          createVNode("i", { class: "fa fa-times text-danger" })
                        ])
                      ])
                    ]))
                  ]),
                  blogs.value.last_page > 1 ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "row mt-4"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "pagination justify-content-center flex-wrap" }, [
                        createVNode("li", {
                          class: ["px-1", !pagination.value.prev ? "disabled" : ""]
                        }, [
                          pagination.value.prev ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.prev,
                            "aria-label": "Previous",
                            class: "pagination-link"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Previous",
                            class: "pagination-link"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                            }, null, 2)
                          ]))
                        ], 2),
                        (openBlock(true), createBlock(Fragment, null, renderList(pagination.value.pages, (link) => {
                          return openBlock(), createBlock("li", {
                            key: link.label,
                            class: ["px-1", link.active ? "active" : ""]
                          }, [
                            createVNode(unref(Link), {
                              href: link.url,
                              class: "pagination-link",
                              "aria-label": trans("Go to page") + " " + link.label,
                              title: trans("Go to page") + " " + link.label
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(link.label), 1)
                              ]),
                              _: 2
                            }, 1032, ["href", "aria-label", "title"])
                          ], 2);
                        }), 128)),
                        createVNode("li", {
                          class: ["px-1", !pagination.value.next ? "disabled" : ""]
                        }, [
                          pagination.value.next ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.next,
                            "aria-label": "Next",
                            class: "pagination-link"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Next",
                            class: "pagination-link"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                            }, null, 2)
                          ]))
                        ], 2)
                      ])
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$k = _sfc_main$k.setup;
_sfc_main$k.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Cms/resources/assets/js/Pages/BlogIndex.vue");
  return _sfc_setup$k ? _sfc_setup$k(props, ctx) : void 0;
};
const BlogIndex = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["__scopeId", "data-v-37f2ce31"]]);
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: BlogIndex
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$j = {
  __name: "BlogShow",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const locale = computed(() => page.props.locale || "en");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const blog = computed(() => page.props.blog || {});
    const relatedBlogs = computed(() => page.props.relatedBlogs || []);
    const categories = computed(() => page.props.categories || []);
    const recentPosts = computed(() => page.props.recentPosts || []);
    const searchQuery = ref("");
    const formatDate = (dateString) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      if (Number.isNaN(date.getTime())) return dateString;
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const day = date.getDate().toString().padStart(2, "0");
      const month = months[date.getMonth()];
      const year = date.getFullYear();
      return `${day} ${month}, ${year}`;
    };
    const truncate = (text, length) => {
      if (!text) return "";
      return text.length > length ? `${text.slice(0, length)}...` : text;
    };
    const getBlogTitle = (item) => {
      if (!item || !item.title) return "";
      if (typeof item.title === "string") return item.title;
      if (typeof item.title === "object") {
        return item.title[locale.value] || item.title.en || item.title[Object.keys(item.title)[0]] || "";
      }
      return "";
    };
    const getBlogDescription = (item) => {
      if (!item || !item.description) return "";
      if (typeof item.description === "string") return item.description;
      if (typeof item.description === "object") {
        return item.description[locale.value] || item.description.en || item.description[Object.keys(item.description)[0]] || "";
      }
      return "";
    };
    const getBlogUrl = (blogItem) => {
      if (!blogItem || !blogItem.slug) return "#";
      try {
        return route("blogs.show", blogItem.slug);
      } catch (e) {
        return "#";
      }
    };
    const getCategoryName = (category) => {
      if (!category || !category.name) return "";
      if (typeof category.name === "string") return category.name;
      if (typeof category.name === "object") {
        return category.name[locale.value] || category.name.en || category.name[Object.keys(category.name)[0]] || "";
      }
      return "";
    };
    const getKeywords = (keywords) => {
      if (!keywords) return [];
      if (typeof keywords === "string") {
        return keywords.split(",").map((k) => k.trim()).filter((k) => k.length > 0);
      }
      return [];
    };
    const getShareUrl = (platform) => {
      if (typeof window === "undefined") return "#";
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent(getBlogTitle(blog.value));
      switch (platform) {
        case "twitter":
          return `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        case "facebook":
          return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        case "linkedin":
          return `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`;
        default:
          return "#";
      }
    };
    const handleSearch = () => {
      if (searchQuery.value) {
        router.get(route("blogs.index"), { search: searchQuery.value });
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${getBlogTitle(blog.value)} | ${seo.value.website_name}`,
        description: getBlogDescription(blog.value),
        image: (_a = blog.value) == null ? void 0 : _a.image_link,
        url: ((_b = blog.value) == null ? void 0 : _b.slug) ? _ctx.route("blogs.show", blog.value.slug) : "",
        type: "article",
        "article-data": {
          publishedTime: (_c = blog.value) == null ? void 0 : _c.created_at,
          modifiedTime: (_d = blog.value) == null ? void 0 : _d.updated_at,
          author: trans("Admin"),
          section: ((_e = blog.value) == null ? void 0 : _e.category) ? getCategoryName(blog.value.category) : null,
          tags: ((_f = blog.value) == null ? void 0 : _f.keywords) ? getKeywords(blog.value.keywords) : []
        }
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-8e33ce67${_scopeId}><div class="container" data-v-8e33ce67${_scopeId}><div class="row" data-v-8e33ce67${_scopeId}><div class="col-12" data-v-8e33ce67${_scopeId}><div class="breadcrumb-content text-center" data-v-8e33ce67${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-8e33ce67${_scopeId}>${ssrInterpolate(getBlogTitle(blog.value))}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-8e33ce67${_scopeId}><li class="breadcrumb-item" data-v-8e33ce67${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item" data-v-8e33ce67${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("blogs.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Blogs"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Blogs")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-8e33ce67${_scopeId}>${ssrInterpolate(getBlogTitle(blog.value))}</li></ol></div></div></div></div></section><section id="blog" class="section blog-area ptb_100" data-v-8e33ce67${_scopeId}><div class="container" data-v-8e33ce67${_scopeId}><div class="row" data-v-8e33ce67${_scopeId}><div class="col-12 col-lg-8" data-v-8e33ce67${_scopeId}><article class="single-blog-details" data-v-8e33ce67${_scopeId}><div class="blog-thumb" data-v-8e33ce67${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: getBlogUrl(blog.value)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<img${ssrRenderAttr("src", blog.value.image_link)}${ssrRenderAttr("alt", getBlogTitle(blog.value))} data-v-8e33ce67${_scopeId2}>`);
                } else {
                  return [
                    createVNode("img", {
                      src: blog.value.image_link,
                      alt: getBlogTitle(blog.value)
                    }, null, 8, ["src", "alt"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="blog-content digimax-blog p-3" data-v-8e33ce67${_scopeId}><div class="meta-info d-flex flex-wrap align-items-center py-2" data-v-8e33ce67${_scopeId}><ul data-v-8e33ce67${_scopeId}><li class="d-inline-block p-2" data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("By"))} <a href="#" data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("Admin"))}</a></li><li class="d-none d-md-inline-block p-2" data-v-8e33ce67${_scopeId}><a href="#" data-v-8e33ce67${_scopeId}>${ssrInterpolate(blog.value.created_at_formatted || formatDate(blog.value.created_at))}</a></li>`);
            if (blog.value.category) {
              _push2(`<li class="d-inline-block p-2" data-v-8e33ce67${_scopeId}><a href="#" data-v-8e33ce67${_scopeId}>${ssrInterpolate(getCategoryName(blog.value.category))}</a></li>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</ul><div class="blog-share ml-auto d-none d-sm-block" data-v-8e33ce67${_scopeId}><div class="social-icons d-flex justify-content-center" data-v-8e33ce67${_scopeId}><a class="bg-white facebook"${ssrRenderAttr("href", getShareUrl("facebook"))} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Share on Facebook"))}${ssrRenderAttr("title", trans("Share on Facebook"))} data-v-8e33ce67${_scopeId}><i class="fab fa-facebook-f" data-v-8e33ce67${_scopeId}></i><i class="fab fa-facebook-f" data-v-8e33ce67${_scopeId}></i></a><a class="bg-white twitter"${ssrRenderAttr("href", getShareUrl("twitter"))} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Share on Twitter"))}${ssrRenderAttr("title", trans("Share on Twitter"))} data-v-8e33ce67${_scopeId}><i class="fab fa-twitter" data-v-8e33ce67${_scopeId}></i><i class="fab fa-twitter" data-v-8e33ce67${_scopeId}></i></a><a class="bg-white linkedin"${ssrRenderAttr("href", getShareUrl("linkedin"))} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Share on LinkedIn"))}${ssrRenderAttr("title", trans("Share on LinkedIn"))} data-v-8e33ce67${_scopeId}><i class="fab fa-linkedin-in" data-v-8e33ce67${_scopeId}></i><i class="fab fa-linkedin-in" data-v-8e33ce67${_scopeId}></i></a></div></div></div><div class="blog-details" data-v-8e33ce67${_scopeId}><h3 class="blog-title py-3" data-v-8e33ce67${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: getBlogUrl(blog.value)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(getBlogTitle(blog.value))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(getBlogTitle(blog.value)), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</h3><div class="blog-content-text" data-v-8e33ce67${_scopeId}>${blog.value.content ?? ""}</div></div>`);
            if (blog.value.keywords) {
              _push2(`<div class="blog-tags mt-3 pt-3 border-top" data-v-8e33ce67${_scopeId}><span class="font-weight-bold" data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("Keywords"))}: </span><!--[-->`);
              ssrRenderList(getKeywords(blog.value.keywords), (keyword, index) => {
                _push2(ssrRenderComponent(unref(Link), {
                  key: index,
                  href: _ctx.route("blogs.index", { search: keyword.trim() }),
                  class: "d-inline-block mt-2 mr-1 px-2 py-1"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(keyword.trim())}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(keyword.trim()), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></article></div><div class="col-12 col-lg-4" data-v-8e33ce67${_scopeId}><aside class="sidebar mt-5 mt-lg-0" data-v-8e33ce67${_scopeId}><div class="single-widget" data-v-8e33ce67${_scopeId}><div class="widget-content search-widget" data-v-8e33ce67${_scopeId}><form data-v-8e33ce67${_scopeId}><input${ssrRenderAttr("value", searchQuery.value)} type="text"${ssrRenderAttr("placeholder", trans("Enter your keywords"))}${ssrRenderAttr("aria-label", trans("Search blogs"))} data-v-8e33ce67${_scopeId}></form></div></div><div class="single-widget" data-v-8e33ce67${_scopeId}><div class="widget catagory-widget" data-v-8e33ce67${_scopeId}><h5 class="text-uppercase d-block py-3" data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("Categories"))}</h5><div class="widget-content" data-v-8e33ce67${_scopeId}><ul class="widget-items" data-v-8e33ce67${_scopeId}><!--[-->`);
            ssrRenderList(categories.value, (category) => {
              _push2(`<li data-v-8e33ce67${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("blogs.index", { category: category.slug }),
                class: "d-flex py-3"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<span data-v-8e33ce67${_scopeId2}>${ssrInterpolate(getCategoryName(category))}</span><span class="ml-auto" data-v-8e33ce67${_scopeId2}>(${ssrInterpolate(category.blogs_count || 0)})</span>`);
                  } else {
                    return [
                      createVNode("span", null, toDisplayString(getCategoryName(category)), 1),
                      createVNode("span", { class: "ml-auto" }, "(" + toDisplayString(category.blogs_count || 0) + ")", 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</li>`);
            });
            _push2(`<!--]--></ul></div></div></div><div class="single-widget" data-v-8e33ce67${_scopeId}><div class="widget post-widget" data-v-8e33ce67${_scopeId}><h5 class="text-uppercase d-block py-3" data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("Popular Posts"))}</h5><div class="widget-content" data-v-8e33ce67${_scopeId}><ul class="widget-items" data-v-8e33ce67${_scopeId}><!--[-->`);
            ssrRenderList(recentPosts.value, (recentPost) => {
              _push2(`<li data-v-8e33ce67${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: getBlogUrl(recentPost),
                class: "single-post media py-3"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="post-thumb avatar-lg h-100 d-flex align-self-center" data-v-8e33ce67${_scopeId2}><img${ssrRenderAttr("src", recentPost.image_link)}${ssrRenderAttr("alt", getBlogTitle(recentPost))} data-v-8e33ce67${_scopeId2}></div><div class="post-content media-body ml-3 py-2" data-v-8e33ce67${_scopeId2}><p class="post-date mb-2" data-v-8e33ce67${_scopeId2}>${ssrInterpolate(formatDate(recentPost.created_at))}</p><h6 data-v-8e33ce67${_scopeId2}>${ssrInterpolate(truncate(getBlogTitle(recentPost), 40))}</h6></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "post-thumb avatar-lg h-100 d-flex align-self-center" }, [
                        createVNode("img", {
                          src: recentPost.image_link,
                          alt: getBlogTitle(recentPost)
                        }, null, 8, ["src", "alt"])
                      ]),
                      createVNode("div", { class: "post-content media-body ml-3 py-2" }, [
                        createVNode("p", { class: "post-date mb-2" }, toDisplayString(formatDate(recentPost.created_at)), 1),
                        createVNode("h6", null, toDisplayString(truncate(getBlogTitle(recentPost), 40)), 1)
                      ])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</li>`);
            });
            _push2(`<!--]--></ul></div></div></div></aside></div></div>`);
            if (relatedBlogs.value && relatedBlogs.value.length > 0) {
              _push2(`<div class="row mt-5" data-v-8e33ce67${_scopeId}><div class="col-12" data-v-8e33ce67${_scopeId}><h4 class="mb-4" data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("Related Blogs"))}</h4><div class="row" data-v-8e33ce67${_scopeId}><!--[-->`);
              ssrRenderList(relatedBlogs.value, (relatedBlog) => {
                _push2(`<div class="col-12 col-md-6 col-lg-4 mb-4" data-v-8e33ce67${_scopeId}><div class="single-blog" data-v-8e33ce67${_scopeId}><div class="blog-thumb" data-v-8e33ce67${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getBlogUrl(relatedBlog)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img style="${ssrRenderStyle({ "height": "200px" })}"${ssrRenderAttr("src", relatedBlog.image_link)}${ssrRenderAttr("alt", getBlogTitle(relatedBlog))} data-v-8e33ce67${_scopeId2}>`);
                    } else {
                      return [
                        createVNode("img", {
                          style: { "height": "200px" },
                          src: relatedBlog.image_link,
                          alt: getBlogTitle(relatedBlog)
                        }, null, 8, ["src", "alt"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div><div class="blog-content" data-v-8e33ce67${_scopeId}><ul class="meta-info d-flex justify-content-between" data-v-8e33ce67${_scopeId}><li data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("By"))} <a href="#" data-v-8e33ce67${_scopeId}>${ssrInterpolate(trans("Admin"))}</a></li><li data-v-8e33ce67${_scopeId}><a href="#" data-v-8e33ce67${_scopeId}>${ssrInterpolate(formatDate(relatedBlog.created_at))}</a></li></ul><h3 class="blog-title my-3" data-v-8e33ce67${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getBlogUrl(relatedBlog)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(truncate(getBlogTitle(relatedBlog), 60))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(truncate(getBlogTitle(relatedBlog), 60)), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</h3><p data-v-8e33ce67${_scopeId}>${ssrInterpolate(truncate(getBlogDescription(relatedBlog), 75))}</p>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getBlogUrl(relatedBlog),
                  class: "blog-btn mt-3",
                  "aria-label": trans("Read More") + ": " + getBlogTitle(relatedBlog),
                  title: trans("Read More") + ": " + getBlogTitle(relatedBlog)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(trans("Read More"))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(trans("Read More")), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div></div>`);
              });
              _push2(`<!--]--></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section>`);
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(getBlogTitle(blog.value)), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("blogs.index")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Blogs")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(getBlogTitle(blog.value)), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", {
                id: "blog",
                class: "section blog-area ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12 col-lg-8" }, [
                      createVNode("article", { class: "single-blog-details" }, [
                        createVNode("div", { class: "blog-thumb" }, [
                          createVNode(unref(Link), {
                            href: getBlogUrl(blog.value)
                          }, {
                            default: withCtx(() => [
                              createVNode("img", {
                                src: blog.value.image_link,
                                alt: getBlogTitle(blog.value)
                              }, null, 8, ["src", "alt"])
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ]),
                        createVNode("div", { class: "blog-content digimax-blog p-3" }, [
                          createVNode("div", { class: "meta-info d-flex flex-wrap align-items-center py-2" }, [
                            createVNode("ul", null, [
                              createVNode("li", { class: "d-inline-block p-2" }, [
                                createTextVNode(toDisplayString(trans("By")) + " ", 1),
                                createVNode("a", { href: "#" }, toDisplayString(trans("Admin")), 1)
                              ]),
                              createVNode("li", { class: "d-none d-md-inline-block p-2" }, [
                                createVNode("a", { href: "#" }, toDisplayString(blog.value.created_at_formatted || formatDate(blog.value.created_at)), 1)
                              ]),
                              blog.value.category ? (openBlock(), createBlock("li", {
                                key: 0,
                                class: "d-inline-block p-2"
                              }, [
                                createVNode("a", { href: "#" }, toDisplayString(getCategoryName(blog.value.category)), 1)
                              ])) : createCommentVNode("", true)
                            ]),
                            createVNode("div", { class: "blog-share ml-auto d-none d-sm-block" }, [
                              createVNode("div", { class: "social-icons d-flex justify-content-center" }, [
                                createVNode("a", {
                                  class: "bg-white facebook",
                                  href: getShareUrl("facebook"),
                                  target: "_blank",
                                  rel: "noopener",
                                  "aria-label": trans("Share on Facebook"),
                                  title: trans("Share on Facebook")
                                }, [
                                  createVNode("i", { class: "fab fa-facebook-f" }),
                                  createVNode("i", { class: "fab fa-facebook-f" })
                                ], 8, ["href", "aria-label", "title"]),
                                createVNode("a", {
                                  class: "bg-white twitter",
                                  href: getShareUrl("twitter"),
                                  target: "_blank",
                                  rel: "noopener",
                                  "aria-label": trans("Share on Twitter"),
                                  title: trans("Share on Twitter")
                                }, [
                                  createVNode("i", { class: "fab fa-twitter" }),
                                  createVNode("i", { class: "fab fa-twitter" })
                                ], 8, ["href", "aria-label", "title"]),
                                createVNode("a", {
                                  class: "bg-white linkedin",
                                  href: getShareUrl("linkedin"),
                                  target: "_blank",
                                  rel: "noopener",
                                  "aria-label": trans("Share on LinkedIn"),
                                  title: trans("Share on LinkedIn")
                                }, [
                                  createVNode("i", { class: "fab fa-linkedin-in" }),
                                  createVNode("i", { class: "fab fa-linkedin-in" })
                                ], 8, ["href", "aria-label", "title"])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "blog-details" }, [
                            createVNode("h3", { class: "blog-title py-3" }, [
                              createVNode(unref(Link), {
                                href: getBlogUrl(blog.value)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(getBlogTitle(blog.value)), 1)
                                ]),
                                _: 1
                              }, 8, ["href"])
                            ]),
                            createVNode("div", {
                              class: "blog-content-text",
                              innerHTML: blog.value.content
                            }, null, 8, ["innerHTML"])
                          ]),
                          blog.value.keywords ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "blog-tags mt-3 pt-3 border-top"
                          }, [
                            createVNode("span", { class: "font-weight-bold" }, toDisplayString(trans("Keywords")) + ": ", 1),
                            (openBlock(true), createBlock(Fragment, null, renderList(getKeywords(blog.value.keywords), (keyword, index) => {
                              return openBlock(), createBlock(unref(Link), {
                                key: index,
                                href: _ctx.route("blogs.index", { search: keyword.trim() }),
                                class: "d-inline-block mt-2 mr-1 px-2 py-1"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(keyword.trim()), 1)
                                ]),
                                _: 2
                              }, 1032, ["href"]);
                            }), 128))
                          ])) : createCommentVNode("", true)
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-lg-4" }, [
                      createVNode("aside", { class: "sidebar mt-5 mt-lg-0" }, [
                        createVNode("div", { class: "single-widget" }, [
                          createVNode("div", { class: "widget-content search-widget" }, [
                            createVNode("form", {
                              onSubmit: withModifiers(handleSearch, ["prevent"])
                            }, [
                              withDirectives(createVNode("input", {
                                "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                                type: "text",
                                placeholder: trans("Enter your keywords"),
                                "aria-label": trans("Search blogs")
                              }, null, 8, ["onUpdate:modelValue", "placeholder", "aria-label"]), [
                                [vModelText, searchQuery.value]
                              ])
                            ], 32)
                          ])
                        ]),
                        createVNode("div", { class: "single-widget" }, [
                          createVNode("div", { class: "widget catagory-widget" }, [
                            createVNode("h5", { class: "text-uppercase d-block py-3" }, toDisplayString(trans("Categories")), 1),
                            createVNode("div", { class: "widget-content" }, [
                              createVNode("ul", { class: "widget-items" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(categories.value, (category) => {
                                  return openBlock(), createBlock("li", {
                                    key: category.id
                                  }, [
                                    createVNode(unref(Link), {
                                      href: _ctx.route("blogs.index", { category: category.slug }),
                                      class: "d-flex py-3"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("span", null, toDisplayString(getCategoryName(category)), 1),
                                        createVNode("span", { class: "ml-auto" }, "(" + toDisplayString(category.blogs_count || 0) + ")", 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["href"])
                                  ]);
                                }), 128))
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "single-widget" }, [
                          createVNode("div", { class: "widget post-widget" }, [
                            createVNode("h5", { class: "text-uppercase d-block py-3" }, toDisplayString(trans("Popular Posts")), 1),
                            createVNode("div", { class: "widget-content" }, [
                              createVNode("ul", { class: "widget-items" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(recentPosts.value, (recentPost) => {
                                  return openBlock(), createBlock("li", {
                                    key: recentPost.id
                                  }, [
                                    createVNode(unref(Link), {
                                      href: getBlogUrl(recentPost),
                                      class: "single-post media py-3"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("div", { class: "post-thumb avatar-lg h-100 d-flex align-self-center" }, [
                                          createVNode("img", {
                                            src: recentPost.image_link,
                                            alt: getBlogTitle(recentPost)
                                          }, null, 8, ["src", "alt"])
                                        ]),
                                        createVNode("div", { class: "post-content media-body ml-3 py-2" }, [
                                          createVNode("p", { class: "post-date mb-2" }, toDisplayString(formatDate(recentPost.created_at)), 1),
                                          createVNode("h6", null, toDisplayString(truncate(getBlogTitle(recentPost), 40)), 1)
                                        ])
                                      ]),
                                      _: 2
                                    }, 1032, ["href"])
                                  ]);
                                }), 128))
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ]),
                  relatedBlogs.value && relatedBlogs.value.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row mt-5"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("h4", { class: "mb-4" }, toDisplayString(trans("Related Blogs")), 1),
                      createVNode("div", { class: "row" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(relatedBlogs.value, (relatedBlog) => {
                          return openBlock(), createBlock("div", {
                            key: relatedBlog.id,
                            class: "col-12 col-md-6 col-lg-4 mb-4"
                          }, [
                            createVNode("div", { class: "single-blog" }, [
                              createVNode("div", { class: "blog-thumb" }, [
                                createVNode(unref(Link), {
                                  href: getBlogUrl(relatedBlog)
                                }, {
                                  default: withCtx(() => [
                                    createVNode("img", {
                                      style: { "height": "200px" },
                                      src: relatedBlog.image_link,
                                      alt: getBlogTitle(relatedBlog)
                                    }, null, 8, ["src", "alt"])
                                  ]),
                                  _: 2
                                }, 1032, ["href"])
                              ]),
                              createVNode("div", { class: "blog-content" }, [
                                createVNode("ul", { class: "meta-info d-flex justify-content-between" }, [
                                  createVNode("li", null, [
                                    createTextVNode(toDisplayString(trans("By")) + " ", 1),
                                    createVNode("a", { href: "#" }, toDisplayString(trans("Admin")), 1)
                                  ]),
                                  createVNode("li", null, [
                                    createVNode("a", { href: "#" }, toDisplayString(formatDate(relatedBlog.created_at)), 1)
                                  ])
                                ]),
                                createVNode("h3", { class: "blog-title my-3" }, [
                                  createVNode(unref(Link), {
                                    href: getBlogUrl(relatedBlog)
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(truncate(getBlogTitle(relatedBlog), 60)), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["href"])
                                ]),
                                createVNode("p", null, toDisplayString(truncate(getBlogDescription(relatedBlog), 75)), 1),
                                createVNode(unref(Link), {
                                  href: getBlogUrl(relatedBlog),
                                  class: "blog-btn mt-3",
                                  "aria-label": trans("Read More") + ": " + getBlogTitle(relatedBlog),
                                  title: trans("Read More") + ": " + getBlogTitle(relatedBlog)
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(trans("Read More")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["href", "aria-label", "title"])
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$j = _sfc_main$j.setup;
_sfc_main$j.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Cms/resources/assets/js/Pages/BlogShow.vue");
  return _sfc_setup$j ? _sfc_setup$j(props, ctx) : void 0;
};
const BlogShow = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["__scopeId", "data-v-8e33ce67"]]);
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: BlogShow
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$i = {
  __name: "OurClients",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo || {});
    const locale = computed(() => page.props.locale);
    const settings = computed(() => page.props.settings || {});
    const clients = computed(() => page.props.clients || []);
    const clientCategories = computed(() => page.props.client_categories || []);
    const storagePath = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storagePath.value}${settings.value.breadcrumb_img}')` } : null);
    const asset_path = computed(() => page.props.asset_path || []);
    const activeCategoryId = ref(null);
    const setActiveCategory = (categoryId) => {
      activeCategoryId.value = categoryId;
    };
    const isActiveCategory = (categoryId) => String(activeCategoryId.value) === String(categoryId);
    const filteredClients = computed(() => {
      if (!activeCategoryId.value) {
        return clients.value;
      }
      return clients.value.filter((client) => String(client.client_category_id) === String(activeCategoryId.value));
    });
    const translatedClientName = (client) => {
      const value = client == null ? void 0 : client.name;
      if (!value) {
        return "";
      }
      if (typeof value === "string") {
        return value;
      }
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        if (value[loc]) {
          return value[loc];
        }
      }
      return "";
    };
    const translatedCategoryName = (category) => {
      const value = category == null ? void 0 : category.name;
      if (!value) {
        return "";
      }
      if (typeof value === "string") {
        return value;
      }
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        if (value[loc]) {
          return value[loc];
        }
      }
      return "";
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title${_scopeId}>${ssrInterpolate(trans("Our Clients"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("Our Clients")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" style="${ssrRenderStyle(breadcrumbStyle.value)}"${_scopeId}><div class="container"${_scopeId}><div class="row align-items-center justify-content-center m-auto"${_scopeId}><div class="col-12"${_scopeId}><div class="breadcrumb__content text-center"${_scopeId}><div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5"${_scopeId}><h1 class="breadcrumb__title wow fadeIn animated" data-wow-delay=".1s"${_scopeId}>${ssrInterpolate(trans("Our Clients"))}</h1></div><div class="breadcrumb__menu wow fadeIn animated d-none d-md-block" data-wow-delay=".5s"${_scopeId}><nav${_scopeId}><ul${_scopeId}><li${_scopeId}><span${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</span></li><li class="active"${_scopeId}><span${_scopeId}>${ssrInterpolate(trans("Our Clients"))}</span></li></ul></nav></div></div></div></div></div></div>`);
            if (clients.value && clients.value.length) {
              _push2(`<section class="clients-grid overflow-hidden section-space"${_scopeId}><div class="container"${_scopeId}><div class="row mb-30"${_scopeId}><div class="col-12 d-flex flex-wrap align-items-center justify-content-between gap-3"${_scopeId}><h3 class="clients-grid__headline mb-0"${_scopeId}>${ssrInterpolate(trans("A glimpse of the partners who trust us"))}</h3><span class="clients-grid__tag"${_scopeId}>${ssrInterpolate(trans("More than 1500+ active clients across Syria"))}</span></div></div>`);
              if (clientCategories.value.length) {
                _push2(`<div class="row mb-40"${_scopeId}><div class="col-12"${_scopeId}><ul class="nav nav-pills clients-tabs flex-wrap gap-2"${_scopeId}><li class="nav-item"${_scopeId}><button type="button" class="${ssrRenderClass([{ active: !activeCategoryId.value }, "nav-link"])}"${ssrRenderAttr("aria-label", trans("Show all clients"))}${ssrRenderAttr("title", trans("Show all clients"))}${_scopeId}>${ssrInterpolate(trans("All"))}</button></li><!--[-->`);
                ssrRenderList(clientCategories.value, (category) => {
                  _push2(`<li class="nav-item"${_scopeId}><button type="button" class="${ssrRenderClass([{ active: isActiveCategory(category.id) }, "nav-link"])}"${ssrRenderAttr("aria-label", trans("Filter clients by") + ": " + translatedCategoryName(category))}${ssrRenderAttr("title", trans("Filter clients by") + ": " + translatedCategoryName(category))}${_scopeId}>${ssrInterpolate(translatedCategoryName(category))}</button></li>`);
                });
                _push2(`<!--]--></ul></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="row g-4"${_scopeId}><!--[-->`);
              ssrRenderList(filteredClients.value, (client, index) => {
                _push2(`<div class="col-6 col-sm-4 col-md-3"${_scopeId}><div class="client-card service-card-data wow fadeInUp animated"${ssrRenderAttr("data-wow-delay", 0.1 + index * 0.05 + "s")}${_scopeId}><div class="service-card-inner"${_scopeId}><div class="service-card-front"${_scopeId}>`);
                if (client.image) {
                  _push2(`<div class="client-card__logo-wrapper"${_scopeId}><img${ssrRenderAttr("src", storagePath.value + client.image)}${ssrRenderAttr("alt", translatedClientName(client))} class="client-card__logo" loading="lazy"${_scopeId}></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="service-card-back"${_scopeId}><div class="client-card__back-content text-center"${_scopeId}><h4 class="client-card__name text-white mb-2"${_scopeId}>${ssrInterpolate(translatedClientName(client))} `);
                if (client.link) {
                  _push2(`<span class="client-card__meta single mt-1"${_scopeId}><a${ssrRenderAttr("href", client.link)} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Visit") + " " + translatedClientName(client) + " " + trans("website"))}${ssrRenderAttr("title", trans("Visit") + " " + translatedClientName(client) + " " + trans("website"))}${_scopeId}><i class="fa-solid fa-arrow-up-right-from-square me-1" aria-hidden="true"${_scopeId}></i></a></span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</h4></div></div></div></div></div>`);
              });
              _push2(`<!--]--></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="latest-cta2__area section-space bg-cover p-relative overflow-hidden banner-home-bg page-banner"${ssrRenderAttr("data-background", asset_path.value + "images/about-us/about_banner.jpg")} style="${ssrRenderStyle({ "background-image": "url('/images/about-us/about_banner.jpg')", "height": "250px" })}"${_scopeId}><div class="banner-overlay"${_scopeId}></div><div class="container overflow-hidden position-relative z-index-1"${_scopeId}><div class="row"${_scopeId}><div class="col-xl-12"${_scopeId}><div class="latest-cta2__content text-center"${_scopeId}><h2 class="latest-cta2__content-title"${_scopeId}>${ssrInterpolate(trans("Become our next success story"))}💪🏻</h2>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("contact-us"),
              class: "rr-btn",
              "aria-label": trans("Contact Us"),
              title: trans("Contact Us")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Contact Us"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Contact Us")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div></div></div>`);
          } else {
            return [
              createVNode("div", {
                class: "breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row align-items-center justify-content-center m-auto" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb__content text-center" }, [
                        createVNode("div", { class: "breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" }, [
                          createVNode("h1", {
                            class: "breadcrumb__title wow fadeIn animated",
                            "data-wow-delay": ".1s"
                          }, toDisplayString(trans("Our Clients")), 1)
                        ]),
                        createVNode("div", {
                          class: "breadcrumb__menu wow fadeIn animated d-none d-md-block",
                          "data-wow-delay": ".5s"
                        }, [
                          createVNode("nav", null, [
                            createVNode("ul", null, [
                              createVNode("li", null, [
                                createVNode("span", null, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("home")
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(trans("Home")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["href"])
                                ])
                              ]),
                              createVNode("li", { class: "active" }, [
                                createVNode("span", null, toDisplayString(trans("Our Clients")), 1)
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              clients.value && clients.value.length ? (openBlock(), createBlock("section", {
                key: 0,
                class: "clients-grid overflow-hidden section-space"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row mb-30" }, [
                    createVNode("div", { class: "col-12 d-flex flex-wrap align-items-center justify-content-between gap-3" }, [
                      createVNode("h3", { class: "clients-grid__headline mb-0" }, toDisplayString(trans("A glimpse of the partners who trust us")), 1),
                      createVNode("span", { class: "clients-grid__tag" }, toDisplayString(trans("More than 1500+ active clients across Syria")), 1)
                    ])
                  ]),
                  clientCategories.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row mb-40"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "nav nav-pills clients-tabs flex-wrap gap-2" }, [
                        createVNode("li", { class: "nav-item" }, [
                          createVNode("button", {
                            type: "button",
                            class: ["nav-link", { active: !activeCategoryId.value }],
                            onClick: ($event) => setActiveCategory(null),
                            "aria-label": trans("Show all clients"),
                            title: trans("Show all clients")
                          }, toDisplayString(trans("All")), 11, ["onClick", "aria-label", "title"])
                        ]),
                        (openBlock(true), createBlock(Fragment, null, renderList(clientCategories.value, (category) => {
                          return openBlock(), createBlock("li", {
                            key: category.id,
                            class: "nav-item"
                          }, [
                            createVNode("button", {
                              type: "button",
                              class: ["nav-link", { active: isActiveCategory(category.id) }],
                              onClick: ($event) => setActiveCategory(category.id),
                              "aria-label": trans("Filter clients by") + ": " + translatedCategoryName(category),
                              title: trans("Filter clients by") + ": " + translatedCategoryName(category)
                            }, toDisplayString(translatedCategoryName(category)), 11, ["onClick", "aria-label", "title"])
                          ]);
                        }), 128))
                      ])
                    ])
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "row g-4" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(filteredClients.value, (client, index) => {
                      return openBlock(), createBlock("div", {
                        key: client.id || index,
                        class: "col-6 col-sm-4 col-md-3"
                      }, [
                        createVNode("div", {
                          class: "client-card service-card-data wow fadeInUp animated",
                          "data-wow-delay": 0.1 + index * 0.05 + "s"
                        }, [
                          createVNode("div", { class: "service-card-inner" }, [
                            createVNode("div", { class: "service-card-front" }, [
                              client.image ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "client-card__logo-wrapper"
                              }, [
                                createVNode("img", {
                                  src: storagePath.value + client.image,
                                  alt: translatedClientName(client),
                                  class: "client-card__logo",
                                  loading: "lazy"
                                }, null, 8, ["src", "alt"])
                              ])) : createCommentVNode("", true)
                            ]),
                            createVNode("div", { class: "service-card-back" }, [
                              createVNode("div", { class: "client-card__back-content text-center" }, [
                                createVNode("h4", { class: "client-card__name text-white mb-2" }, [
                                  createTextVNode(toDisplayString(translatedClientName(client)) + " ", 1),
                                  client.link ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    class: "client-card__meta single mt-1"
                                  }, [
                                    createVNode("a", {
                                      href: client.link,
                                      target: "_blank",
                                      rel: "noopener",
                                      "aria-label": trans("Visit") + " " + translatedClientName(client) + " " + trans("website"),
                                      title: trans("Visit") + " " + translatedClientName(client) + " " + trans("website")
                                    }, [
                                      createVNode("i", {
                                        class: "fa-solid fa-arrow-up-right-from-square me-1",
                                        "aria-hidden": "true"
                                      })
                                    ], 8, ["href", "aria-label", "title"])
                                  ])) : createCommentVNode("", true)
                                ])
                              ])
                            ])
                          ])
                        ], 8, ["data-wow-delay"])
                      ]);
                    }), 128))
                  ])
                ])
              ])) : createCommentVNode("", true),
              createVNode("div", {
                class: "latest-cta2__area section-space bg-cover p-relative overflow-hidden banner-home-bg page-banner",
                "data-background": asset_path.value + "images/about-us/about_banner.jpg",
                style: { "background-image": "url('/images/about-us/about_banner.jpg')", "height": "250px" }
              }, [
                createVNode("div", { class: "banner-overlay" }),
                createVNode("div", { class: "container overflow-hidden position-relative z-index-1" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-xl-12" }, [
                      createVNode("div", { class: "latest-cta2__content text-center" }, [
                        createVNode("h2", { class: "latest-cta2__content-title" }, toDisplayString(trans("Become our next success story")) + "💪🏻", 1),
                        createVNode(unref(Link), {
                          href: _ctx.route("contact-us"),
                          class: "rr-btn",
                          "aria-label": trans("Contact Us"),
                          title: trans("Contact Us")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(trans("Contact Us")), 1)
                          ]),
                          _: 1
                        }, 8, ["href", "aria-label", "title"])
                      ])
                    ])
                  ])
                ])
              ], 8, ["data-background"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$i = _sfc_main$i.setup;
_sfc_main$i.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Cms/resources/assets/js/Pages/OurClients.vue");
  return _sfc_setup$i ? _sfc_setup$i(props, ctx) : void 0;
};
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$i
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$h = {
  __name: "PageShow",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const custom_page = computed(() => page.props.custom_page);
    const locale = computed(() => page.props.locale || "en");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const getPageTitle = () => {
      if (!custom_page.value || !custom_page.value.title) return "";
      if (typeof custom_page.value.title === "string") return custom_page.value.title;
      if (typeof custom_page.value.title === "object") {
        return custom_page.value.title[locale.value] || custom_page.value.title["en"] || custom_page.value.title[Object.keys(custom_page.value.title)[0]] || "";
      }
      return "";
    };
    const getPageContent = () => {
      if (!custom_page.value || !custom_page.value.content) return "";
      if (typeof custom_page.value.content === "string") return custom_page.value.content;
      if (typeof custom_page.value.content === "object") {
        return custom_page.value.content[locale.value] || custom_page.value.content["en"] || custom_page.value.content[Object.keys(custom_page.value.content)[0]] || "";
      }
      return "";
    };
    const getPageDescription = () => {
      if (!custom_page.value || !custom_page.value.description) return "";
      if (typeof custom_page.value.description === "string") return custom_page.value.description;
      if (typeof custom_page.value.description === "object") {
        return custom_page.value.description[locale.value] || custom_page.value.description["en"] || custom_page.value.description[Object.keys(custom_page.value.description)[0]] || "";
      }
      return "";
    };
    const getPageUrl = () => {
      if (!custom_page.value || !custom_page.value.slug) return "";
      try {
        return route("page.view", custom_page.value.slug);
      } catch (e) {
        return "";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${getPageTitle()} | ${seo.value.website_name}`,
        description: getPageDescription(),
        image: (_a = custom_page.value) == null ? void 0 : _a.image_link,
        url: getPageUrl(),
        type: "article"
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-6d1c722d${_scopeId}><div class="container" data-v-6d1c722d${_scopeId}><div class="row" data-v-6d1c722d${_scopeId}><div class="col-12" data-v-6d1c722d${_scopeId}><div class="breadcrumb-content text-center" data-v-6d1c722d${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-6d1c722d${_scopeId}>${ssrInterpolate(getPageTitle())}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-6d1c722d${_scopeId}><li class="breadcrumb-item" data-v-6d1c722d${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-6d1c722d${_scopeId}>${ssrInterpolate(getPageTitle())}</li></ol></div></div></div></div></section><section class="section page-content-area ptb_50" data-v-6d1c722d${_scopeId}><div class="container" data-v-6d1c722d${_scopeId}><div class="row" data-v-6d1c722d${_scopeId}><div class="col-12" data-v-6d1c722d${_scopeId}><div class="page-content" data-v-6d1c722d${_scopeId}>${getPageContent() ?? ""}</div></div></div></div></section>`);
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(getPageTitle()), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(getPageTitle()), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "section page-content-area ptb_50" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", {
                        class: "page-content",
                        innerHTML: getPageContent()
                      }, null, 8, ["innerHTML"])
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$h = _sfc_main$h.setup;
_sfc_main$h.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Cms/resources/assets/js/Pages/PageShow.vue");
  return _sfc_setup$h ? _sfc_setup$h(props, ctx) : void 0;
};
const PageShow = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["__scopeId", "data-v-6d1c722d"]]);
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: PageShow
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$g = {
  __name: "ProjectIndex",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const locale = computed(() => page.props.locale || "en");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const projects = computed(() => page.props.projects || { data: [], links: [], last_page: 1 });
    const services = computed(() => page.props.services || []);
    const activeServiceFilter = computed(() => {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get("service") || "all";
    });
    const serviceFilters = computed(() => {
      return services.value.map((service) => ({
        slug: service.slug,
        id: service.id,
        title: translateField(service.title) || service.title || service.slug
      }));
    });
    const handleFilterChange = (filterValue) => {
      const url = new URL(window.location.href);
      const params = new URLSearchParams(url.search);
      if (filterValue === "all") {
        params.delete("service");
      } else {
        params.set("service", filterValue);
      }
      const query = {};
      params.forEach((val, key) => {
        query[key] = val;
      });
      const routePath = url.pathname;
      router.get(routePath, query, {
        preserveState: true,
        preserveScroll: true,
        replace: true
      });
    };
    const translateField = (value) => {
      if (!value) {
        return "";
      }
      if (typeof value === "string") {
        return value;
      }
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        if (value[loc]) {
          return value[loc];
        }
        if (value["en"]) {
          return value["en"];
        }
        return value[Object.keys(value)[0]] || "";
      }
      return "";
    };
    const truncate = (text, length = 100) => {
      if (!text) return "";
      return text.length > length ? `${text.slice(0, length)}...` : text;
    };
    const pagination = computed(() => {
      var _a, _b, _c;
      const links = ((_a = projects.value) == null ? void 0 : _a.links) || [];
      const pages = links.slice(1, -1).filter((link) => link.url && /^[0-9]+$/.test(link.label));
      return {
        prev: ((_b = links[0]) == null ? void 0 : _b.url) || null,
        next: ((_c = links[links.length - 1]) == null ? void 0 : _c.url) || null,
        pages
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${trans("Projects")} | ${seo.value.website_name}`,
        description: `${trans("Browse our portfolio of projects and case studies")} - ${seo.value.website_desc || ""}`,
        type: "website"
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-51821ec2${_scopeId}><div class="container" data-v-51821ec2${_scopeId}><div class="row align-items-center justify-content-between" data-v-51821ec2${_scopeId}><div class="col-12" data-v-51821ec2${_scopeId}><div class="breadcrumb-content text-center" data-v-51821ec2${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-51821ec2${_scopeId}>${ssrInterpolate(trans("Our Projects"))}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-51821ec2${_scopeId}><li class="breadcrumb-item" data-v-51821ec2${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-51821ec2${_scopeId}>${ssrInterpolate(trans("Our Projects"))}</li></ol></div></div></div></div></section><section id="projects" class="section case-studies ptb_100" data-v-51821ec2${_scopeId}><div class="container" data-v-51821ec2${_scopeId}>`);
            if (serviceFilters.value.length) {
              _push2(`<div class="row mb-5" data-v-51821ec2${_scopeId}><div class="col-12" data-v-51821ec2${_scopeId}><ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center" data-v-51821ec2${_scopeId}><li class="nav-item" data-v-51821ec2${_scopeId}><button type="button" class="${ssrRenderClass([{ active: activeServiceFilter.value === "all" }, "nav-link"])}"${ssrRenderAttr("aria-label", trans("Show all projects"))}${ssrRenderAttr("title", trans("Show all projects"))} data-v-51821ec2${_scopeId}>${ssrInterpolate(trans("All"))}</button></li><!--[-->`);
              ssrRenderList(serviceFilters.value, (filter) => {
                _push2(`<li class="nav-item" data-v-51821ec2${_scopeId}><button type="button" class="${ssrRenderClass([{ active: activeServiceFilter.value === filter.slug }, "nav-link"])}"${ssrRenderAttr("aria-label", trans("Filter projects by") + ": " + filter.title)}${ssrRenderAttr("title", trans("Filter projects by") + ": " + filter.title)} data-v-51821ec2${_scopeId}>${ssrInterpolate(filter.title)}</button></li>`);
              });
              _push2(`<!--]--></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="row" data-v-51821ec2${_scopeId}>`);
            if (projects.value.data && projects.value.data.length) {
              _push2(`<!--[-->`);
              ssrRenderList(projects.value.data, (project, index) => {
                _push2(`<div class="${ssrRenderClass(["col-12", "col-md-6", "col-lg-4", index % 3 !== 2 ? "res-margin" : ""])}" data-v-51821ec2${_scopeId}><div class="single-case-studies" data-v-51821ec2${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("projects.show", project.slug)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img${ssrRenderAttr("src", project.image_link)}${ssrRenderAttr("alt", translateField(project.title))} data-v-51821ec2${_scopeId2}>`);
                    } else {
                      return [
                        createVNode("img", {
                          src: project.image_link,
                          alt: translateField(project.title)
                        }, null, 8, ["src", "alt"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("projects.show", project.slug),
                  class: "case-studies-overlay"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<span class="overlay-text text-center p-3" data-v-51821ec2${_scopeId2}><h3 class="text-white mb-3" data-v-51821ec2${_scopeId2}>${ssrInterpolate(truncate(translateField(project.title), 50))}</h3><p class="text-white" data-v-51821ec2${_scopeId2}>${ssrInterpolate(truncate(translateField(project.description), 75))}</p></span>`);
                    } else {
                      return [
                        createVNode("span", { class: "overlay-text text-center p-3" }, [
                          createVNode("h3", { class: "text-white mb-3" }, toDisplayString(truncate(translateField(project.title), 50)), 1),
                          createVNode("p", { class: "text-white" }, toDisplayString(truncate(translateField(project.description), 75)), 1)
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="col-12" data-v-51821ec2${_scopeId}><div class="text-center py-5" data-v-51821ec2${_scopeId}><h3 class="text-muted" data-v-51821ec2${_scopeId}>${ssrInterpolate(trans("No projects found"))} <i class="fa fa-times text-danger" data-v-51821ec2${_scopeId}></i></h3></div></div>`);
            }
            _push2(`</div>`);
            if (projects.value.last_page > 1) {
              _push2(`<div class="row" data-v-51821ec2${_scopeId}><div class="col-12" data-v-51821ec2${_scopeId}><ul class="pagination justify-content-center" data-v-51821ec2${_scopeId}><li class="${ssrRenderClass(["px-1", !pagination.value.prev ? "disabled" : ""])}" data-v-51821ec2${_scopeId}>`);
              if (pagination.value.prev) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.prev,
                  "aria-label": "Previous"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-51821ec2${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Previous" data-v-51821ec2${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-51821ec2${_scopeId}></i></a>`);
              }
              _push2(`</li><!--[-->`);
              ssrRenderList(pagination.value.pages, (link) => {
                _push2(`<li class="${ssrRenderClass(["px-1", link.active ? "active" : ""])}" data-v-51821ec2${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: link.url,
                  "aria-label": trans("Go to page") + " " + link.label,
                  title: trans("Go to page") + " " + link.label
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(link.label)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(link.label), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--><li class="${ssrRenderClass(["px-1", !pagination.value.next ? "disabled" : ""])}" data-v-51821ec2${_scopeId}>`);
              if (pagination.value.next) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.next,
                  "aria-label": "Next"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-51821ec2${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Next" data-v-51821ec2${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-51821ec2${_scopeId}></i></a>`);
              }
              _push2(`</li></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section>`);
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(trans("Our Projects")), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(trans("Our Projects")), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", {
                id: "projects",
                class: "section case-studies ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  serviceFilters.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row mb-5"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center" }, [
                        createVNode("li", { class: "nav-item" }, [
                          createVNode("button", {
                            type: "button",
                            class: ["nav-link", { active: activeServiceFilter.value === "all" }],
                            onClick: ($event) => handleFilterChange("all"),
                            "aria-label": trans("Show all projects"),
                            title: trans("Show all projects")
                          }, toDisplayString(trans("All")), 11, ["onClick", "aria-label", "title"])
                        ]),
                        (openBlock(true), createBlock(Fragment, null, renderList(serviceFilters.value, (filter) => {
                          return openBlock(), createBlock("li", {
                            key: filter.slug,
                            class: "nav-item"
                          }, [
                            createVNode("button", {
                              type: "button",
                              class: ["nav-link", { active: activeServiceFilter.value === filter.slug }],
                              onClick: ($event) => handleFilterChange(filter.slug),
                              "aria-label": trans("Filter projects by") + ": " + filter.title,
                              title: trans("Filter projects by") + ": " + filter.title
                            }, toDisplayString(filter.title), 11, ["onClick", "aria-label", "title"])
                          ]);
                        }), 128))
                      ])
                    ])
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "row" }, [
                    projects.value.data && projects.value.data.length ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(projects.value.data, (project, index) => {
                      return openBlock(), createBlock("div", {
                        key: project.id,
                        class: ["col-12", "col-md-6", "col-lg-4", index % 3 !== 2 ? "res-margin" : ""]
                      }, [
                        createVNode("div", { class: "single-case-studies" }, [
                          createVNode(unref(Link), {
                            href: _ctx.route("projects.show", project.slug)
                          }, {
                            default: withCtx(() => [
                              createVNode("img", {
                                src: project.image_link,
                                alt: translateField(project.title)
                              }, null, 8, ["src", "alt"])
                            ]),
                            _: 2
                          }, 1032, ["href"]),
                          createVNode(unref(Link), {
                            href: _ctx.route("projects.show", project.slug),
                            class: "case-studies-overlay"
                          }, {
                            default: withCtx(() => [
                              createVNode("span", { class: "overlay-text text-center p-3" }, [
                                createVNode("h3", { class: "text-white mb-3" }, toDisplayString(truncate(translateField(project.title), 50)), 1),
                                createVNode("p", { class: "text-white" }, toDisplayString(truncate(translateField(project.description), 75)), 1)
                              ])
                            ]),
                            _: 2
                          }, 1032, ["href"])
                        ])
                      ], 2);
                    }), 128)) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "col-12"
                    }, [
                      createVNode("div", { class: "text-center py-5" }, [
                        createVNode("h3", { class: "text-muted" }, [
                          createTextVNode(toDisplayString(trans("No projects found")) + " ", 1),
                          createVNode("i", { class: "fa fa-times text-danger" })
                        ])
                      ])
                    ]))
                  ]),
                  projects.value.last_page > 1 ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "row"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "pagination justify-content-center" }, [
                        createVNode("li", {
                          class: ["px-1", !pagination.value.prev ? "disabled" : ""]
                        }, [
                          pagination.value.prev ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.prev,
                            "aria-label": "Previous"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Previous"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                            }, null, 2)
                          ]))
                        ], 2),
                        (openBlock(true), createBlock(Fragment, null, renderList(pagination.value.pages, (link) => {
                          return openBlock(), createBlock("li", {
                            key: link.label,
                            class: ["px-1", link.active ? "active" : ""]
                          }, [
                            createVNode(unref(Link), {
                              href: link.url,
                              "aria-label": trans("Go to page") + " " + link.label,
                              title: trans("Go to page") + " " + link.label
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(link.label), 1)
                              ]),
                              _: 2
                            }, 1032, ["href", "aria-label", "title"])
                          ], 2);
                        }), 128)),
                        createVNode("li", {
                          class: ["px-1", !pagination.value.next ? "disabled" : ""]
                        }, [
                          pagination.value.next ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.next,
                            "aria-label": "Next"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Next"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                            }, null, 2)
                          ]))
                        ], 2)
                      ])
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$g = _sfc_main$g.setup;
_sfc_main$g.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Project/resources/assets/js/Pages/ProjectIndex.vue");
  return _sfc_setup$g ? _sfc_setup$g(props, ctx) : void 0;
};
const ProjectIndex = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-51821ec2"]]);
const __vite_glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ProjectIndex
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$f = {
  __name: "RelatedItem",
  __ssrInlineRender: true,
  props: {
    item: {
      type: Object,
      required: true
    },
    routeName: {
      type: String,
      required: true
    },
    showMeta: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const locale = computed(() => page.props.locale || "en");
    const getItemTitle = (item) => {
      if (!item || !item.title) {
        return "";
      }
      if (typeof item.title === "string") {
        return item.title;
      }
      if (typeof item.title === "object") {
        return item.title[locale.value] || item.title["en"] || item.title[Object.keys(item.title)[0]] || "";
      }
      return "";
    };
    const getItemDescription = (item) => {
      if (!item || !item.description) {
        return "";
      }
      if (typeof item.description === "string") {
        return item.description;
      }
      if (typeof item.description === "object") {
        return item.description[locale.value] || item.description["en"] || item.description[Object.keys(item.description)[0]] || "";
      }
      return "";
    };
    const truncate = (text, length = 120) => {
      if (!text) return "";
      return text.length > length ? `${text.slice(0, length)}...` : text;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "related-item-card service-card__panel p-4" }, _attrs))} data-v-0badc6a0><span class="icon-bg-2 service-card__icon" data-v-0badc6a0>`);
      if (__props.item.image_link) {
        _push(`<img${ssrRenderAttr("src", __props.item.image_link)}${ssrRenderAttr("alt", getItemTitle(__props.item))} class="service-card__icon-img wavy-circle" loading="lazy" data-v-0badc6a0>`);
      } else {
        _push(`<i class="flaticon-monitoring color-2" data-v-0badc6a0></i>`);
      }
      _push(`</span>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route(__props.routeName, __props.item.slug)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="my-3" data-v-0badc6a0${_scopeId}>${ssrInterpolate(getItemTitle(__props.item))}</h3>`);
          } else {
            return [
              createVNode("h3", { class: "my-3" }, toDisplayString(getItemTitle(__props.item)), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (getItemDescription(__props.item)) {
        _push(`<p class="service-card__desc" data-v-0badc6a0>${ssrInterpolate(truncate(getItemDescription(__props.item), 120))}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.showMeta && (__props.item.delivery_date || __props.item.location || __props.item.client)) {
        _push(`<div class="related-item__meta mt-2" data-v-0badc6a0>`);
        if (__props.item.client) {
          _push(`<div class="project-client-meta mb-2" data-v-0badc6a0>`);
          if (__props.item.client.image_link) {
            _push(`<img${ssrRenderAttr("src", __props.item.client.image_link)}${ssrRenderAttr("alt", __props.item.client.name)} data-v-0badc6a0>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<span data-v-0badc6a0>${ssrInterpolate(__props.item.client.name)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.item.delivery_date) {
          _push(`<div class="mb-1" data-v-0badc6a0><span class="label me-1" data-v-0badc6a0>${ssrInterpolate(trans("Delivery Date"))}:</span><span data-v-0badc6a0>${ssrInterpolate(__props.item.delivery_date)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.item.location) {
          _push(`<div data-v-0badc6a0><span class="label me-1" data-v-0badc6a0>${ssrInterpolate(trans("Location"))}:</span><span data-v-0badc6a0>${ssrInterpolate(__props.item.location)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route(__props.routeName, __props.item.slug),
        class: "service-btn service-card__btn mt-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(trans("Learn More"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(trans("Learn More")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$f = _sfc_main$f.setup;
_sfc_main$f.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/RelatedItem.vue");
  return _sfc_setup$f ? _sfc_setup$f(props, ctx) : void 0;
};
const RelatedItem = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-0badc6a0"]]);
const _sfc_main$e = {
  __name: "ProjectShow",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const locale = computed(() => page.props.locale || "en");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const project = computed(() => page.props.project || {});
    const relatedProjects = computed(() => page.props.relatedProjects || []);
    const translateField = (value) => {
      if (!value) return "";
      if (typeof value === "string") return value;
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || "";
      }
      return "";
    };
    const projectTitle = computed(() => {
      var _a;
      return translateField((_a = project.value) == null ? void 0 : _a.title) || trans("Project");
    });
    const projectSlides = computed(() => {
      var _a;
      return ((_a = project.value) == null ? void 0 : _a.slides_links) || [];
    });
    const getProjectDescription = (projectItem) => {
      if (!projectItem) return "";
      const desc = translateField(projectItem == null ? void 0 : projectItem.description) || translateField(projectItem == null ? void 0 : projectItem.content) || "";
      const plainText = desc.replace(/<[^>]*>/g, "").trim();
      return plainText.length > 160 ? plainText.substring(0, 157) + "..." : plainText;
    };
    const getProjectUrl = (projectItem) => {
      if (!projectItem || !projectItem.slug) return "";
      try {
        return route("projects.show", projectItem.slug);
      } catch (e) {
        return "";
      }
    };
    const getServiceTitle = (service) => {
      return translateField(service == null ? void 0 : service.title) || (service == null ? void 0 : service.title) || "";
    };
    const getClientName = (client) => {
      return translateField(client == null ? void 0 : client.name) || (client == null ? void 0 : client.name) || "";
    };
    const getProjectTags = (keywords) => {
      if (!keywords) return [];
      if (typeof keywords === "string") {
        return keywords.split(",").map((tag) => tag.trim()).filter((tag) => tag);
      }
      if (typeof keywords === "object") {
        const locale2 = page.props.locale || "en";
        const tags = keywords[locale2] || keywords["en"] || keywords[Object.keys(keywords)[0]] || "";
        if (typeof tags === "string") {
          return tags.split(",").map((tag) => tag.trim()).filter((tag) => tag);
        }
      }
      return [];
    };
    onMounted(() => {
      if (typeof window !== "undefined" && window.Swiper) {
        const slider = document.querySelector(".project-slides-swiper");
        if (slider && !slider.swiper) {
          new window.Swiper(slider, {
            slidesPerView: 1,
            loop: projectSlides.value.length > 1,
            pagination: {
              el: ".project-slides-pagination",
              clickable: true
            },
            autoplay: projectSlides.value.length > 1 ? { delay: 5e3 } : false
          });
        }
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${projectTitle.value} | ${seo.value.website_name}`,
        description: getProjectDescription(project.value),
        image: project.value.image_link || (projectSlides.value.length ? projectSlides.value[0] : null),
        url: getProjectUrl(project.value),
        type: "article",
        keywords: getProjectTags(project.value.keywords).join(", ")
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-2138fbc4${_scopeId}><div class="container" data-v-2138fbc4${_scopeId}><div class="row" data-v-2138fbc4${_scopeId}><div class="col-12" data-v-2138fbc4${_scopeId}><div class="breadcrumb-content text-center" data-v-2138fbc4${_scopeId}><h2 class="text-white text-uppercase mb-3 breadcrumb-title" data-v-2138fbc4${_scopeId}>${ssrInterpolate(projectTitle.value)}</h2><ol class="breadcrumb d-flex justify-content-center flex-wrap" data-v-2138fbc4${_scopeId}><li class="breadcrumb-item" data-v-2138fbc4${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item" data-v-2138fbc4${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("projects.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Our Projects"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Our Projects")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-2138fbc4${_scopeId}>${ssrInterpolate(projectTitle.value)}</li></ol></div></div></div></div></section><section id="project" class="section blog-area ptb_100" data-v-2138fbc4${_scopeId}><div class="container" data-v-2138fbc4${_scopeId}><div class="row" data-v-2138fbc4${_scopeId}><div class="col-12 col-lg-8" data-v-2138fbc4${_scopeId}><article class="single-blog-details" data-v-2138fbc4${_scopeId}>`);
            if (projectSlides.value.length) {
              _push2(`<div class="blog-thumb" data-v-2138fbc4${_scopeId}><div class="swiper project-slides-swiper" data-v-2138fbc4${_scopeId}><div class="swiper-wrapper" data-v-2138fbc4${_scopeId}><!--[-->`);
              ssrRenderList(projectSlides.value, (slide, index) => {
                _push2(`<div class="swiper-slide" data-v-2138fbc4${_scopeId}><img${ssrRenderAttr("src", slide)}${ssrRenderAttr("alt", projectTitle.value)} class="img-fluid" data-v-2138fbc4${_scopeId}></div>`);
              });
              _push2(`<!--]--></div><div class="project-slides-pagination" data-v-2138fbc4${_scopeId}></div></div></div>`);
            } else if (project.value.image_link) {
              _push2(`<div class="blog-thumb" data-v-2138fbc4${_scopeId}><img${ssrRenderAttr("src", project.value.image_link)}${ssrRenderAttr("alt", projectTitle.value)} class="img-fluid" data-v-2138fbc4${_scopeId}></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="blog-content digimax-blog p-3" data-v-2138fbc4${_scopeId}><div class="meta-info d-flex flex-wrap align-items-center py-2" data-v-2138fbc4${_scopeId}><ul class="d-flex flex-wrap align-items-center mb-0" data-v-2138fbc4${_scopeId}>`);
            if (project.value.service) {
              _push2(`<li class="mr-3" data-v-2138fbc4${_scopeId}><i class="fas fa-tag mr-1" data-v-2138fbc4${_scopeId}></i>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("services.show", project.value.service.slug)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(getServiceTitle(project.value.service))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(getServiceTitle(project.value.service)), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</li>`);
            } else {
              _push2(`<!---->`);
            }
            if (project.value.created_at_formatted) {
              _push2(`<li class="mr-3" data-v-2138fbc4${_scopeId}><i class="far fa-calendar mr-1" data-v-2138fbc4${_scopeId}></i><a href="#" data-v-2138fbc4${_scopeId}>${ssrInterpolate(project.value.created_at_formatted)}</a></li>`);
            } else {
              _push2(`<!---->`);
            }
            if (project.value.client) {
              _push2(`<li data-v-2138fbc4${_scopeId}><i class="fas fa-user mr-1" data-v-2138fbc4${_scopeId}></i><a href="#" data-v-2138fbc4${_scopeId}>${ssrInterpolate(getClientName(project.value.client))}</a></li>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</ul></div><div class="blog-details" data-v-2138fbc4${_scopeId}><h3 class="blog-title py-3" data-v-2138fbc4${_scopeId}>${ssrInterpolate(projectTitle.value)}</h3><div class="blog-content-text" data-v-2138fbc4${_scopeId}>${project.value.content ?? ""}</div></div>`);
            if (project.value.keywords) {
              _push2(`<div class="blog-tags mt-3 pt-3 border-top" data-v-2138fbc4${_scopeId}><span class="font-weight-bold mr-2" data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Tags"))}:</span>`);
              if (typeof project.value.keywords === "object") {
                _push2(`<!--[-->`);
                ssrRenderList(getProjectTags(project.value.keywords), (tag, index) => {
                  _push2(`<span class="badge badge-secondary mr-2 mb-2" data-v-2138fbc4${_scopeId}>${ssrInterpolate(tag)}</span>`);
                });
                _push2(`<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></article></div><div class="col-12 col-lg-4" data-v-2138fbc4${_scopeId}><aside class="sidebar mb-5 mb-lg-0" data-v-2138fbc4${_scopeId}><div class="single-widget" data-v-2138fbc4${_scopeId}><div class="widget catagory-widget" data-v-2138fbc4${_scopeId}><h5 class="text-uppercase d-block py-3" data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Project Details"))}</h5><div class="widget-content" data-v-2138fbc4${_scopeId}><ul class="widget-items" data-v-2138fbc4${_scopeId}>`);
            if (project.value.service) {
              _push2(`<li data-v-2138fbc4${_scopeId}><span data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Service Category"))}</span><span class="mx-3" data-v-2138fbc4${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("services.show", project.value.service.slug)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(getServiceTitle(project.value.service))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(getServiceTitle(project.value.service)), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</span></li>`);
            } else {
              _push2(`<!---->`);
            }
            if (project.value.delivery_date) {
              _push2(`<li data-v-2138fbc4${_scopeId}><span data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Delivery Date"))}</span><span class="mx-3" data-v-2138fbc4${_scopeId}>${ssrInterpolate(project.value.delivery_date)}</span></li>`);
            } else {
              _push2(`<!---->`);
            }
            if (project.value.client) {
              _push2(`<li data-v-2138fbc4${_scopeId}><span data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Client"))}</span><span class="mx-3" data-v-2138fbc4${_scopeId}>`);
              if (project.value.client.link) {
                _push2(`<a${ssrRenderAttr("href", project.value.client.link)} target="_blank" rel="noopener" data-v-2138fbc4${_scopeId}><span class="project-client" data-v-2138fbc4${_scopeId}>`);
                if (project.value.client.image_link) {
                  _push2(`<img${ssrRenderAttr("src", project.value.client.image_link)}${ssrRenderAttr("alt", getClientName(project.value.client))} data-v-2138fbc4${_scopeId}>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(` ${ssrInterpolate(getClientName(project.value.client))}</span></a>`);
              } else {
                _push2(`<span class="project-client" data-v-2138fbc4${_scopeId}>`);
                if (project.value.client.image_link) {
                  _push2(`<img${ssrRenderAttr("src", project.value.client.image_link)}${ssrRenderAttr("alt", getClientName(project.value.client))} data-v-2138fbc4${_scopeId}>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(` ${ssrInterpolate(getClientName(project.value.client))}</span>`);
              }
              _push2(`</span></li>`);
            } else {
              _push2(`<!---->`);
            }
            if (project.value.location) {
              _push2(`<li data-v-2138fbc4${_scopeId}><span data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Location"))}</span><span class="mx-3" data-v-2138fbc4${_scopeId}>${ssrInterpolate(project.value.location)}</span></li>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</ul></div></div></div></aside></div></div></div></section>`);
            if (relatedProjects.value.length) {
              _push2(`<section id="related-projects" class="section blog-area ptb_100 bg-gray" data-v-2138fbc4${_scopeId}><div class="container" data-v-2138fbc4${_scopeId}><div class="row justify-content-center" data-v-2138fbc4${_scopeId}><div class="col-12 col-md-10 col-lg-7" data-v-2138fbc4${_scopeId}><div class="section-heading text-center" data-v-2138fbc4${_scopeId}><h2 data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Related Projects"))}</h2><p class="d-none d-sm-block mt-4" data-v-2138fbc4${_scopeId}>${ssrInterpolate(trans("Discover more of our recent work crafted for clients across industries."))}</p></div></div></div><div class="row" data-v-2138fbc4${_scopeId}><!--[-->`);
              ssrRenderList(relatedProjects.value, (item) => {
                _push2(`<div class="col-12 col-md-6 col-lg-4 mb-4" data-v-2138fbc4${_scopeId}>`);
                _push2(ssrRenderComponent(RelatedItem, {
                  item,
                  "route-name": "projects.show",
                  "show-meta": true
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              });
              _push2(`<!--]--></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3 breadcrumb-title" }, toDisplayString(projectTitle.value), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center flex-wrap" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("projects.index")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Our Projects")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(projectTitle.value), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", {
                id: "project",
                class: "section blog-area ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12 col-lg-8" }, [
                      createVNode("article", { class: "single-blog-details" }, [
                        projectSlides.value.length ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "blog-thumb"
                        }, [
                          createVNode("div", { class: "swiper project-slides-swiper" }, [
                            createVNode("div", { class: "swiper-wrapper" }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(projectSlides.value, (slide, index) => {
                                return openBlock(), createBlock("div", {
                                  key: index,
                                  class: "swiper-slide"
                                }, [
                                  createVNode("img", {
                                    src: slide,
                                    alt: projectTitle.value,
                                    class: "img-fluid"
                                  }, null, 8, ["src", "alt"])
                                ]);
                              }), 128))
                            ]),
                            createVNode("div", { class: "project-slides-pagination" })
                          ])
                        ])) : project.value.image_link ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "blog-thumb"
                        }, [
                          createVNode("img", {
                            src: project.value.image_link,
                            alt: projectTitle.value,
                            class: "img-fluid"
                          }, null, 8, ["src", "alt"])
                        ])) : createCommentVNode("", true),
                        createVNode("div", { class: "blog-content digimax-blog p-3" }, [
                          createVNode("div", { class: "meta-info d-flex flex-wrap align-items-center py-2" }, [
                            createVNode("ul", { class: "d-flex flex-wrap align-items-center mb-0" }, [
                              project.value.service ? (openBlock(), createBlock("li", {
                                key: 0,
                                class: "mr-3"
                              }, [
                                createVNode("i", { class: "fas fa-tag mr-1" }),
                                createVNode(unref(Link), {
                                  href: _ctx.route("services.show", project.value.service.slug)
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(getServiceTitle(project.value.service)), 1)
                                  ]),
                                  _: 1
                                }, 8, ["href"])
                              ])) : createCommentVNode("", true),
                              project.value.created_at_formatted ? (openBlock(), createBlock("li", {
                                key: 1,
                                class: "mr-3"
                              }, [
                                createVNode("i", { class: "far fa-calendar mr-1" }),
                                createVNode("a", { href: "#" }, toDisplayString(project.value.created_at_formatted), 1)
                              ])) : createCommentVNode("", true),
                              project.value.client ? (openBlock(), createBlock("li", { key: 2 }, [
                                createVNode("i", { class: "fas fa-user mr-1" }),
                                createVNode("a", { href: "#" }, toDisplayString(getClientName(project.value.client)), 1)
                              ])) : createCommentVNode("", true)
                            ])
                          ]),
                          createVNode("div", { class: "blog-details" }, [
                            createVNode("h3", { class: "blog-title py-3" }, toDisplayString(projectTitle.value), 1),
                            createVNode("div", {
                              class: "blog-content-text",
                              innerHTML: project.value.content
                            }, null, 8, ["innerHTML"])
                          ]),
                          project.value.keywords ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "blog-tags mt-3 pt-3 border-top"
                          }, [
                            createVNode("span", { class: "font-weight-bold mr-2" }, toDisplayString(trans("Tags")) + ":", 1),
                            typeof project.value.keywords === "object" ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(getProjectTags(project.value.keywords), (tag, index) => {
                              return openBlock(), createBlock("span", {
                                key: index,
                                class: "badge badge-secondary mr-2 mb-2"
                              }, toDisplayString(tag), 1);
                            }), 128)) : createCommentVNode("", true)
                          ])) : createCommentVNode("", true)
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-lg-4" }, [
                      createVNode("aside", { class: "sidebar mb-5 mb-lg-0" }, [
                        createVNode("div", { class: "single-widget" }, [
                          createVNode("div", { class: "widget catagory-widget" }, [
                            createVNode("h5", { class: "text-uppercase d-block py-3" }, toDisplayString(trans("Project Details")), 1),
                            createVNode("div", { class: "widget-content" }, [
                              createVNode("ul", { class: "widget-items" }, [
                                project.value.service ? (openBlock(), createBlock("li", { key: 0 }, [
                                  createVNode("span", null, toDisplayString(trans("Service Category")), 1),
                                  createVNode("span", { class: "mx-3" }, [
                                    createVNode(unref(Link), {
                                      href: _ctx.route("services.show", project.value.service.slug)
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(getServiceTitle(project.value.service)), 1)
                                      ]),
                                      _: 1
                                    }, 8, ["href"])
                                  ])
                                ])) : createCommentVNode("", true),
                                project.value.delivery_date ? (openBlock(), createBlock("li", { key: 1 }, [
                                  createVNode("span", null, toDisplayString(trans("Delivery Date")), 1),
                                  createVNode("span", { class: "mx-3" }, toDisplayString(project.value.delivery_date), 1)
                                ])) : createCommentVNode("", true),
                                project.value.client ? (openBlock(), createBlock("li", { key: 2 }, [
                                  createVNode("span", null, toDisplayString(trans("Client")), 1),
                                  createVNode("span", { class: "mx-3" }, [
                                    project.value.client.link ? (openBlock(), createBlock("a", {
                                      key: 0,
                                      href: project.value.client.link,
                                      target: "_blank",
                                      rel: "noopener"
                                    }, [
                                      createVNode("span", { class: "project-client" }, [
                                        project.value.client.image_link ? (openBlock(), createBlock("img", {
                                          key: 0,
                                          src: project.value.client.image_link,
                                          alt: getClientName(project.value.client)
                                        }, null, 8, ["src", "alt"])) : createCommentVNode("", true),
                                        createTextVNode(" " + toDisplayString(getClientName(project.value.client)), 1)
                                      ])
                                    ], 8, ["href"])) : (openBlock(), createBlock("span", {
                                      key: 1,
                                      class: "project-client"
                                    }, [
                                      project.value.client.image_link ? (openBlock(), createBlock("img", {
                                        key: 0,
                                        src: project.value.client.image_link,
                                        alt: getClientName(project.value.client)
                                      }, null, 8, ["src", "alt"])) : createCommentVNode("", true),
                                      createTextVNode(" " + toDisplayString(getClientName(project.value.client)), 1)
                                    ]))
                                  ])
                                ])) : createCommentVNode("", true),
                                project.value.location ? (openBlock(), createBlock("li", { key: 3 }, [
                                  createVNode("span", null, toDisplayString(trans("Location")), 1),
                                  createVNode("span", { class: "mx-3" }, toDisplayString(project.value.location), 1)
                                ])) : createCommentVNode("", true)
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ]),
              relatedProjects.value.length ? (openBlock(), createBlock("section", {
                key: 0,
                id: "related-projects",
                class: "section blog-area ptb_100 bg-gray"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-7" }, [
                      createVNode("div", { class: "section-heading text-center" }, [
                        createVNode("h2", null, toDisplayString(trans("Related Projects")), 1),
                        createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("Discover more of our recent work crafted for clients across industries.")), 1)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(relatedProjects.value, (item) => {
                      return openBlock(), createBlock("div", {
                        key: item.id,
                        class: "col-12 col-md-6 col-lg-4 mb-4"
                      }, [
                        createVNode(RelatedItem, {
                          item,
                          "route-name": "projects.show",
                          "show-meta": true
                        }, null, 8, ["item"])
                      ]);
                    }), 128))
                  ])
                ])
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$e = _sfc_main$e.setup;
_sfc_main$e.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Project/resources/assets/js/Pages/ProjectShow.vue");
  return _sfc_setup$e ? _sfc_setup$e(props, ctx) : void 0;
};
const ProjectShow = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-2138fbc4"]]);
const __vite_glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ProjectShow
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$d = {
  __name: "ServiceIndex",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const categories = computed(() => page.props.categories || []);
    const filters = computed(() => page.props.filters || {});
    const searchQuery = computed(() => String(filters.value.search || "").trim());
    const services = computed(() => {
      const source = page.props.services || { data: [], links: [], last_page: 1 };
      const data = Array.isArray(source.data) ? source.data.filter((service) => service && service.id) : [];
      return {
        ...source,
        data
      };
    });
    const locale = computed(() => page.props.locale || "en");
    const activeCategorySlug = computed(() => filters.value.category || "");
    const translateField = (value) => {
      if (!value) return "";
      if (typeof value === "string") return value;
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || "";
      }
      return "";
    };
    const getCategoryName = (category) => translateField(category == null ? void 0 : category.title) || (category == null ? void 0 : category.title) || "";
    const getCategoryUrl = (category) => {
      if (!category || !category.slug) {
        return route("services.index");
      }
      try {
        return route("services.index", { category: category.slug });
      } catch (e) {
        return route("services.index");
      }
    };
    const pagination = computed(() => {
      var _a, _b, _c;
      const links = ((_a = services.value) == null ? void 0 : _a.links) || [];
      const pages = links.slice(1, -1).filter((link) => link.url && /^[0-9]+$/.test(link.label));
      return {
        prev: ((_b = links[0]) == null ? void 0 : _b.url) || null,
        next: ((_c = links[links.length - 1]) == null ? void 0 : _c.url) || null,
        pages
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${trans("Our Services")} | ${seo.value.website_name}`,
        description: `${trans("Explore our comprehensive range of digital services")} - ${seo.value.website_desc || ""}`,
        type: "website"
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-7cb7e02e${_scopeId}><div class="container" data-v-7cb7e02e${_scopeId}><div class="row align-items-center justify-content-between" data-v-7cb7e02e${_scopeId}><div class="col-12" data-v-7cb7e02e${_scopeId}><div class="breadcrumb-content text-center" data-v-7cb7e02e${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-7cb7e02e${_scopeId}>${ssrInterpolate(trans("Our Services"))}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-7cb7e02e${_scopeId}><li class="breadcrumb-item" data-v-7cb7e02e${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home"),
              class: "text-uppercase text-white"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-7cb7e02e${_scopeId}>${ssrInterpolate(trans("Our Services"))}</li></ol></div></div></div></div></div><section id="service" class="section service-area ptb_100" data-v-7cb7e02e${_scopeId}><div class="container" data-v-7cb7e02e${_scopeId}><div class="row justify-content-center" data-v-7cb7e02e${_scopeId}><div class="col-12 col-md-10 col-lg-7" data-v-7cb7e02e${_scopeId}><div class="section-heading text-center" data-v-7cb7e02e${_scopeId}><h2 data-v-7cb7e02e${_scopeId}>${ssrInterpolate(trans("Our Services"))}</h2><p class="d-none d-sm-block mt-4" data-v-7cb7e02e${_scopeId}>${ssrInterpolate(trans("Explore our services tailored to your business goals and growth"))}</p><p class="d-block d-sm-none mt-4" data-v-7cb7e02e${_scopeId}>${ssrInterpolate(trans("Explore our services tailored to your business goals and growth"))}</p></div></div></div>`);
            if (categories.value.length) {
              _push2(`<div class="row mb-5" data-v-7cb7e02e${_scopeId}><div class="col-12" data-v-7cb7e02e${_scopeId}><ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center" data-v-7cb7e02e${_scopeId}><li class="nav-item" data-v-7cb7e02e${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("services.index"),
                class: ["nav-link", { active: !activeCategorySlug.value }]
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(trans("All"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(trans("All")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</li><!--[-->`);
              ssrRenderList(categories.value, (category) => {
                _push2(`<li class="nav-item" data-v-7cb7e02e${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: getCategoryUrl(category),
                  class: ["nav-link", { active: activeCategorySlug.value === category.slug }]
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(getCategoryName(category))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(getCategoryName(category)), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="row mb-minus-30 services-grid" data-v-7cb7e02e${_scopeId}>`);
            if (services.value.data && services.value.data.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(services.value.data, (service) => {
                _push2(`<div class="col-12 col-md-6 col-lg-4 mb-30" data-v-7cb7e02e${_scopeId}>`);
                _push2(ssrRenderComponent(ServiceCard, {
                  service,
                  highlight: searchQuery.value
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="col-12" data-v-7cb7e02e${_scopeId}><div class="text-center py-5" data-v-7cb7e02e${_scopeId}><h3 class="text-muted" data-v-7cb7e02e${_scopeId}>${ssrInterpolate(trans("No services found"))} <i class="fas fa-times text-danger" data-v-7cb7e02e${_scopeId}></i></h3></div></div>`);
            }
            _push2(`</div>`);
            if (services.value.last_page > 1) {
              _push2(`<div class="row" data-v-7cb7e02e${_scopeId}><div class="col-12" data-v-7cb7e02e${_scopeId}><ul class="pagination justify-content-center" data-v-7cb7e02e${_scopeId}><li class="${ssrRenderClass([{ disabled: !pagination.value.prev }, "px-1"])}" data-v-7cb7e02e${_scopeId}>`);
              if (pagination.value.prev) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.prev,
                  "aria-label": "Previous"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-7cb7e02e${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Previous" data-v-7cb7e02e${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-7cb7e02e${_scopeId}></i></a>`);
              }
              _push2(`</li><!--[-->`);
              ssrRenderList(pagination.value.pages, (link) => {
                _push2(`<li class="${ssrRenderClass(["px-1", link.active ? "active" : ""])}" data-v-7cb7e02e${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: link.url,
                  "aria-label": trans("Go to page") + " " + link.label,
                  title: trans("Go to page") + " " + link.label
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(link.label)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(link.label), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--><li class="${ssrRenderClass([{ disabled: !pagination.value.next }, "px-1"])}" data-v-7cb7e02e${_scopeId}>`);
              if (pagination.value.next) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.next,
                  "aria-label": "Next"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-7cb7e02e${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Next" data-v-7cb7e02e${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-7cb7e02e${_scopeId}></i></a>`);
              }
              _push2(`</li></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section>`);
          } else {
            return [
              createVNode("div", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(trans("Our Services")), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("home"),
                              class: "text-uppercase text-white"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(trans("Our Services")), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", {
                id: "service",
                class: "section service-area ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-7" }, [
                      createVNode("div", { class: "section-heading text-center" }, [
                        createVNode("h2", null, toDisplayString(trans("Our Services")), 1),
                        createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("Explore our services tailored to your business goals and growth")), 1),
                        createVNode("p", { class: "d-block d-sm-none mt-4" }, toDisplayString(trans("Explore our services tailored to your business goals and growth")), 1)
                      ])
                    ])
                  ]),
                  categories.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row mb-5"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center" }, [
                        createVNode("li", { class: "nav-item" }, [
                          createVNode(unref(Link), {
                            href: _ctx.route("services.index"),
                            class: ["nav-link", { active: !activeCategorySlug.value }]
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(trans("All")), 1)
                            ]),
                            _: 1
                          }, 8, ["href", "class"])
                        ]),
                        (openBlock(true), createBlock(Fragment, null, renderList(categories.value, (category) => {
                          return openBlock(), createBlock("li", {
                            key: category.id || category.slug,
                            class: "nav-item"
                          }, [
                            createVNode(unref(Link), {
                              href: getCategoryUrl(category),
                              class: ["nav-link", { active: activeCategorySlug.value === category.slug }]
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(getCategoryName(category)), 1)
                              ]),
                              _: 2
                            }, 1032, ["href", "class"])
                          ]);
                        }), 128))
                      ])
                    ])
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "row mb-minus-30 services-grid" }, [
                    services.value.data && services.value.data.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(services.value.data, (service) => {
                      return openBlock(), createBlock("div", {
                        key: service.id,
                        class: "col-12 col-md-6 col-lg-4 mb-30"
                      }, [
                        createVNode(ServiceCard, {
                          service,
                          highlight: searchQuery.value
                        }, null, 8, ["service", "highlight"])
                      ]);
                    }), 128)) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "col-12"
                    }, [
                      createVNode("div", { class: "text-center py-5" }, [
                        createVNode("h3", { class: "text-muted" }, [
                          createTextVNode(toDisplayString(trans("No services found")) + " ", 1),
                          createVNode("i", { class: "fas fa-times text-danger" })
                        ])
                      ])
                    ]))
                  ]),
                  services.value.last_page > 1 ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "row"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "pagination justify-content-center" }, [
                        createVNode("li", {
                          class: [{ disabled: !pagination.value.prev }, "px-1"]
                        }, [
                          pagination.value.prev ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.prev,
                            "aria-label": "Previous"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Previous"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                            }, null, 2)
                          ]))
                        ], 2),
                        (openBlock(true), createBlock(Fragment, null, renderList(pagination.value.pages, (link) => {
                          return openBlock(), createBlock("li", {
                            key: link.label,
                            class: ["px-1", link.active ? "active" : ""]
                          }, [
                            createVNode(unref(Link), {
                              href: link.url,
                              "aria-label": trans("Go to page") + " " + link.label,
                              title: trans("Go to page") + " " + link.label
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(link.label), 1)
                              ]),
                              _: 2
                            }, 1032, ["href", "aria-label", "title"])
                          ], 2);
                        }), 128)),
                        createVNode("li", {
                          class: [{ disabled: !pagination.value.next }, "px-1"]
                        }, [
                          pagination.value.next ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.next,
                            "aria-label": "Next"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Next"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                            }, null, 2)
                          ]))
                        ], 2)
                      ])
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$d = _sfc_main$d.setup;
_sfc_main$d.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Services/resources/assets/js/Pages/ServiceIndex.vue");
  return _sfc_setup$d ? _sfc_setup$d(props, ctx) : void 0;
};
const ServiceIndex = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-7cb7e02e"]]);
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ServiceIndex
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$c = {
  __name: "ServiceShow",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.seo);
    const pricingPlans = computed(() => page.props.pricingPlans || []);
    const breadcrumbStyle = computed(() => {
      var _a;
      return ((_a = service.value) == null ? void 0 : _a.image_link) ? { backgroundImage: `url('${service.value.image_link}')` } : null;
    });
    const locale = computed(() => page.props.locale || "en");
    const service = computed(() => page.props.service);
    const relatedServices = computed(() => page.props.relatedServices || []);
    const relatedProjects = computed(() => page.props.relatedProjects || []);
    computed(() => page.props.previousService);
    computed(() => page.props.nextService);
    const getServiceUrl = (serviceItem) => {
      if (!serviceItem || !serviceItem.slug) {
        return "#";
      }
      try {
        return route("services.show", serviceItem.slug);
      } catch (e) {
        return "#";
      }
    };
    const getServiceTitle = (serviceItem) => {
      if (!serviceItem || !serviceItem.title) {
        return "";
      }
      if (typeof serviceItem.title === "string") {
        return serviceItem.title;
      }
      if (typeof serviceItem.title === "object") {
        return serviceItem.title[locale.value] || serviceItem.title["en"] || serviceItem.title[Object.keys(serviceItem.title)[0]] || "";
      }
      return "";
    };
    const getServiceDescription = (serviceItem) => {
      if (!serviceItem || !serviceItem.description) {
        return "";
      }
      if (typeof serviceItem.description === "string") {
        return serviceItem.description;
      }
      if (typeof serviceItem.description === "object") {
        return serviceItem.description[locale.value] || serviceItem.description["en"] || serviceItem.description[Object.keys(serviceItem.description)[0]] || "";
      }
      return "";
    };
    const getCategoryName = (category) => {
      if (!category) return "";
      if (category.title) {
        if (typeof category.title === "string") {
          return category.title;
        }
        if (typeof category.title === "object") {
          return category.title[locale.value] || category.title["en"] || category.title[Object.keys(category.title)[0]] || "";
        }
      }
      if (category.name) {
        if (typeof category.name === "string") {
          return category.name;
        }
        if (typeof category.name === "object") {
          return category.name[locale.value] || category.name["en"] || category.name[Object.keys(category.name)[0]] || "";
        }
      }
      return "";
    };
    const translateField = (value) => {
      if (!value) return "";
      if (typeof value === "string") return value;
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || "";
      }
      return "";
    };
    const getPricingTitle = (plan) => translateField(plan == null ? void 0 : plan.title) || (plan == null ? void 0 : plan.title) || "";
    const getPricingDesc = (plan) => translateField(plan == null ? void 0 : plan.description) || (plan == null ? void 0 : plan.description) || "";
    const getFeatureName = (feature) => translateField(feature == null ? void 0 : feature.name) || (feature == null ? void 0 : feature.name) || "";
    const getFeatureTitle = (feature) => translateField(feature == null ? void 0 : feature.title) || (feature == null ? void 0 : feature.title) || "";
    const getFeatureDescription = (feature) => translateField(feature == null ? void 0 : feature.description) || (feature == null ? void 0 : feature.description) || "";
    const formatBillingCycle = (cycle) => {
      if (!cycle) return "";
      const capitalized = cycle.charAt(0).toUpperCase() + cycle.slice(1);
      return `/${trans(capitalized)}`;
    };
    const getWhatsAppLink = (plan) => {
      var _a;
      const whatsappNumber = (_a = settings.value) == null ? void 0 : _a.whatsapp;
      const digits = String(whatsappNumber).replace(/\D/g, "");
      const planTitle = getPricingTitle(plan);
      const serviceTitle = getServiceTitle(service.value);
      const message = encodeURIComponent(
        `${trans("Hello, I am interested in the")} "${planTitle}" ${trans("plan for")} "${serviceTitle}" ${trans("service")}.`
      );
      return `https://wa.me/${digits}?text=${message}`;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$n, {
        title: `${getServiceTitle(service.value)} | ${seo.value.website_name}`,
        description: getServiceDescription(service.value),
        image: service.value.image_link,
        url: getServiceUrl(service.value),
        type: "service",
        keywords: service.value.keywords || (service.value.category ? getCategoryName(service.value.category) : null)
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-4b8db751${_scopeId}><div class="container" data-v-4b8db751${_scopeId}><div class="row align-items-center justify-content-between" data-v-4b8db751${_scopeId}><div class="col-12" data-v-4b8db751${_scopeId}><div class="breadcrumb-content text-center" data-v-4b8db751${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-4b8db751${_scopeId}>${ssrInterpolate(getServiceTitle(service.value))}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-4b8db751${_scopeId}><li class="breadcrumb-item" data-v-4b8db751${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home"),
              class: "text-uppercase text-white"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item" data-v-4b8db751${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("services.index"),
              class: "text-uppercase text-white"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Our Services"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Our Services")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-4b8db751${_scopeId}>${ssrInterpolate(getServiceTitle(service.value))}</li></ol></div></div></div></div></div><section class="section service-details-area ptb_50" data-v-4b8db751${_scopeId}><div class="container" data-v-4b8db751${_scopeId}><div class="" data-v-4b8db751${_scopeId}><div class="service-details" data-v-4b8db751${_scopeId}><div class="service-details__card" data-v-4b8db751${_scopeId}><div class="service-details__body" data-v-4b8db751${_scopeId}><h2 class="service-details__title" data-v-4b8db751${_scopeId}>${ssrInterpolate(getServiceTitle(service.value))}</h2>`);
            if (getServiceDescription(service.value)) {
              _push2(`<p class="service-details__excerpt" data-v-4b8db751${_scopeId}>${ssrInterpolate(getServiceDescription(service.value))}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="service-details__content" data-v-4b8db751${_scopeId}>${service.value.content ?? ""}</div>`);
            if (service.value.features && service.value.features.length > 0) {
              _push2(`<section class="features mt-5" data-v-4b8db751${_scopeId}><!--[-->`);
              ssrRenderList(service.value.features, (feature, index) => {
                _push2(`<article class="feature" style="${ssrRenderStyle({ animationDelay: `${index * 0.1}s` })}" data-v-4b8db751${_scopeId}><i class="${ssrRenderClass(feature.icon || "fas fa-check-circle")}" data-v-4b8db751${_scopeId}></i><h3 data-v-4b8db751${_scopeId}>${ssrInterpolate(getFeatureTitle(feature))}</h3>`);
                if (getFeatureDescription(feature)) {
                  _push2(`<p data-v-4b8db751${_scopeId}>${ssrInterpolate(getFeatureDescription(feature))}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</article>`);
              });
              _push2(`<!--]--></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            if (relatedProjects.value.length) {
              _push2(`<div class="portfolio-details-righ-widget mb-30" data-v-4b8db751${_scopeId}><h3 class="mb-5" data-v-4b8db751${_scopeId}>${ssrInterpolate(trans("Related Projects"))}:</h3><div class="row" data-v-4b8db751${_scopeId}><!--[-->`);
              ssrRenderList(relatedProjects.value, (item) => {
                _push2(`<div class="service-client-item mb-15 col-4" data-v-4b8db751${_scopeId}>`);
                _push2(ssrRenderComponent(RelatedItem, {
                  item,
                  "route-name": "projects.show",
                  "show-meta": true
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section>`);
            if (pricingPlans.value.length) {
              _push2(`<section id="pricing" class="section price-plan-area bg-grey overflow-hidden ptb_50" data-v-4b8db751${_scopeId}><div class="container" data-v-4b8db751${_scopeId}><div class="row justify-content-center" data-v-4b8db751${_scopeId}><div class="col-12 col-md-10 col-lg-7" data-v-4b8db751${_scopeId}><div class="section-heading text-center" data-v-4b8db751${_scopeId}><h2 data-v-4b8db751${_scopeId}>${ssrInterpolate(trans("Service Pricing"))}</h2><p class="d-none d-sm-block mt-4" data-v-4b8db751${_scopeId}>${ssrInterpolate(trans("Choose the plan that fits your needs and budget."))}</p><p class="d-block d-sm-none mt-4" data-v-4b8db751${_scopeId}>${ssrInterpolate(trans("Plans tailored for your needs."))}</p></div></div></div><div class="row justify-content-center" data-v-4b8db751${_scopeId}><div class="col-12 col-lg-12" data-v-4b8db751${_scopeId}><div class="row price-plan-wrapper" data-v-4b8db751${_scopeId}><!--[-->`);
              ssrRenderList(pricingPlans.value, (plan, index) => {
                _push2(`<div class="col-12 col-md-4 mt-4 mt-md-0" data-v-4b8db751${_scopeId}><div class="${ssrRenderClass([
                  "single-price-plan",
                  `color-${index % 3 + 1}`,
                  "bg-hover",
                  "hover-top",
                  "text-center",
                  "p-5",
                  plan.is_recommended ? "active" : ""
                ])}" data-v-4b8db751${_scopeId}><div class="plan-title mb-2 mb-sm-3" data-v-4b8db751${_scopeId}><h3 class="mb-2" data-v-4b8db751${_scopeId}>${ssrInterpolate(getPricingTitle(plan))} `);
                if (!!plan.is_recommended) {
                  _push2(`<sup data-v-4b8db751${_scopeId}><span class="badge badge-pill badge-warning mt-3" data-v-4b8db751${_scopeId}>${ssrInterpolate(trans("Most requested"))}</span></sup>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</h3>`);
                if (getPricingDesc(plan)) {
                  _push2(`<p data-v-4b8db751${_scopeId}>${ssrInterpolate(getPricingDesc(plan))}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="plan-price pb-2 pb-sm-3" data-v-4b8db751${_scopeId}><span class="h1 fw-7" data-v-4b8db751${_scopeId}>${ssrInterpolate(plan.price)}$</span>`);
                if (plan.billing_cycle) {
                  _push2(`<sub class="validity text-muted fw-5" data-v-4b8db751${_scopeId}>${ssrInterpolate(formatBillingCycle(plan.billing_cycle))}</sub>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (plan.features && plan.features.length) {
                  _push2(`<div class="plan-description" data-v-4b8db751${_scopeId}><ul class="plan-features" data-v-4b8db751${_scopeId}><!--[-->`);
                  ssrRenderList(plan.features, (feature) => {
                    _push2(`<li class="${ssrRenderClass(["py-2", "d-flex", "align-items-center", !feature.is_included ? "text-muted" : ""])}" data-v-4b8db751${_scopeId}><i class="${ssrRenderClass([
                      "mx-1",
                      feature.is_included ? "fas fa-check text-success" : "fas fa-times text-danger"
                    ])}" data-v-4b8db751${_scopeId}></i> ${ssrInterpolate(feature.label || getFeatureName(feature))}</li>`);
                  });
                  _push2(`<!--]--></ul></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="plan-button" data-v-4b8db751${_scopeId}><a${ssrRenderAttr("href", getWhatsAppLink(plan))} target="_blank" rel="noopener noreferrer" class="btn btn-bordered mt-3"${ssrRenderAttr("aria-label", trans("Get Started with") + " " + getPricingTitle(plan))}${ssrRenderAttr("title", trans("Get Started with") + " " + getPricingTitle(plan))} data-v-4b8db751${_scopeId}><svg class="svg-inline--fa fa-whatsapp fa-w-14 mx-1" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="whatsapp" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg="" data-v-4b8db751${_scopeId}><path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" data-v-4b8db751${_scopeId}></path></svg> ${ssrInterpolate(trans("Get Started"))}</a></div></div></div>`);
              });
              _push2(`<!--]--></div></div></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
            if (relatedServices.value.length) {
              _push2(`<section class="ptb_50" data-v-4b8db751${_scopeId}><div class="container" data-v-4b8db751${_scopeId}><div class="row" data-v-4b8db751${_scopeId}><div class="col-12" data-v-4b8db751${_scopeId}><div class="related-blogs mt-20 mt-xs-10" data-v-4b8db751${_scopeId}><h3 class="mb-5" data-v-4b8db751${_scopeId}>${ssrInterpolate(trans("Related Services"))}:</h3><div class="row" data-v-4b8db751${_scopeId}><!--[-->`);
              ssrRenderList(relatedServices.value, (item) => {
                _push2(`<div class="col-md-4 mb-30" data-v-4b8db751${_scopeId}>`);
                _push2(ssrRenderComponent(ServiceCard, { service: item }, null, _parent2, _scopeId));
                _push2(`</div>`);
              });
              _push2(`<!--]--></div></div></div></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(getServiceTitle(service.value)), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("home"),
                              class: "text-uppercase text-white"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("services.index"),
                              class: "text-uppercase text-white"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Our Services")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(getServiceTitle(service.value)), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "section service-details-area ptb_50" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "" }, [
                    createVNode("div", { class: "service-details" }, [
                      createVNode("div", { class: "service-details__card" }, [
                        createVNode("div", { class: "service-details__body" }, [
                          createVNode("h2", { class: "service-details__title" }, toDisplayString(getServiceTitle(service.value)), 1),
                          getServiceDescription(service.value) ? (openBlock(), createBlock("p", {
                            key: 0,
                            class: "service-details__excerpt"
                          }, toDisplayString(getServiceDescription(service.value)), 1)) : createCommentVNode("", true),
                          createVNode("div", {
                            class: "service-details__content",
                            innerHTML: service.value.content
                          }, null, 8, ["innerHTML"]),
                          service.value.features && service.value.features.length > 0 ? (openBlock(), createBlock("section", {
                            key: 1,
                            class: "features mt-5"
                          }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(service.value.features, (feature, index) => {
                              return openBlock(), createBlock("article", {
                                key: feature.id,
                                class: "feature",
                                style: { animationDelay: `${index * 0.1}s` }
                              }, [
                                createVNode("i", {
                                  class: feature.icon || "fas fa-check-circle"
                                }, null, 2),
                                createVNode("h3", null, toDisplayString(getFeatureTitle(feature)), 1),
                                getFeatureDescription(feature) ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(getFeatureDescription(feature)), 1)) : createCommentVNode("", true)
                              ], 4);
                            }), 128))
                          ])) : createCommentVNode("", true)
                        ])
                      ]),
                      createCommentVNode("", true)
                    ])
                  ]),
                  relatedProjects.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "portfolio-details-righ-widget mb-30"
                  }, [
                    createVNode("h3", { class: "mb-5" }, toDisplayString(trans("Related Projects")) + ":", 1),
                    createVNode("div", { class: "row" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(relatedProjects.value, (item) => {
                        return openBlock(), createBlock("div", {
                          key: item.id,
                          class: "service-client-item mb-15 col-4"
                        }, [
                          createVNode(RelatedItem, {
                            item,
                            "route-name": "projects.show",
                            "show-meta": true
                          }, null, 8, ["item"])
                        ]);
                      }), 128))
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ]),
              pricingPlans.value.length ? (openBlock(), createBlock("section", {
                key: 0,
                id: "pricing",
                class: "section price-plan-area bg-grey overflow-hidden ptb_50"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-md-10 col-lg-7" }, [
                      createVNode("div", { class: "section-heading text-center" }, [
                        createVNode("h2", null, toDisplayString(trans("Service Pricing")), 1),
                        createVNode("p", { class: "d-none d-sm-block mt-4" }, toDisplayString(trans("Choose the plan that fits your needs and budget.")), 1),
                        createVNode("p", { class: "d-block d-sm-none mt-4" }, toDisplayString(trans("Plans tailored for your needs.")), 1)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-12 col-lg-12" }, [
                      createVNode("div", { class: "row price-plan-wrapper" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(pricingPlans.value, (plan, index) => {
                          return openBlock(), createBlock("div", {
                            key: plan.id,
                            class: "col-12 col-md-4 mt-4 mt-md-0"
                          }, [
                            createVNode("div", {
                              class: [
                                "single-price-plan",
                                `color-${index % 3 + 1}`,
                                "bg-hover",
                                "hover-top",
                                "text-center",
                                "p-5",
                                plan.is_recommended ? "active" : ""
                              ]
                            }, [
                              createVNode("div", { class: "plan-title mb-2 mb-sm-3" }, [
                                createVNode("h3", { class: "mb-2" }, [
                                  createTextVNode(toDisplayString(getPricingTitle(plan)) + " ", 1),
                                  !!plan.is_recommended ? (openBlock(), createBlock("sup", { key: 0 }, [
                                    createVNode("span", { class: "badge badge-pill badge-warning mt-3" }, toDisplayString(trans("Most requested")), 1)
                                  ])) : createCommentVNode("", true)
                                ]),
                                getPricingDesc(plan) ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(getPricingDesc(plan)), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("div", { class: "plan-price pb-2 pb-sm-3" }, [
                                createVNode("span", { class: "h1 fw-7" }, toDisplayString(plan.price) + "$", 1),
                                plan.billing_cycle ? (openBlock(), createBlock("sub", {
                                  key: 0,
                                  class: "validity text-muted fw-5"
                                }, toDisplayString(formatBillingCycle(plan.billing_cycle)), 1)) : createCommentVNode("", true)
                              ]),
                              plan.features && plan.features.length ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "plan-description"
                              }, [
                                createVNode("ul", { class: "plan-features" }, [
                                  (openBlock(true), createBlock(Fragment, null, renderList(plan.features, (feature) => {
                                    return openBlock(), createBlock("li", {
                                      key: feature.id,
                                      class: ["py-2", "d-flex", "align-items-center", !feature.is_included ? "text-muted" : ""]
                                    }, [
                                      createVNode("i", {
                                        class: [
                                          "mx-1",
                                          feature.is_included ? "fas fa-check text-success" : "fas fa-times text-danger"
                                        ]
                                      }, null, 2),
                                      createTextVNode(" " + toDisplayString(feature.label || getFeatureName(feature)), 1)
                                    ], 2);
                                  }), 128))
                                ])
                              ])) : createCommentVNode("", true),
                              createVNode("div", { class: "plan-button" }, [
                                createVNode("a", {
                                  href: getWhatsAppLink(plan),
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  class: "btn btn-bordered mt-3",
                                  "aria-label": trans("Get Started with") + " " + getPricingTitle(plan),
                                  title: trans("Get Started with") + " " + getPricingTitle(plan)
                                }, [
                                  (openBlock(), createBlock("svg", {
                                    class: "svg-inline--fa fa-whatsapp fa-w-14 mx-1",
                                    "aria-hidden": "true",
                                    focusable: "false",
                                    "data-prefix": "fab",
                                    "data-icon": "whatsapp",
                                    role: "img",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    viewBox: "0 0 448 512",
                                    "data-fa-i2svg": ""
                                  }, [
                                    createVNode("path", {
                                      fill: "currentColor",
                                      d: "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
                                    })
                                  ])),
                                  createTextVNode(" " + toDisplayString(trans("Get Started")), 1)
                                ], 8, ["href", "aria-label", "title"])
                              ])
                            ], 2)
                          ]);
                        }), 128))
                      ])
                    ])
                  ])
                ])
              ])) : createCommentVNode("", true),
              relatedServices.value.length ? (openBlock(), createBlock("section", {
                key: 1,
                class: "ptb_50"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "related-blogs mt-20 mt-xs-10" }, [
                        createVNode("h3", { class: "mb-5" }, toDisplayString(trans("Related Services")) + ":", 1),
                        createVNode("div", { class: "row" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(relatedServices.value, (item) => {
                            return openBlock(), createBlock("div", {
                              key: item.id,
                              class: "col-md-4 mb-30"
                            }, [
                              createVNode(ServiceCard, { service: item }, null, 8, ["service"])
                            ]);
                          }), 128))
                        ])
                      ])
                    ])
                  ])
                ])
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$c = _sfc_main$c.setup;
_sfc_main$c.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Services/resources/assets/js/Pages/ServiceShow.vue");
  return _sfc_setup$c ? _sfc_setup$c(props, ctx) : void 0;
};
const ServiceShow = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-4b8db751"]]);
const __vite_glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ServiceShow
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$b = {
  __name: "ShopIndex",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key, params = {}) => {
      let translation = page.props.translations[key] || key;
      if (params && Object.keys(params).length > 0) {
        Object.keys(params).forEach((param) => {
          translation = translation.replace(`:${param}`, params[param]);
        });
      }
      return translation;
    };
    const seo = computed(() => page.props.seo);
    const products = computed(() => page.props.products);
    const categories = computed(() => page.props.categories);
    const settings = computed(() => page.props.settings || {});
    const asset_path = computed(() => page.props.asset_path || "");
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const filters = computed(() => ({
      category: new URLSearchParams(window.location.search).get("category") || null,
      sort: new URLSearchParams(window.location.search).get("sort") || "default"
    }));
    const sortValue = ref(filters.value.sort);
    const sortSelect = ref(null);
    watch(() => page.url, () => {
      const params = new URLSearchParams(window.location.search);
      const newSort = params.get("sort") || "default";
      if (sortValue.value !== newSort) {
        sortValue.value = newSort;
      }
    }, { immediate: true });
    const handleSortChange = (selectedValue) => {
      const value = selectedValue || sortValue.value;
      const url = new URL(window.location.href);
      const currentSort = url.searchParams.get("sort") || "default";
      if (value === currentSort) {
        return;
      }
      const params = new URLSearchParams(url.search);
      if (value === "default") {
        params.delete("sort");
      } else {
        params.set("sort", value);
      }
      const query = {};
      params.forEach((val, key) => {
        query[key] = val;
      });
      const routePath = url.pathname;
      try {
        router.get(routePath, query, {
          preserveState: false,
          preserveScroll: true,
          only: ["products"]
        });
      } catch (error) {
      }
    };
    onMounted(() => {
      nextTick(() => {
        initializeSortSelect();
      });
    });
    watch(() => products.value, () => {
      nextTick(() => {
        initializeSortSelect();
      });
    });
    const initializeSortSelect = () => {
      if (typeof window !== "undefined" && window.jQuery) {
        const $ = window.jQuery;
        const $select = $("#shop-sort-select");
        if ($select.length) {
          $select.next(".nice-select").remove();
          if (typeof $select.niceSelect === "function") {
            $select.niceSelect();
          }
          $select.off("change.sortHandler").on("change.sortHandler", function() {
            const value = $(this).val();
            sortValue.value = value;
            handleSortChange(value);
          });
          const $niceSelect = $select.next(".nice-select");
          if ($niceSelect.length) {
            $niceSelect.find(".option, .list .option").off("click.sortHandler").on("click.sortHandler", function() {
              setTimeout(() => {
                const value = $select.val();
                if (value) {
                  sortValue.value = value;
                  handleSortChange(value);
                }
              }, 50);
            });
          }
        }
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("Shop"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("Shop")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-80fe52a7${_scopeId}><div class="banner-home__middel-shape inner-top-shape" data-v-80fe52a7${_scopeId}></div><div class="container" data-v-80fe52a7${_scopeId}><div class="banner-all-shape-wrapper" data-v-80fe52a7${_scopeId}><div class="banner-home__banner-shape-1 first-shape" data-v-80fe52a7${_scopeId}><img class="upDown-top"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-1.svg")} alt="img not found" data-v-80fe52a7${_scopeId}></div><div class="banner-home__banner-shape-2 second-shape" data-v-80fe52a7${_scopeId}><img class="upDown-bottom"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-2.svg")} alt="img not found" data-v-80fe52a7${_scopeId}></div><div class="right-shape" data-v-80fe52a7${_scopeId}><img class="zooming"${ssrRenderAttr("src", asset_path.value + "site/imgs/inner-img/inner-right-shape.svg")} alt="img not found" data-v-80fe52a7${_scopeId}></div></div><div class="row align-items-center justify-content-between" data-v-80fe52a7${_scopeId}><div class="col-12" data-v-80fe52a7${_scopeId}><div class="breadcrumb__content text-center" data-v-80fe52a7${_scopeId}><div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" data-v-80fe52a7${_scopeId}><h1 class="breadcrumb__title wow fadeIn animated" data-wow-delay=".1s" data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("Shop"))}</h1></div><div class="breadcrumb__menu wow fadeIn animated" data-wow-delay=".5s" data-v-80fe52a7${_scopeId}><nav data-v-80fe52a7${_scopeId}><ul data-v-80fe52a7${_scopeId}><li data-v-80fe52a7${_scopeId}><span data-v-80fe52a7${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</span></li><li class="active" data-v-80fe52a7${_scopeId}><span data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("Shop"))}</span></li></ul></nav></div></div></div></div></div></div><section class="category-filter-bar pt-25 pb-25" style="${ssrRenderStyle({ "background": "#f8f9fa" })}" data-v-80fe52a7${_scopeId}><div class="container" data-v-80fe52a7${_scopeId}><div class="row" data-v-80fe52a7${_scopeId}><div class="col-12" data-v-80fe52a7${_scopeId}><div class="category-filter-wrapper d-flex flex-wrap align-items-center justify-content-center gap-10" data-v-80fe52a7${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("shop.index"),
              class: ["category-filter-btn", { active: !filters.value.category }]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("All Categories"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("All Categories")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<!--[-->`);
            ssrRenderList(categories.value, (category) => {
              _push2(ssrRenderComponent(unref(Link), {
                key: category.id,
                href: _ctx.route("shop.index", { category: category.slug }),
                class: ["category-filter-btn", { active: filters.value.category === category.slug }]
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(category.name)} <span class="badge-primary" data-v-80fe52a7${_scopeId2}>(${ssrInterpolate(category.products_count)})</span>`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(category.name) + " ", 1),
                      createVNode("span", { class: "badge-primary" }, "(" + toDisplayString(category.products_count) + ")", 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]--></div></div></div></div></section><section class="prodact-area product-bg" data-v-80fe52a7${_scopeId}><div class="rr-fea-product__area sub-inner-area p-relative fix grey-bg-2 pb-120 pt-60 rr-pro-tab1 rr-el-section" data-v-80fe52a7${_scopeId}><div class="container custom-container-3" data-v-80fe52a7${_scopeId}><div class="row" data-v-80fe52a7${_scopeId}><div class="col-xl-12" data-v-80fe52a7${_scopeId}><div class="rr-fea-product__tab mb-35" data-v-80fe52a7${_scopeId}><nav data-v-80fe52a7${_scopeId}><div class="nav nav-tab nav-inner align-items-center justify-content-between" id="nav-tab" role="tablist" data-v-80fe52a7${_scopeId}><div class="text" data-v-80fe52a7${_scopeId}><h6 data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("There are :count products.", { count: products.value.total }))}</h6></div><div class="right-text mt-md-30 mt-xs-30" data-v-80fe52a7${_scopeId}><div class="nice-select-select sorting-type" data-v-80fe52a7${_scopeId}><span data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("Sort by"))}: </span><select class="lan-5" id="shop-sort-select"${ssrRenderAttr("aria-label", trans("Sort products by"))} data-v-80fe52a7${_scopeId}><option value="default" data-v-80fe52a7${ssrIncludeBooleanAttr(Array.isArray(sortValue.value) ? ssrLooseContain(sortValue.value, "default") : ssrLooseEqual(sortValue.value, "default")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(trans("Default"))}</option><option value="popular" data-v-80fe52a7${ssrIncludeBooleanAttr(Array.isArray(sortValue.value) ? ssrLooseContain(sortValue.value, "popular") : ssrLooseEqual(sortValue.value, "popular")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(trans("Most popular"))}</option><option value="date" data-v-80fe52a7${ssrIncludeBooleanAttr(Array.isArray(sortValue.value) ? ssrLooseContain(sortValue.value, "date") : ssrLooseEqual(sortValue.value, "date")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(trans("Date"))}</option><option value="trending" data-v-80fe52a7${ssrIncludeBooleanAttr(Array.isArray(sortValue.value) ? ssrLooseContain(sortValue.value, "trending") : ssrLooseEqual(sortValue.value, "trending")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(trans("Trending"))}</option><option value="featured" data-v-80fe52a7${ssrIncludeBooleanAttr(Array.isArray(sortValue.value) ? ssrLooseContain(sortValue.value, "featured") : ssrLooseEqual(sortValue.value, "featured")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(trans("Featured"))}</option></select></div></div></div></nav></div></div></div><div class="row" data-v-80fe52a7${_scopeId}><div class="tab-content" id="nav-tabContent" data-v-80fe52a7${_scopeId}><div class="tab-pane fade active show" id="nav-2" role="tabpanel" aria-labelledby="nav-2-tab" tabindex="0" data-v-80fe52a7${_scopeId}><div class="rr-fea-product__wrapper" data-v-80fe52a7${_scopeId}><div class="row" data-v-80fe52a7${_scopeId}>`);
            if (products.value.data && products.value.data.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(products.value.data, (product) => {
                _push2(`<div class="col-xl-3 col-lg-4 col-md-6 col-sm-6" data-v-80fe52a7${_scopeId}><div class="rr-fea-product__item rr-pro-img mb-30" data-v-80fe52a7${_scopeId}><div class="rr-fea-product__thumb fix p-relative" data-v-80fe52a7${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("shop.show", product.slug)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img${ssrRenderAttr("src", product.image_link)}${ssrRenderAttr("alt", product.title)} data-v-80fe52a7${_scopeId2}>`);
                    } else {
                      return [
                        createVNode("img", {
                          src: product.image_link,
                          alt: product.title
                        }, null, 8, ["src", "alt"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`<div class="rr-fea-product__icon-box icon-box-3 rr-product-action" data-v-80fe52a7${_scopeId}><div class="product-action-btn" data-v-80fe52a7${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("shop.show", product.slug),
                  class: "icon-btn",
                  "aria-label": trans("Quick View") + ": " + product.title,
                  title: trans("Quick View") + ": " + product.title
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-v-80fe52a7${_scopeId2}><path d="M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z" stroke="#333333" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-v-80fe52a7${_scopeId2}></path><path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" stroke="#333333" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-v-80fe52a7${_scopeId2}></path></svg>`);
                    } else {
                      return [
                        (openBlock(), createBlock("svg", {
                          width: "24",
                          height: "18",
                          viewBox: "0 0 24 18",
                          fill: "none",
                          xmlns: "http://www.w3.org/2000/svg",
                          "aria-hidden": "true"
                        }, [
                          createVNode("path", {
                            d: "M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z",
                            stroke: "#333333",
                            "stroke-width": "1.5",
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round"
                          }),
                          createVNode("path", {
                            d: "M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z",
                            stroke: "#333333",
                            "stroke-width": "1.5",
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round"
                          })
                        ]))
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
                if (product.featured) {
                  _push2(`<div class="product-action-btn-5" data-v-80fe52a7${_scopeId}><h5 data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("Featured"))}</h5></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="rr-fea-product__content" data-v-80fe52a7${_scopeId}><div class="rr-fea-product__star" data-v-80fe52a7${_scopeId}><!--[-->`);
                ssrRenderList(5, (i) => {
                  _push2(`<i class="fa-solid fa-star" data-v-80fe52a7${_scopeId}></i>`);
                });
                _push2(`<!--]--></div><h4 class="rr-fea-product__title-sm" data-v-80fe52a7${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("shop.show", product.slug)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(product.title)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(product.title), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</h4><p data-v-80fe52a7${_scopeId}>${ssrInterpolate(product.description.substring(0, 90))}</p><div class="rr-product-content-price" data-v-80fe52a7${_scopeId}><span class="product-item-3-price" data-v-80fe52a7${_scopeId}><span class="price" data-v-80fe52a7${_scopeId}><span class="woocs_price_code d-flex gap-6" data-v-80fe52a7${_scopeId}><span class="woocommerce-price-amount amount body-color fw-bold" data-v-80fe52a7${_scopeId}> $ ${ssrInterpolate(product.price)}</span></span></span></span></div><div class="rr-fea-product__link-box" data-v-80fe52a7${_scopeId}><a${ssrRenderAttr("href", "https://wa.me/" + settings.value.sales_whatsapp)} target="_blank" rel="noopener" class="cart-button icon-btn button rr-btn-cart"${ssrRenderAttr("aria-label", trans("Contact Sales about") + ": " + product.title)}${ssrRenderAttr("title", trans("Contact Sales about") + ": " + product.title)} data-v-80fe52a7${_scopeId}><span data-v-80fe52a7${_scopeId}></span>${ssrInterpolate(trans("Contact Sales"))}</a></div></div></div></div>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="col-12" data-v-80fe52a7${_scopeId}><div class="text-center py-5" data-v-80fe52a7${_scopeId}><h4 data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("No products found"))}</h4><p data-v-80fe52a7${_scopeId}>${ssrInterpolate(trans("Try adjusting your filters or search criteria."))}</p></div></div>`);
            }
            _push2(`</div></div></div></div></div>`);
            if (products.value.links && products.value.links.length > 3) {
              _push2(`<div class="row mt-50" data-v-80fe52a7${_scopeId}><div class="col-12" data-v-80fe52a7${_scopeId}><div class="pagination-wrapper text-center" data-v-80fe52a7${_scopeId}><div class="pagination" data-v-80fe52a7${_scopeId}><!--[-->`);
              ssrRenderList(products.value.links, (link, index) => {
                _push2(`<!--[-->`);
                if (link.url) {
                  _push2(ssrRenderComponent(unref(Link), {
                    href: link.url,
                    class: ["page-link", { active: link.active }]
                  }, null, _parent2, _scopeId));
                } else {
                  _push2(`<span class="${ssrRenderClass(["page-link", { disabled: true }])}" data-v-80fe52a7${_scopeId}>${link.label ?? ""}</span>`);
                }
                _push2(`<!--]-->`);
              });
              _push2(`<!--]--></div></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></section>`);
          } else {
            return [
              createVNode("div", {
                class: "breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "banner-home__middel-shape inner-top-shape" }),
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "banner-all-shape-wrapper" }, [
                    createVNode("div", { class: "banner-home__banner-shape-1 first-shape" }, [
                      createVNode("img", {
                        class: "upDown-top",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-1.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "banner-home__banner-shape-2 second-shape" }, [
                      createVNode("img", {
                        class: "upDown-bottom",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-2.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "right-shape" }, [
                      createVNode("img", {
                        class: "zooming",
                        src: asset_path.value + "site/imgs/inner-img/inner-right-shape.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ])
                  ]),
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb__content text-center" }, [
                        createVNode("div", { class: "breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" }, [
                          createVNode("h1", {
                            class: "breadcrumb__title wow fadeIn animated",
                            "data-wow-delay": ".1s"
                          }, toDisplayString(trans("Shop")), 1)
                        ]),
                        createVNode("div", {
                          class: "breadcrumb__menu wow fadeIn animated",
                          "data-wow-delay": ".5s"
                        }, [
                          createVNode("nav", null, [
                            createVNode("ul", null, [
                              createVNode("li", null, [
                                createVNode("span", null, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("home")
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(trans("Home")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["href"])
                                ])
                              ]),
                              createVNode("li", { class: "active" }, [
                                createVNode("span", null, toDisplayString(trans("Shop")), 1)
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", {
                class: "category-filter-bar pt-25 pb-25",
                style: { "background": "#f8f9fa" }
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "category-filter-wrapper d-flex flex-wrap align-items-center justify-content-center gap-10" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("shop.index"),
                          class: ["category-filter-btn", { active: !filters.value.category }]
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(trans("All Categories")), 1)
                          ]),
                          _: 1
                        }, 8, ["href", "class"]),
                        (openBlock(true), createBlock(Fragment, null, renderList(categories.value, (category) => {
                          return openBlock(), createBlock(unref(Link), {
                            key: category.id,
                            href: _ctx.route("shop.index", { category: category.slug }),
                            class: ["category-filter-btn", { active: filters.value.category === category.slug }]
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(category.name) + " ", 1),
                              createVNode("span", { class: "badge-primary" }, "(" + toDisplayString(category.products_count) + ")", 1)
                            ]),
                            _: 2
                          }, 1032, ["href", "class"]);
                        }), 128))
                      ])
                    ])
                  ])
                ])
              ]),
              createVNode("section", { class: "prodact-area product-bg" }, [
                createVNode("div", { class: "rr-fea-product__area sub-inner-area p-relative fix grey-bg-2 pb-120 pt-60 rr-pro-tab1 rr-el-section" }, [
                  createVNode("div", { class: "container custom-container-3" }, [
                    createVNode("div", { class: "row" }, [
                      createVNode("div", { class: "col-xl-12" }, [
                        createVNode("div", { class: "rr-fea-product__tab mb-35" }, [
                          createVNode("nav", null, [
                            createVNode("div", {
                              class: "nav nav-tab nav-inner align-items-center justify-content-between",
                              id: "nav-tab",
                              role: "tablist"
                            }, [
                              createVNode("div", { class: "text" }, [
                                createVNode("h6", null, toDisplayString(trans("There are :count products.", { count: products.value.total })), 1)
                              ]),
                              createVNode("div", { class: "right-text mt-md-30 mt-xs-30" }, [
                                createVNode("div", { class: "nice-select-select sorting-type" }, [
                                  createVNode("span", null, toDisplayString(trans("Sort by")) + ": ", 1),
                                  withDirectives(createVNode("select", {
                                    ref_key: "sortSelect",
                                    ref: sortSelect,
                                    "onUpdate:modelValue": ($event) => sortValue.value = $event,
                                    onChange: ($event) => handleSortChange(sortValue.value),
                                    class: "lan-5",
                                    id: "shop-sort-select",
                                    "aria-label": trans("Sort products by")
                                  }, [
                                    createVNode("option", { value: "default" }, toDisplayString(trans("Default")), 1),
                                    createVNode("option", { value: "popular" }, toDisplayString(trans("Most popular")), 1),
                                    createVNode("option", { value: "date" }, toDisplayString(trans("Date")), 1),
                                    createVNode("option", { value: "trending" }, toDisplayString(trans("Trending")), 1),
                                    createVNode("option", { value: "featured" }, toDisplayString(trans("Featured")), 1)
                                  ], 40, ["onUpdate:modelValue", "onChange", "aria-label"]), [
                                    [vModelSelect, sortValue.value]
                                  ])
                                ])
                              ])
                            ])
                          ])
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "row" }, [
                      createVNode("div", {
                        class: "tab-content",
                        id: "nav-tabContent"
                      }, [
                        createVNode("div", {
                          class: "tab-pane fade active show",
                          id: "nav-2",
                          role: "tabpanel",
                          "aria-labelledby": "nav-2-tab",
                          tabindex: "0"
                        }, [
                          createVNode("div", { class: "rr-fea-product__wrapper" }, [
                            createVNode("div", { class: "row" }, [
                              products.value.data && products.value.data.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(products.value.data, (product) => {
                                return openBlock(), createBlock("div", {
                                  key: product.id,
                                  class: "col-xl-3 col-lg-4 col-md-6 col-sm-6"
                                }, [
                                  createVNode("div", { class: "rr-fea-product__item rr-pro-img mb-30" }, [
                                    createVNode("div", { class: "rr-fea-product__thumb fix p-relative" }, [
                                      createVNode(unref(Link), {
                                        href: _ctx.route("shop.show", product.slug)
                                      }, {
                                        default: withCtx(() => [
                                          createVNode("img", {
                                            src: product.image_link,
                                            alt: product.title
                                          }, null, 8, ["src", "alt"])
                                        ]),
                                        _: 2
                                      }, 1032, ["href"]),
                                      createVNode("div", { class: "rr-fea-product__icon-box icon-box-3 rr-product-action" }, [
                                        createVNode("div", { class: "product-action-btn" }, [
                                          createVNode(unref(Link), {
                                            href: _ctx.route("shop.show", product.slug),
                                            class: "icon-btn",
                                            "aria-label": trans("Quick View") + ": " + product.title,
                                            title: trans("Quick View") + ": " + product.title
                                          }, {
                                            default: withCtx(() => [
                                              (openBlock(), createBlock("svg", {
                                                width: "24",
                                                height: "18",
                                                viewBox: "0 0 24 18",
                                                fill: "none",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                "aria-hidden": "true"
                                              }, [
                                                createVNode("path", {
                                                  d: "M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z",
                                                  stroke: "#333333",
                                                  "stroke-width": "1.5",
                                                  "stroke-linecap": "round",
                                                  "stroke-linejoin": "round"
                                                }),
                                                createVNode("path", {
                                                  d: "M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z",
                                                  stroke: "#333333",
                                                  "stroke-width": "1.5",
                                                  "stroke-linecap": "round",
                                                  "stroke-linejoin": "round"
                                                })
                                              ]))
                                            ]),
                                            _: 1
                                          }, 8, ["href", "aria-label", "title"])
                                        ])
                                      ]),
                                      product.featured ? (openBlock(), createBlock("div", {
                                        key: 0,
                                        class: "product-action-btn-5"
                                      }, [
                                        createVNode("h5", null, toDisplayString(trans("Featured")), 1)
                                      ])) : createCommentVNode("", true)
                                    ]),
                                    createVNode("div", { class: "rr-fea-product__content" }, [
                                      createVNode("div", { class: "rr-fea-product__star" }, [
                                        (openBlock(), createBlock(Fragment, null, renderList(5, (i) => {
                                          return createVNode("i", {
                                            key: i,
                                            class: "fa-solid fa-star"
                                          });
                                        }), 64))
                                      ]),
                                      createVNode("h4", { class: "rr-fea-product__title-sm" }, [
                                        createVNode(unref(Link), {
                                          href: _ctx.route("shop.show", product.slug)
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(product.title), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["href"])
                                      ]),
                                      createVNode("p", null, toDisplayString(product.description.substring(0, 90)), 1),
                                      createVNode("div", { class: "rr-product-content-price" }, [
                                        createVNode("span", { class: "product-item-3-price" }, [
                                          createVNode("span", { class: "price" }, [
                                            createVNode("span", { class: "woocs_price_code d-flex gap-6" }, [
                                              createVNode("span", { class: "woocommerce-price-amount amount body-color fw-bold" }, " $ " + toDisplayString(product.price), 1)
                                            ])
                                          ])
                                        ])
                                      ]),
                                      createVNode("div", { class: "rr-fea-product__link-box" }, [
                                        createVNode("a", {
                                          href: "https://wa.me/" + settings.value.sales_whatsapp,
                                          target: "_blank",
                                          rel: "noopener",
                                          class: "cart-button icon-btn button rr-btn-cart",
                                          "aria-label": trans("Contact Sales about") + ": " + product.title,
                                          title: trans("Contact Sales about") + ": " + product.title
                                        }, [
                                          createVNode("span"),
                                          createTextVNode(toDisplayString(trans("Contact Sales")), 1)
                                        ], 8, ["href", "aria-label", "title"])
                                      ])
                                    ])
                                  ])
                                ]);
                              }), 128)) : (openBlock(), createBlock("div", {
                                key: 1,
                                class: "col-12"
                              }, [
                                createVNode("div", { class: "text-center py-5" }, [
                                  createVNode("h4", null, toDisplayString(trans("No products found")), 1),
                                  createVNode("p", null, toDisplayString(trans("Try adjusting your filters or search criteria.")), 1)
                                ])
                              ]))
                            ])
                          ])
                        ])
                      ])
                    ]),
                    products.value.links && products.value.links.length > 3 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "row mt-50"
                    }, [
                      createVNode("div", { class: "col-12" }, [
                        createVNode("div", { class: "pagination-wrapper text-center" }, [
                          createVNode("div", { class: "pagination" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(products.value.links, (link, index) => {
                              return openBlock(), createBlock(Fragment, { key: index }, [
                                link.url ? (openBlock(), createBlock(unref(Link), {
                                  key: 0,
                                  href: link.url,
                                  class: ["page-link", { active: link.active }],
                                  innerHTML: link.label
                                }, null, 8, ["href", "class", "innerHTML"])) : (openBlock(), createBlock("span", {
                                  key: 1,
                                  class: ["page-link", { disabled: true }],
                                  innerHTML: link.label
                                }, null, 8, ["innerHTML"]))
                              ], 64);
                            }), 128))
                          ])
                        ])
                      ])
                    ])) : createCommentVNode("", true)
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Shop/resources/assets/js/Pages/ShopIndex.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const ShopIndex = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-80fe52a7"]]);
const __vite_glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ShopIndex
}, Symbol.toStringTag, { value: "Module" }));
const __default__$2 = {
  components: {
    AppLayout: _sfc_main$p
  }
};
const _sfc_main$a = /* @__PURE__ */ Object.assign(__default__$2, {
  __name: "ShopShow",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const product = computed(() => page.props.product);
    const relatedProducts = computed(() => page.props.relatedProducts);
    computed(() => page.props.locale || "en");
    const asset_path = computed(() => page.props.asset_path || "");
    const getShareUrl = (platform) => {
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent(product.value.title);
      encodeURIComponent(product.value.description || product.value.title);
      switch (platform) {
        case "twitter":
          return `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        case "facebook":
          return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        case "linkedin":
          return `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`;
        case "pinterest":
          return `https://pinterest.com/pin/create/button/?url=${url}&description=${title}`;
        default:
          return "#";
      }
    };
    const getKeywords = (keywords) => {
      if (!keywords) return [];
      if (typeof keywords === "string") {
        return keywords.split(",").slice(0, 3);
      }
      return [];
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title${_scopeId}>${ssrInterpolate(product.value.title)} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(product.value.title) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" style="${ssrRenderStyle(breadcrumbStyle.value)}"${_scopeId}><div class="banner-home__middel-shape inner-top-shape"${_scopeId}></div><div class="container"${_scopeId}><div class="banner-all-shape-wrapper"${_scopeId}><div class="banner-home__banner-shape-1 first-shape"${_scopeId}><img class="upDown-top"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-1.svg")} alt="img not found"${_scopeId}></div><div class="banner-home__banner-shape-2 second-shape"${_scopeId}><img class="upDown-bottom"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-2.svg")} alt="img not found"${_scopeId}></div><div class="right-shape"${_scopeId}><img class="zooming"${ssrRenderAttr("src", asset_path.value + "site/imgs/inner-img/inner-right-shape.svg")} alt="img not found"${_scopeId}></div></div><div class="row align-items-center justify-content-between"${_scopeId}><div class="col-12"${_scopeId}><div class="breadcrumb__content text-center"${_scopeId}><div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5"${_scopeId}><h1 class="breadcrumb__title wow fadeIn animated" data-wow-delay=".1s"${_scopeId}>${ssrInterpolate(product.value.title)}</h1></div><div class="breadcrumb__menu wow fadeIn animated" data-wow-delay=".5s"${_scopeId}><nav${_scopeId}><ul${_scopeId}><li${_scopeId}><span${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</span></li><li${_scopeId}><span${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("shop.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Shop"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Shop")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</span></li><li class="active"${_scopeId}><span${_scopeId}>${ssrInterpolate(product.value.title)}</span></li></ul></nav></div></div></div></div></div></div><section class="product-filter-area filter-area-3"${_scopeId}><div class="container"${_scopeId}><div class="row flex align-items-center"${_scopeId}><div class="col-xl-6 col-lg-6"${_scopeId}><div class="rr-product-details-thumb-wrapper"${_scopeId}><figure class="rr-product-media"${_scopeId}><img${ssrRenderAttr("src", product.value.image_link)} class="img-fluid"${ssrRenderAttr("alt", product.value.title)}${_scopeId}></figure><a${ssrRenderAttr("href", product.value.image_link)} class="popup-image wow fadeIn animated" data-wow-delay=".5s"${_scopeId}><div class="rr-product-search"${_scopeId}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"${_scopeId}><path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="#FF3D00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${_scopeId}></path><path d="M19.0004 18.9999L14.6504 14.6499" stroke="#FF3D00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${_scopeId}></path></svg></div></a></div></div><div class="col-xl-6 col-lg-6"${_scopeId}><div class="rr-shop-details__right-warp"${_scopeId}><h3 class="rr-shop-details__price d-flex align-items-center"${_scopeId}>${ssrInterpolate(product.value.title)}</h3><div class="price"${_scopeId}><div class="woocs_price_code"${_scopeId}><span class="woocommerce-new-price fw-bold"${_scopeId}> $ ${ssrInterpolate(product.value.price)}</span></div></div><div class="woocommerce-product-details__short-description"${_scopeId}><p${_scopeId}>${ssrInterpolate(product.value.description)}</p></div><div class="rr-shop-details__product-info"${_scopeId}><ul${_scopeId}><li${_scopeId}>${ssrInterpolate(trans("Category"))} : <span${_scopeId}>${ssrInterpolate(product.value.category ? product.value.category.name : trans("Uncategorized"))}</span></li></ul><div class="blog__details-bottom d-flex flex-column flex-md-row justify-content-md-between"${_scopeId}><div class="blog__details-bottom-tags_wapper d-flex align-items-center mb-sm-30 mb-xs-30"${_scopeId}><span${_scopeId}>${ssrInterpolate(trans("Keywords"))}:</span><div class="blog__details-bottom-tags"${_scopeId}>`);
            if (product.value.keywords) {
              _push2(`<!--[-->`);
              ssrRenderList(getKeywords(product.value.keywords), (keyword, index) => {
                _push2(`<span${_scopeId}>${ssrInterpolate(keyword.trim())}</span>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="share-social-media_wrapper"${_scopeId}><span${_scopeId}>${ssrInterpolate(trans("Share"))}:</span><div class="share-social-media"${_scopeId}><a${ssrRenderAttr("href", getShareUrl("twitter"))} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Share on Twitter"))}${ssrRenderAttr("title", trans("Share on Twitter"))}${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" width="17" height="13" viewBox="0 0 17 13" fill="none" aria-hidden="true"${_scopeId}><path d="M16.8235 0.00728525C16.0912 0.496661 15.2804 0.870955 14.4224 1.11575C13.9618 0.614052 13.3497 0.25846 12.6689 0.0970684C11.9881 -0.064323 11.2714 -0.023726 10.6157 0.213369C9.96004 0.450463 9.39704 0.872616 9.00287 1.42273C8.60869 1.97285 8.40236 2.62438 8.41177 3.28922V4.01371C7.0679 4.04672 5.73627 3.76435 4.53548 3.19174C3.33469 2.61913 2.30201 1.77405 1.52941 0.731774C1.52941 0.731774 -1.52941 7.25217 5.35294 10.1501C3.77805 11.1629 1.90194 11.6708 0 11.5991C6.88235 15.2216 15.2941 11.5991 15.2941 3.26749C15.2934 3.06568 15.2729 2.86438 15.2329 2.66616C16.0134 1.93696 16.5642 1.01629 16.8235 0.00728525Z" fill="white"${_scopeId}></path></svg></a><a${ssrRenderAttr("href", getShareUrl("facebook"))} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Share on Facebook"))}${ssrRenderAttr("title", trans("Share on Facebook"))}${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" width="10" height="17" viewBox="0 0 10 17" fill="none" aria-hidden="true"${_scopeId}><path d="M9.35 0H6.8C5.67283 0 4.59183 0.447767 3.7948 1.2448C2.99777 2.04183 2.55 3.12283 2.55 4.25V6.8H0V10.2H2.55V17H5.95V10.2H8.5L9.35 6.8H5.95V4.25C5.95 4.02457 6.03955 3.80837 6.19896 3.64896C6.35837 3.48955 6.57457 3.4 6.8 3.4H9.35V0Z" fill="white"${_scopeId}></path></svg></a><a${ssrRenderAttr("href", getShareUrl("linkedin"))} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Share on LinkedIn"))}${ssrRenderAttr("title", trans("Share on LinkedIn"))}${_scopeId}><svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"${_scopeId}><path d="M11.0513 4.73682C12.3075 4.73682 13.5124 5.23587 14.4007 6.1242C15.289 7.01252 15.7881 8.21735 15.7881 9.47363V14.9999H12.6302V9.47363C12.6302 9.05487 12.4638 8.65326 12.1677 8.35715C11.8716 8.06104 11.47 7.89469 11.0513 7.89469C10.6325 7.89469 10.2309 8.06104 9.93479 8.35715C9.63868 8.65326 9.47233 9.05487 9.47233 9.47363V14.9999H6.31445V9.47363C6.31445 8.21735 6.81351 7.01252 7.70183 6.1242C8.59016 5.23587 9.79498 4.73682 11.0513 4.73682Z" fill="white"${_scopeId}></path><path d="M3.15787 5.52612H0V14.9997H3.15787V5.52612Z" fill="white"${_scopeId}></path><path d="M1.57894 3.15787C2.45096 3.15787 3.15787 2.45096 3.15787 1.57894C3.15787 0.706914 2.45096 0 1.57894 0C0.706914 0 0 0.706914 0 1.57894C0 2.45096 0.706914 3.15787 1.57894 3.15787Z" fill="white"${_scopeId}></path></svg></a><a${ssrRenderAttr("href", getShareUrl("pinterest"))} target="_blank" rel="noopener"${ssrRenderAttr("aria-label", trans("Share on Pinterest"))}${ssrRenderAttr("title", trans("Share on Pinterest"))}${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"${_scopeId}><path d="M9.00757 0C4.03279 0 0 4.02609 0 8.99262C0 12.8043 2.37242 16.0608 5.7231 17.3707C5.64105 16.6605 5.57519 15.5647 5.75232 14.7878C5.91537 14.0843 6.80489 10.317 6.80489 10.317C6.80489 10.317 6.53832 9.77695 6.53832 8.98488C6.53832 7.73402 7.2648 6.80168 8.16911 6.80168C8.93996 6.80168 9.31112 7.3793 9.31112 8.06766C9.31112 8.83723 8.82199 9.99211 8.56211 11.0654C8.3473 11.9609 9.01426 12.6935 9.89639 12.6935C11.498 12.6935 12.7287 11.006 12.7287 8.57812C12.7287 6.4241 11.1796 4.92188 8.96285 4.92188C6.39816 4.92188 4.89273 6.83895 4.89273 8.82246C4.89273 9.59203 5.18959 10.4214 5.5597 10.8731C5.63471 10.961 5.64245 11.0426 5.61992 11.1312C5.55301 11.4124 5.39771 12.0266 5.36743 12.1528C5.33045 12.3156 5.23361 12.3521 5.06317 12.2713C3.9363 11.7457 3.23165 10.1099 3.23165 8.7852C3.23165 5.9502 5.29242 3.34547 9.1847 3.34547C12.3061 3.34547 14.737 5.56629 14.737 8.54156C14.737 11.5168 12.7801 14.1374 10.0665 14.1374C9.15442 14.1374 8.29412 13.6635 8.00571 13.101C8.00571 13.101 7.55356 14.8177 7.44228 15.2399C7.24261 16.0242 6.69326 17.0016 6.3228 17.601C7.16866 17.859 8.05889 18 8.99278 18C13.9676 18 18.0004 13.9739 18.0004 9.00738C18.0148 4.02609 13.9824 0 9.00757 0Z" fill="white"${_scopeId}></path></svg></a></div></div></div></div></div></div></div><div class="row"${_scopeId}><div class="paragraph"${_scopeId}><div${_scopeId}>${product.value.content ?? ""}</div></div></div></div></section>`);
            if (relatedProducts.value && relatedProducts.value.length > 0) {
              _push2(`<section class="best-deal__area pb-80"${_scopeId}><div class="container"${_scopeId}><div class="row"${_scopeId}><div class="col-12"${_scopeId}><div class="best-deal__title-wrapper mb-50"${_scopeId}><h3 class="best-deal__title-wrapper-title fw-sbold"${_scopeId}>${ssrInterpolate(trans("Related products"))}</h3></div></div></div><div class="row mb-minus-30"${_scopeId}><!--[-->`);
              ssrRenderList(relatedProducts.value, (relatedProduct) => {
                _push2(`<div class="col-xl-3 col-lg-4 col-md-6 col-sm-6"${_scopeId}><div class="rr-fea-product__item rr-pro-img mb-30"${_scopeId}><div class="rr-fea-product__thumb fix p-relative"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("shop.show", relatedProduct.slug)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img${ssrRenderAttr("src", relatedProduct.image_link)}${ssrRenderAttr("alt", relatedProduct.title)}${_scopeId2}>`);
                    } else {
                      return [
                        createVNode("img", {
                          src: relatedProduct.image_link,
                          alt: relatedProduct.title
                        }, null, 8, ["src", "alt"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`<div class="rr-fea-product__icon-box icon-box-3 rr-product-action"${_scopeId}><div class="product-action-btn"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("shop.show", relatedProduct.slug),
                  class: "icon-btn",
                  "aria-label": trans("Quick View") + ": " + relatedProduct.title,
                  title: trans("Quick View") + ": " + relatedProduct.title
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"${_scopeId2}><path d="M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z" stroke="#001D08" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${_scopeId2}></path><path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" stroke="#001D08" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${_scopeId2}></path></svg>`);
                    } else {
                      return [
                        (openBlock(), createBlock("svg", {
                          width: "24",
                          height: "18",
                          viewBox: "0 0 24 18",
                          fill: "none",
                          xmlns: "http://www.w3.org/2000/svg",
                          "aria-hidden": "true"
                        }, [
                          createVNode("path", {
                            d: "M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z",
                            stroke: "#001D08",
                            "stroke-width": "1.5",
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round"
                          }),
                          createVNode("path", {
                            d: "M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z",
                            stroke: "#001D08",
                            "stroke-width": "1.5",
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round"
                          })
                        ]))
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
                if (relatedProduct.featured) {
                  _push2(`<div class="product-action-btn-5"${_scopeId}><h5${_scopeId}>${ssrInterpolate(trans("Featured"))}</h5></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="rr-fea-product__content"${_scopeId}><h4 class="rr-fea-product__title-sm"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("shop.show", relatedProduct.slug)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(relatedProduct.title)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(relatedProduct.title), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</h4><p${_scopeId}>${ssrInterpolate(relatedProduct.description)}</p>`);
                if (relatedProduct.price && relatedProduct.price > 0) {
                  _push2(`<div class="rr-product-content-price"${_scopeId}><span class="product-item-3-price"${_scopeId}><span class="price"${_scopeId}><span class="woocs_price_code d-flex gap-6"${_scopeId}><span class="woocommerce-price-amount amount body-color fw-bold"${_scopeId}>${ssrInterpolate(relatedProduct.price)}</span></span></span></span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="rr-fea-product__link-box"${_scopeId}><a${ssrRenderAttr("href", "https://wa.me/" + settings.value.sales_whatsapp)} target="_blank" rel="noopener" class="cart-button icon-btn button rr-btn-cart"${ssrRenderAttr("aria-label", trans("Contact Sales about") + ": " + relatedProduct.title)}${ssrRenderAttr("title", trans("Contact Sales about") + ": " + relatedProduct.title)}${_scopeId}><span${_scopeId}></span>${ssrInterpolate(trans("Contact Sales"))}</a></div></div></div></div>`);
              });
              _push2(`<!--]--></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", {
                class: "breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "banner-home__middel-shape inner-top-shape" }),
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "banner-all-shape-wrapper" }, [
                    createVNode("div", { class: "banner-home__banner-shape-1 first-shape" }, [
                      createVNode("img", {
                        class: "upDown-top",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-1.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "banner-home__banner-shape-2 second-shape" }, [
                      createVNode("img", {
                        class: "upDown-bottom",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-2.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "right-shape" }, [
                      createVNode("img", {
                        class: "zooming",
                        src: asset_path.value + "site/imgs/inner-img/inner-right-shape.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ])
                  ]),
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb__content text-center" }, [
                        createVNode("div", { class: "breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" }, [
                          createVNode("h1", {
                            class: "breadcrumb__title wow fadeIn animated",
                            "data-wow-delay": ".1s"
                          }, toDisplayString(product.value.title), 1)
                        ]),
                        createVNode("div", {
                          class: "breadcrumb__menu wow fadeIn animated",
                          "data-wow-delay": ".5s"
                        }, [
                          createVNode("nav", null, [
                            createVNode("ul", null, [
                              createVNode("li", null, [
                                createVNode("span", null, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("home")
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(trans("Home")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["href"])
                                ])
                              ]),
                              createVNode("li", null, [
                                createVNode("span", null, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("shop.index")
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(trans("Shop")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["href"])
                                ])
                              ]),
                              createVNode("li", { class: "active" }, [
                                createVNode("span", null, toDisplayString(product.value.title), 1)
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "product-filter-area filter-area-3" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row flex align-items-center" }, [
                    createVNode("div", { class: "col-xl-6 col-lg-6" }, [
                      createVNode("div", { class: "rr-product-details-thumb-wrapper" }, [
                        createVNode("figure", { class: "rr-product-media" }, [
                          createVNode("img", {
                            src: product.value.image_link,
                            class: "img-fluid",
                            alt: product.value.title
                          }, null, 8, ["src", "alt"])
                        ]),
                        createVNode("a", {
                          href: product.value.image_link,
                          class: "popup-image wow fadeIn animated",
                          "data-wow-delay": ".5s"
                        }, [
                          createVNode("div", { class: "rr-product-search" }, [
                            (openBlock(), createBlock("svg", {
                              width: "20",
                              height: "20",
                              viewBox: "0 0 20 20",
                              fill: "none",
                              xmlns: "http://www.w3.org/2000/svg"
                            }, [
                              createVNode("path", {
                                d: "M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z",
                                stroke: "#FF3D00",
                                "stroke-width": "1.5",
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round"
                              }),
                              createVNode("path", {
                                d: "M19.0004 18.9999L14.6504 14.6499",
                                stroke: "#FF3D00",
                                "stroke-width": "1.5",
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round"
                              })
                            ]))
                          ])
                        ], 8, ["href"])
                      ])
                    ]),
                    createVNode("div", { class: "col-xl-6 col-lg-6" }, [
                      createVNode("div", { class: "rr-shop-details__right-warp" }, [
                        createVNode("h3", { class: "rr-shop-details__price d-flex align-items-center" }, toDisplayString(product.value.title), 1),
                        createVNode("div", { class: "price" }, [
                          createVNode("div", { class: "woocs_price_code" }, [
                            createVNode("span", { class: "woocommerce-new-price fw-bold" }, " $ " + toDisplayString(product.value.price), 1)
                          ])
                        ]),
                        createVNode("div", { class: "woocommerce-product-details__short-description" }, [
                          createVNode("p", null, toDisplayString(product.value.description), 1)
                        ]),
                        createVNode("div", { class: "rr-shop-details__product-info" }, [
                          createVNode("ul", null, [
                            createVNode("li", null, [
                              createTextVNode(toDisplayString(trans("Category")) + " : ", 1),
                              createVNode("span", null, toDisplayString(product.value.category ? product.value.category.name : trans("Uncategorized")), 1)
                            ])
                          ]),
                          createVNode("div", { class: "blog__details-bottom d-flex flex-column flex-md-row justify-content-md-between" }, [
                            createVNode("div", { class: "blog__details-bottom-tags_wapper d-flex align-items-center mb-sm-30 mb-xs-30" }, [
                              createVNode("span", null, toDisplayString(trans("Keywords")) + ":", 1),
                              createVNode("div", { class: "blog__details-bottom-tags" }, [
                                product.value.keywords ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(getKeywords(product.value.keywords), (keyword, index) => {
                                  return openBlock(), createBlock("span", { key: index }, toDisplayString(keyword.trim()), 1);
                                }), 128)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "share-social-media_wrapper" }, [
                              createVNode("span", null, toDisplayString(trans("Share")) + ":", 1),
                              createVNode("div", { class: "share-social-media" }, [
                                createVNode("a", {
                                  href: getShareUrl("twitter"),
                                  target: "_blank",
                                  rel: "noopener",
                                  "aria-label": trans("Share on Twitter"),
                                  title: trans("Share on Twitter")
                                }, [
                                  (openBlock(), createBlock("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "17",
                                    height: "13",
                                    viewBox: "0 0 17 13",
                                    fill: "none",
                                    "aria-hidden": "true"
                                  }, [
                                    createVNode("path", {
                                      d: "M16.8235 0.00728525C16.0912 0.496661 15.2804 0.870955 14.4224 1.11575C13.9618 0.614052 13.3497 0.25846 12.6689 0.0970684C11.9881 -0.064323 11.2714 -0.023726 10.6157 0.213369C9.96004 0.450463 9.39704 0.872616 9.00287 1.42273C8.60869 1.97285 8.40236 2.62438 8.41177 3.28922V4.01371C7.0679 4.04672 5.73627 3.76435 4.53548 3.19174C3.33469 2.61913 2.30201 1.77405 1.52941 0.731774C1.52941 0.731774 -1.52941 7.25217 5.35294 10.1501C3.77805 11.1629 1.90194 11.6708 0 11.5991C6.88235 15.2216 15.2941 11.5991 15.2941 3.26749C15.2934 3.06568 15.2729 2.86438 15.2329 2.66616C16.0134 1.93696 16.5642 1.01629 16.8235 0.00728525Z",
                                      fill: "white"
                                    })
                                  ]))
                                ], 8, ["href", "aria-label", "title"]),
                                createVNode("a", {
                                  href: getShareUrl("facebook"),
                                  target: "_blank",
                                  rel: "noopener",
                                  "aria-label": trans("Share on Facebook"),
                                  title: trans("Share on Facebook")
                                }, [
                                  (openBlock(), createBlock("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "10",
                                    height: "17",
                                    viewBox: "0 0 10 17",
                                    fill: "none",
                                    "aria-hidden": "true"
                                  }, [
                                    createVNode("path", {
                                      d: "M9.35 0H6.8C5.67283 0 4.59183 0.447767 3.7948 1.2448C2.99777 2.04183 2.55 3.12283 2.55 4.25V6.8H0V10.2H2.55V17H5.95V10.2H8.5L9.35 6.8H5.95V4.25C5.95 4.02457 6.03955 3.80837 6.19896 3.64896C6.35837 3.48955 6.57457 3.4 6.8 3.4H9.35V0Z",
                                      fill: "white"
                                    })
                                  ]))
                                ], 8, ["href", "aria-label", "title"]),
                                createVNode("a", {
                                  href: getShareUrl("linkedin"),
                                  target: "_blank",
                                  rel: "noopener",
                                  "aria-label": trans("Share on LinkedIn"),
                                  title: trans("Share on LinkedIn")
                                }, [
                                  (openBlock(), createBlock("svg", {
                                    width: "16",
                                    height: "15",
                                    viewBox: "0 0 16 15",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    "aria-hidden": "true"
                                  }, [
                                    createVNode("path", {
                                      d: "M11.0513 4.73682C12.3075 4.73682 13.5124 5.23587 14.4007 6.1242C15.289 7.01252 15.7881 8.21735 15.7881 9.47363V14.9999H12.6302V9.47363C12.6302 9.05487 12.4638 8.65326 12.1677 8.35715C11.8716 8.06104 11.47 7.89469 11.0513 7.89469C10.6325 7.89469 10.2309 8.06104 9.93479 8.35715C9.63868 8.65326 9.47233 9.05487 9.47233 9.47363V14.9999H6.31445V9.47363C6.31445 8.21735 6.81351 7.01252 7.70183 6.1242C8.59016 5.23587 9.79498 4.73682 11.0513 4.73682Z",
                                      fill: "white"
                                    }),
                                    createVNode("path", {
                                      d: "M3.15787 5.52612H0V14.9997H3.15787V5.52612Z",
                                      fill: "white"
                                    }),
                                    createVNode("path", {
                                      d: "M1.57894 3.15787C2.45096 3.15787 3.15787 2.45096 3.15787 1.57894C3.15787 0.706914 2.45096 0 1.57894 0C0.706914 0 0 0.706914 0 1.57894C0 2.45096 0.706914 3.15787 1.57894 3.15787Z",
                                      fill: "white"
                                    })
                                  ]))
                                ], 8, ["href", "aria-label", "title"]),
                                createVNode("a", {
                                  href: getShareUrl("pinterest"),
                                  target: "_blank",
                                  rel: "noopener",
                                  "aria-label": trans("Share on Pinterest"),
                                  title: trans("Share on Pinterest")
                                }, [
                                  (openBlock(), createBlock("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "18",
                                    height: "18",
                                    viewBox: "0 0 18 18",
                                    fill: "none",
                                    "aria-hidden": "true"
                                  }, [
                                    createVNode("path", {
                                      d: "M9.00757 0C4.03279 0 0 4.02609 0 8.99262C0 12.8043 2.37242 16.0608 5.7231 17.3707C5.64105 16.6605 5.57519 15.5647 5.75232 14.7878C5.91537 14.0843 6.80489 10.317 6.80489 10.317C6.80489 10.317 6.53832 9.77695 6.53832 8.98488C6.53832 7.73402 7.2648 6.80168 8.16911 6.80168C8.93996 6.80168 9.31112 7.3793 9.31112 8.06766C9.31112 8.83723 8.82199 9.99211 8.56211 11.0654C8.3473 11.9609 9.01426 12.6935 9.89639 12.6935C11.498 12.6935 12.7287 11.006 12.7287 8.57812C12.7287 6.4241 11.1796 4.92188 8.96285 4.92188C6.39816 4.92188 4.89273 6.83895 4.89273 8.82246C4.89273 9.59203 5.18959 10.4214 5.5597 10.8731C5.63471 10.961 5.64245 11.0426 5.61992 11.1312C5.55301 11.4124 5.39771 12.0266 5.36743 12.1528C5.33045 12.3156 5.23361 12.3521 5.06317 12.2713C3.9363 11.7457 3.23165 10.1099 3.23165 8.7852C3.23165 5.9502 5.29242 3.34547 9.1847 3.34547C12.3061 3.34547 14.737 5.56629 14.737 8.54156C14.737 11.5168 12.7801 14.1374 10.0665 14.1374C9.15442 14.1374 8.29412 13.6635 8.00571 13.101C8.00571 13.101 7.55356 14.8177 7.44228 15.2399C7.24261 16.0242 6.69326 17.0016 6.3228 17.601C7.16866 17.859 8.05889 18 8.99278 18C13.9676 18 18.0004 13.9739 18.0004 9.00738C18.0148 4.02609 13.9824 0 9.00757 0Z",
                                      fill: "white"
                                    })
                                  ]))
                                ], 8, ["href", "aria-label", "title"])
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "paragraph" }, [
                      createVNode("div", {
                        innerHTML: product.value.content
                      }, null, 8, ["innerHTML"])
                    ])
                  ])
                ])
              ]),
              relatedProducts.value && relatedProducts.value.length > 0 ? (openBlock(), createBlock("section", {
                key: 0,
                class: "best-deal__area pb-80"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "best-deal__title-wrapper mb-50" }, [
                        createVNode("h3", { class: "best-deal__title-wrapper-title fw-sbold" }, toDisplayString(trans("Related products")), 1)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "row mb-minus-30" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(relatedProducts.value, (relatedProduct) => {
                      return openBlock(), createBlock("div", {
                        key: relatedProduct.id,
                        class: "col-xl-3 col-lg-4 col-md-6 col-sm-6"
                      }, [
                        createVNode("div", { class: "rr-fea-product__item rr-pro-img mb-30" }, [
                          createVNode("div", { class: "rr-fea-product__thumb fix p-relative" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("shop.show", relatedProduct.slug)
                            }, {
                              default: withCtx(() => [
                                createVNode("img", {
                                  src: relatedProduct.image_link,
                                  alt: relatedProduct.title
                                }, null, 8, ["src", "alt"])
                              ]),
                              _: 2
                            }, 1032, ["href"]),
                            createVNode("div", { class: "rr-fea-product__icon-box icon-box-3 rr-product-action" }, [
                              createVNode("div", { class: "product-action-btn" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("shop.show", relatedProduct.slug),
                                  class: "icon-btn",
                                  "aria-label": trans("Quick View") + ": " + relatedProduct.title,
                                  title: trans("Quick View") + ": " + relatedProduct.title
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock("svg", {
                                      width: "24",
                                      height: "18",
                                      viewBox: "0 0 24 18",
                                      fill: "none",
                                      xmlns: "http://www.w3.org/2000/svg",
                                      "aria-hidden": "true"
                                    }, [
                                      createVNode("path", {
                                        d: "M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z",
                                        stroke: "#001D08",
                                        "stroke-width": "1.5",
                                        "stroke-linecap": "round",
                                        "stroke-linejoin": "round"
                                      }),
                                      createVNode("path", {
                                        d: "M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z",
                                        stroke: "#001D08",
                                        "stroke-width": "1.5",
                                        "stroke-linecap": "round",
                                        "stroke-linejoin": "round"
                                      })
                                    ]))
                                  ]),
                                  _: 1
                                }, 8, ["href", "aria-label", "title"])
                              ])
                            ]),
                            relatedProduct.featured ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "product-action-btn-5"
                            }, [
                              createVNode("h5", null, toDisplayString(trans("Featured")), 1)
                            ])) : createCommentVNode("", true)
                          ]),
                          createVNode("div", { class: "rr-fea-product__content" }, [
                            createVNode("h4", { class: "rr-fea-product__title-sm" }, [
                              createVNode(unref(Link), {
                                href: _ctx.route("shop.show", relatedProduct.slug)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(relatedProduct.title), 1)
                                ]),
                                _: 2
                              }, 1032, ["href"])
                            ]),
                            createVNode("p", null, toDisplayString(relatedProduct.description), 1),
                            relatedProduct.price && relatedProduct.price > 0 ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "rr-product-content-price"
                            }, [
                              createVNode("span", { class: "product-item-3-price" }, [
                                createVNode("span", { class: "price" }, [
                                  createVNode("span", { class: "woocs_price_code d-flex gap-6" }, [
                                    createVNode("span", { class: "woocommerce-price-amount amount body-color fw-bold" }, toDisplayString(relatedProduct.price), 1)
                                  ])
                                ])
                              ])
                            ])) : createCommentVNode("", true),
                            createVNode("div", { class: "rr-fea-product__link-box" }, [
                              createVNode("a", {
                                href: "https://wa.me/" + settings.value.sales_whatsapp,
                                target: "_blank",
                                rel: "noopener",
                                class: "cart-button icon-btn button rr-btn-cart",
                                "aria-label": trans("Contact Sales about") + ": " + relatedProduct.title,
                                title: trans("Contact Sales about") + ": " + relatedProduct.title
                              }, [
                                createVNode("span"),
                                createTextVNode(toDisplayString(trans("Contact Sales")), 1)
                              ], 8, ["href", "aria-label", "title"])
                            ])
                          ])
                        ])
                      ]);
                    }), 128))
                  ])
                ])
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Shop/resources/assets/js/Pages/ShopShow.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const __vite_glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$a
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$9 = {
  __name: "FaqSection",
  __ssrInlineRender: true,
  props: {
    faqs: {
      type: Array,
      default: () => []
    }
  },
  setup(__props) {
    const props = __props;
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const locale = computed(() => page.props.locale || "en");
    const faqsToShow = computed(() => props.faqs || []);
    const openFaqId = ref(null);
    const isFaqOpen = (id) => openFaqId.value === id;
    const translatedQuestion = (faq) => {
      if (!faq || !faq.question) return "";
      const loc = locale.value;
      if (typeof faq.question === "string") return faq.question;
      return faq.question[loc] || Object.values(faq.question)[0] || "";
    };
    const translatedAnswer = (faq) => {
      if (!faq || !faq.answer) return "";
      const loc = locale.value;
      if (typeof faq.answer === "string") return faq.answer;
      return faq.answer[loc] || Object.values(faq.answer)[0] || "";
    };
    return (_ctx, _push, _parent, _attrs) => {
      if (faqsToShow.value.length) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "section blog-area ptb_100" }, _attrs))} data-v-39d7ea36><div class="container" data-v-39d7ea36><div class="row" data-v-39d7ea36><div class="col-12" data-v-39d7ea36><div class="section-heading text-center mb-5" data-v-39d7ea36><h2 class="text-uppercase mb-3" data-v-39d7ea36>${ssrInterpolate(trans("Frequently Asked Questions"))}</h2><p class="text-muted" data-v-39d7ea36>${ssrInterpolate(trans("Find answers to common questions"))}</p></div></div></div><div class="row justify-content-center" data-v-39d7ea36><div class="col-lg-10" data-v-39d7ea36><div class="accordion faq-accordion" id="faqAccordion" data-v-39d7ea36><!--[-->`);
        ssrRenderList(faqsToShow.value, (faq) => {
          _push(`<div class="accordion-item faq-item" data-v-39d7ea36><h3 class="accordion-header"${ssrRenderAttr("id", `faq-heading-${faq.id}`)} data-v-39d7ea36><button type="button" class="${ssrRenderClass([{ collapsed: !isFaqOpen(faq.id) }, "accordion-button"])}"${ssrRenderAttr("aria-expanded", isFaqOpen(faq.id))}${ssrRenderAttr("aria-controls", `faq-collapse-${faq.id}`)} data-v-39d7ea36><span class="faq-question" data-v-39d7ea36>${ssrInterpolate(translatedQuestion(faq))}</span></button></h3><div${ssrRenderAttr("id", `faq-collapse-${faq.id}`)} class="${ssrRenderClass([{ show: isFaqOpen(faq.id) }, "accordion-collapse collapse"])}"${ssrRenderAttr("aria-labelledby", `faq-heading-${faq.id}`)} data-bs-parent="#faqAccordion" data-v-39d7ea36><div class="accordion-body" data-v-39d7ea36><p class="faq-answer" data-v-39d7ea36>${translatedAnswer(faq) ?? ""}</p></div></div></div>`);
        });
        _push(`<!--]--></div></div></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/FaqSection.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const FaqSection = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-39d7ea36"]]);
const markerIcon2x = "/build/assets/marker-icon-2x-_ZA0WGCc.png";
const markerIcon = "/build/assets/marker-icon-hN30_KVU.png";
const markerShadow = "/build/assets/marker-shadow-f7SaPCxT.png";
const _sfc_main$8 = {
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const locale = computed(() => page.props.locale || "en");
    computed(() => page.props.settings || {});
    const asset_path = computed(() => page.props.asset_path || "");
    const breadcrumbStyle = computed(() => ({ backgroundImage: `url('${asset_path.value}/images/contact_us.png')` }));
    const branches = computed(() => page.props.branches || []);
    const faqs = computed(() => page.props.faqs || []);
    const submitSuccess = ref(false);
    const mapEl = ref(null);
    const osmMap = ref(null);
    const osmMarkers = ref(/* @__PURE__ */ new Map());
    const isMapReady = ref(false);
    const isMapLoading = ref(false);
    const mapError = ref(null);
    const leafletLib = ref(null);
    const hasValidCoords = (b) => {
      const lat = Number(b == null ? void 0 : b.lat);
      const lng = Number(b == null ? void 0 : b.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
      if (lat === 0 && lng === 0) return false;
      return Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
    };
    const branchesWithCoords = computed(() => (branches.value || []).filter((b) => hasValidCoords(b)));
    const getBranchTitle = (b) => {
      const name = (b == null ? void 0 : b.name) ? b.name[locale.value] || b.name : "";
      const city = (b == null ? void 0 : b.city) ? b.city[locale.value] || b.city : "";
      return [name, city].map((x) => String(x || "").trim()).filter(Boolean).join(" — ");
    };
    const getOpenStreetMapLink = (b) => {
      const lat = Number(b == null ? void 0 : b.lat);
      const lng = Number(b == null ? void 0 : b.lng);
      return `https://www.openstreetmap.org/?mlat=${encodeURIComponent(lat)}&mlon=${encodeURIComponent(lng)}#map=18/${encodeURIComponent(lat)}/${encodeURIComponent(lng)}`;
    };
    const getBranchPopupHtml = (b) => {
      const name = (b == null ? void 0 : b.name) ? b.name[locale.value] || b.name : "";
      const city = (b == null ? void 0 : b.city) ? b.city[locale.value] || b.city : "";
      const address = (b == null ? void 0 : b.address) ? b.address[locale.value] || b.address : "";
      const phone = (b == null ? void 0 : b.phone) ? b.phone[locale.value] || b.phone : "";
      const lat = Number(b == null ? void 0 : b.lat);
      const lng = Number(b == null ? void 0 : b.lng);
      const safe = (x) => String(x || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]);
      const toWhatsAppNumber = (raw) => {
        let s = String(raw || "").trim();
        if (!s) return "";
        s = s.replace(/[^\d+]/g, "");
        if (s.startsWith("00")) s = s.slice(2);
        if (s.startsWith("+")) s = s.slice(1);
        s = s.replace(/\D/g, "");
        return s;
      };
      const waNumber = toWhatsAppNumber(phone);
      const waUrl = waNumber ? `https://wa.me/${encodeURIComponent(waNumber)}` : "";
      const parts = [];
      if (name) parts.push(`<div style="font-weight:700;margin-bottom:6px;">${safe(name)}</div>`);
      if (city) parts.push(`<div style="margin-bottom:4px;"><strong>${safe(trans("City"))}:</strong> ${safe(city)}</div>`);
      if (address) parts.push(`<div style="margin-bottom:4px;"><strong>${safe(trans("Address"))}:</strong> ${safe(address)}</div>`);
      if (phone) {
        if (waUrl) {
          parts.push(
            `<div style="margin-bottom:8px;"><strong>${safe(trans("WhatsApp"))}:</strong> <a target="_blank" rel="noopener" href="${safe(waUrl)}">${safe(phone)}</a></div>`
          );
        } else {
          parts.push(`<div style="margin-bottom:8px;"><strong>${safe(trans("Phone"))}:</strong> ${safe(phone)}</div>`);
        }
      }
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        const url = getOpenStreetMapLink(b);
        parts.push(`<div><a target="_blank" rel="noopener" href="${safe(url)}">${safe(trans("Open in OpenStreetMap"))}</a></div>`);
      }
      return `<div style="min-width:320px;max-width:520px;">${parts.join("")}</div>`;
    };
    const initBranchMap = async () => {
      if (typeof window === "undefined") return;
      if (!mapEl.value) {
        console.warn("Map element not found");
        mapError.value = trans("Map container not found");
        isMapLoading.value = false;
        return;
      }
      if (osmMap.value) {
        console.warn("Map already initialized");
        return;
      }
      isMapLoading.value = true;
      mapError.value = null;
      try {
        await new Promise((resolve) => setTimeout(resolve, 100));
        if (!mapEl.value) {
          mapError.value = trans("Map container not found");
          isMapLoading.value = false;
          return;
        }
        if (!leafletLib.value) {
          const leaflet = await import("leaflet");
          leafletLib.value = (leaflet == null ? void 0 : leaflet.default) || leaflet;
        }
        const L = leafletLib.value;
        if (!L) {
          console.error("Failed to load Leaflet library");
          mapError.value = trans("Failed to load map library");
          isMapLoading.value = false;
          return;
        }
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: markerIcon2x,
          iconUrl: markerIcon,
          shadowUrl: markerShadow
        });
        mapEl.value.style.display = "block";
        mapEl.value.style.visibility = "visible";
        let attempts = 0;
        while ((!mapEl.value.offsetHeight || mapEl.value.offsetHeight < 100) && attempts < 10) {
          await new Promise((resolve) => setTimeout(resolve, 100));
          attempts++;
        }
        if (!mapEl.value.offsetHeight || mapEl.value.offsetHeight < 100) {
          console.warn("Map container still has no dimensions after waiting");
          mapEl.value.style.height = "400px";
          mapEl.value.style.minHeight = "400px";
        }
        mapEl.value.style.display = "block";
        mapEl.value.style.visibility = "visible";
        const syriaBounds = L.latLngBounds([32, 35.7], [37.35, 42.4]);
        const defaultCenter = [34.8021, 38.9968];
        osmMap.value = L.map(mapEl.value, {
          zoomControl: true,
          attributionControl: true,
          // Keep the map focused around Syria (prevents drifting too far away)
          maxBounds: syriaBounds,
          maxBoundsViscosity: 1,
          preferCanvas: false
        });
        const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
          minZoom: 6
        });
        tileLayer.addTo(osmMap.value);
        osmMap.value.setView(defaultCenter, 7);
        osmMarkers.value = /* @__PURE__ */ new Map();
        const bounds = [];
        for (const b of branchesWithCoords.value || []) {
          if (!hasValidCoords(b)) continue;
          const lat = Number(b.lat);
          const lng = Number(b.lng);
          const marker = L.marker([lat, lng], { title: getBranchTitle(b) }).addTo(osmMap.value);
          marker.bindPopup(getBranchPopupHtml(b), { maxWidth: 520, minWidth: 320 });
          osmMarkers.value.set(b.id, marker);
          bounds.push([lat, lng]);
        }
        if (bounds.length) {
          const allInSyria = bounds.every(([lat, lng]) => syriaBounds.contains([lat, lng]));
          if (allInSyria) {
            osmMap.value.fitBounds(bounds, { padding: [40, 40] });
          } else {
            osmMap.value.fitBounds(syriaBounds, { padding: [20, 20] });
          }
        } else {
          osmMap.value.fitBounds(syriaBounds, { padding: [20, 20] });
        }
        isMapReady.value = true;
        isMapLoading.value = false;
        mapEl.value.style.display = "block";
        mapEl.value.style.visibility = "visible";
        const invalidateSize = () => {
          if (osmMap.value) {
            try {
              osmMap.value.invalidateSize();
            } catch (e) {
              console.warn("Error invalidating map size:", e);
            }
          }
        };
        setTimeout(invalidateSize, 100);
        setTimeout(invalidateSize, 300);
        setTimeout(invalidateSize, 500);
        setTimeout(invalidateSize, 1e3);
        const resizeHandler = () => {
          if (osmMap.value) {
            invalidateSize();
          }
        };
        window.addEventListener("resize", resizeHandler);
        if (!window._leafletResizeHandlers) {
          window._leafletResizeHandlers = /* @__PURE__ */ new Map();
        }
        window._leafletResizeHandlers.set(mapEl.value, resizeHandler);
      } catch (error) {
        console.error("Error initializing OpenStreetMap:", error);
        isMapLoading.value = false;
        mapError.value = error.message || trans("Failed to load map");
      }
    };
    const contactForm = useForm({
      name: "",
      email: "",
      mobile: "",
      subject: "",
      message: ""
    });
    const handleSubmit = () => {
      if (contactForm.processing) {
        return false;
      }
      if (!contactForm.name || !contactForm.name.trim()) {
        return false;
      }
      if (!contactForm.email || !contactForm.email.trim()) {
        return false;
      }
      if (!contactForm.mobile || !contactForm.mobile.trim()) {
        return false;
      }
      if (!contactForm.subject || !contactForm.subject.trim()) {
        return false;
      }
      if (!contactForm.message || !contactForm.message.trim()) {
        return false;
      }
      let contactUrl = "/contact-us";
      try {
        if (typeof route !== "undefined" && route) {
          contactUrl = route("contact-us.store");
        } else {
          const currentLocale = page.props.locale || "";
          contactUrl = currentLocale ? `/${currentLocale}/contact-us` : "/contact-us";
        }
      } catch (e) {
        const currentLocale = page.props.locale || "";
        contactUrl = currentLocale ? `/${currentLocale}/contact-us` : "/contact-us";
      }
      contactForm.post(contactUrl, {
        preserveScroll: true,
        preserveState: true,
        onBefore: () => {
          submitSuccess.value = false;
        },
        onSuccess: () => {
          submitSuccess.value = true;
          contactForm.reset();
          contactForm.clearErrors();
          setTimeout(() => {
            submitSuccess.value = false;
          }, 5e3);
        },
        onError: () => {
          submitSuccess.value = false;
        }
      });
      return false;
    };
    const showComplaintModal = ref(false);
    const selectedBranch = ref(null);
    const complaintSuccess = ref(false);
    const complaintForm = useForm({
      name: "",
      mobile: "",
      branch_id: null,
      description: ""
    });
    const closeComplaintModal = () => {
      if (!complaintForm.processing) {
        showComplaintModal.value = false;
        selectedBranch.value = null;
        complaintForm.reset();
        complaintForm.clearErrors();
        complaintSuccess.value = false;
        document.body.style.overflow = "";
      }
    };
    const handleComplaintSubmit = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (complaintForm.processing) {
        return false;
      }
      if (!complaintForm.branch_id) {
        alert(trans("Please select a branch"));
        return false;
      }
      if (!complaintForm.name || !complaintForm.name.trim()) {
        return false;
      }
      if (!complaintForm.description || !complaintForm.description.trim()) {
        return false;
      }
      if (!complaintForm.mobile || !complaintForm.mobile.trim()) {
        return false;
      }
      let complaintUrl = "/complaint";
      try {
        if (typeof route !== "undefined" && route) {
          complaintUrl = route("complaint.store");
        } else {
          const currentLocale = page.props.locale || "";
          complaintUrl = currentLocale ? `/${currentLocale}/complaint` : "/complaint";
        }
      } catch (e2) {
        const currentLocale = page.props.locale || "";
        complaintUrl = currentLocale ? `/${currentLocale}/complaint` : "/complaint";
      }
      complaintForm.post(complaintUrl, {
        preserveScroll: true,
        preserveState: true,
        onBefore: () => {
          complaintSuccess.value = false;
        },
        onSuccess: () => {
          complaintSuccess.value = true;
          setTimeout(() => {
            complaintSuccess.value = false;
            closeComplaintModal();
          }, 3e3);
        },
        onError: (errors) => {
          complaintSuccess.value = false;
          console.error("Complaint submission error:", errors);
        },
        onFinish: () => {
        }
      });
      return false;
    };
    watch(branchesWithCoords, (newBranches) => {
      if (!isMapReady.value || !osmMap.value || !leafletLib.value) return;
      const L = leafletLib.value;
      osmMarkers.value.forEach((marker) => {
        marker.remove();
      });
      osmMarkers.value.clear();
      const bounds = [];
      newBranches.forEach((b) => {
        if (!hasValidCoords(b)) return;
        const lat = Number(b.lat);
        const lng = Number(b.lng);
        const marker = L.marker([lat, lng], { title: getBranchTitle(b) }).addTo(osmMap.value);
        marker.bindPopup(getBranchPopupHtml(b), { maxWidth: 520, minWidth: 320 });
        osmMarkers.value.set(b.id, marker);
        bounds.push([lat, lng]);
      });
      if (bounds.length > 0) {
        const syriaBounds = L.latLngBounds([32, 35.7], [37.35, 42.4]);
        const allInSyria = bounds.every(([lat, lng]) => syriaBounds.contains([lat, lng]));
        if (allInSyria) {
          osmMap.value.fitBounds(bounds, { padding: [40, 40] });
        }
      }
      setTimeout(() => {
        if (osmMap.value) {
          osmMap.value.invalidateSize();
        }
      }, 100);
    }, { deep: true });
    onMounted(() => {
      nextTick(() => {
        if (typeof IntersectionObserver !== "undefined" && mapEl.value) {
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !osmMap.value && !isMapLoading.value) {
                observer.disconnect();
                setTimeout(() => {
                  initBranchMap().catch((e) => {
                    console.error("OpenStreetMap init failed:", e);
                    setTimeout(() => {
                      initBranchMap().catch((err) => console.error("OpenStreetMap retry failed:", err));
                    }, 1e3);
                  });
                }, 300);
              }
            });
          }, {
            threshold: 0.1
          });
          observer.observe(mapEl.value);
          setTimeout(() => {
            if (!osmMap.value && !isMapLoading.value) {
              observer.disconnect();
              initBranchMap().catch((e) => {
                console.error("OpenStreetMap init failed:", e);
                setTimeout(() => {
                  initBranchMap().catch((err) => console.error("OpenStreetMap retry failed:", err));
                }, 1e3);
              });
            }
          }, 2e3);
        } else {
          setTimeout(() => {
            initBranchMap().catch((e) => {
              console.error("OpenStreetMap init failed:", e);
              setTimeout(() => {
                initBranchMap().catch((err) => console.error("OpenStreetMap retry failed:", err));
              }, 1e3);
            });
          }, 500);
        }
      });
    });
    onBeforeUnmount(() => {
      if (window._leafletResizeHandlers && mapEl.value) {
        const handler = window._leafletResizeHandlers.get(mapEl.value);
        if (handler) {
          window.removeEventListener("resize", handler);
          window._leafletResizeHandlers.delete(mapEl.value);
        }
      }
      try {
        if (osmMap.value) {
          osmMap.value.remove();
        }
      } catch (e) {
        console.warn("Error removing map:", e);
      }
      osmMap.value = null;
      osmMarkers.value = /* @__PURE__ */ new Map();
      isMapReady.value = false;
      isMapLoading.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Contact Us"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("Contact Us")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-c7001a2e${_scopeId}><div class="container" data-v-c7001a2e${_scopeId}><div class="row align-items-center justify-content-between" data-v-c7001a2e${_scopeId}><div class="col-12" data-v-c7001a2e${_scopeId}><div class="breadcrumb-content text-center" data-v-c7001a2e${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Contact Us"))}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-c7001a2e${_scopeId}><li class="breadcrumb-item" data-v-c7001a2e${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Contact Us"))}</li></ol></div></div></div></div></section><section class="section blog-area ptb_100" data-v-c7001a2e${_scopeId}><div class="container" data-v-c7001a2e${_scopeId}><div class="row" data-v-c7001a2e${_scopeId}><div class="col-12 col-lg-7" data-v-c7001a2e${_scopeId}><div class="contact-box" data-v-c7001a2e${_scopeId}><div class="section-heading mb-4" data-v-c7001a2e${_scopeId}><h2 class="mb-3" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Send a message"))}</h2><p class="text-muted" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Fill out the form below and we'll get back to you as soon as possible"))}</p></div><form class="contact-form" data-v-c7001a2e${_scopeId}><div class="row" data-v-c7001a2e${_scopeId}><div class="col-sm-6" data-v-c7001a2e${_scopeId}><div class="form-group" data-v-c7001a2e${_scopeId}><label for="name" class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Name"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><input${ssrRenderAttr("value", unref(contactForm).name)} id="name" name="name" type="text"${ssrRenderAttr("placeholder", trans("Name"))} class="${ssrRenderClass([{ "is-invalid": unref(contactForm).errors.name }, "form-control"])}"${ssrIncludeBooleanAttr(unref(contactForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>`);
            if (unref(contactForm).errors.name) {
              _push2(`<div class="invalid-feedback d-block" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(contactForm).errors.name)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-sm-6" data-v-c7001a2e${_scopeId}><div class="form-group" data-v-c7001a2e${_scopeId}><label for="email" class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Email"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><input${ssrRenderAttr("value", unref(contactForm).email)} id="email" name="email" type="email"${ssrRenderAttr("placeholder", trans("Email"))} class="${ssrRenderClass([{ "is-invalid": unref(contactForm).errors.email }, "form-control"])}"${ssrIncludeBooleanAttr(unref(contactForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>`);
            if (unref(contactForm).errors.email) {
              _push2(`<div class="invalid-feedback d-block" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(contactForm).errors.email)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-sm-6" data-v-c7001a2e${_scopeId}><div class="form-group" data-v-c7001a2e${_scopeId}><label for="mobile" class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Phone"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><input${ssrRenderAttr("value", unref(contactForm).mobile)} id="mobile" name="mobile" type="text"${ssrRenderAttr("placeholder", trans("Phone"))} class="${ssrRenderClass([{ "is-invalid": unref(contactForm).errors.mobile }, "form-control"])}"${ssrIncludeBooleanAttr(unref(contactForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>`);
            if (unref(contactForm).errors.mobile) {
              _push2(`<div class="invalid-feedback d-block" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(contactForm).errors.mobile)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-sm-6" data-v-c7001a2e${_scopeId}><div class="form-group" data-v-c7001a2e${_scopeId}><label for="subject" class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Subject"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><input${ssrRenderAttr("value", unref(contactForm).subject)} id="subject" name="subject" type="text"${ssrRenderAttr("placeholder", trans("Subject"))} class="${ssrRenderClass([{ "is-invalid": unref(contactForm).errors.subject }, "form-control"])}"${ssrIncludeBooleanAttr(unref(contactForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>`);
            if (unref(contactForm).errors.subject) {
              _push2(`<div class="invalid-feedback d-block" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(contactForm).errors.subject)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-12" data-v-c7001a2e${_scopeId}><div class="form-group" data-v-c7001a2e${_scopeId}><label for="message" class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Message"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><textarea id="message" name="message" rows="6"${ssrRenderAttr("placeholder", trans("Message"))} class="${ssrRenderClass([{ "is-invalid": unref(contactForm).errors.message }, "form-control"])}"${ssrIncludeBooleanAttr(unref(contactForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(contactForm).message)}</textarea>`);
            if (unref(contactForm).errors.message) {
              _push2(`<div class="invalid-feedback d-block" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(contactForm).errors.message)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-12" data-v-c7001a2e${_scopeId}><button type="submit"${ssrIncludeBooleanAttr(unref(contactForm).processing) ? " disabled" : ""} class="${ssrRenderClass([{ "opacity-50": unref(contactForm).processing }, "btn btn-primary mt-3"])}" data-v-c7001a2e${_scopeId}>`);
            if (unref(contactForm).processing) {
              _push2(`<span data-v-c7001a2e${_scopeId}><i class="fas fa-spinner fa-spin mr-2" data-v-c7001a2e${_scopeId}></i>${ssrInterpolate(trans("Sending..."))}</span>`);
            } else {
              _push2(`<span data-v-c7001a2e${_scopeId}><i class="fas fa-paper-plane mr-2" data-v-c7001a2e${_scopeId}></i>${ssrInterpolate(trans("Send Message"))}</span>`);
            }
            _push2(`</button>`);
            if (submitSuccess.value) {
              _push2(`<div class="alert alert-success mt-3" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Thank you for contacting us! We will get back to you soon."))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></form></div></div><div class="col-12 col-lg-5 pt-4 pt-lg-0" data-v-c7001a2e${_scopeId}><div class="contact-box" data-v-c7001a2e${_scopeId}><div class="section-heading mb-4" data-v-c7001a2e${_scopeId}><h2 class="mb-3" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Our Branches"))}</h2><p class="text-muted" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Find our locations and reach the nearest branch."))}</p></div><div class="contact-map-shell" data-v-c7001a2e${_scopeId}>`);
            if (isMapLoading.value) {
              _push2(`<div class="contact-map-loading" data-v-c7001a2e${_scopeId}><div class="loading-spinner" data-v-c7001a2e${_scopeId}><i class="fas fa-spinner fa-spin fa-2x" data-v-c7001a2e${_scopeId}></i><p class="mt-3" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Loading map..."))}</p></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (mapError.value) {
              _push2(`<div class="contact-map-error" data-v-c7001a2e${_scopeId}><div class="error-message" data-v-c7001a2e${_scopeId}><i class="fas fa-exclamation-triangle fa-2x text-warning mb-3" data-v-c7001a2e${_scopeId}></i><p data-v-c7001a2e${_scopeId}>${ssrInterpolate(mapError.value)}</p><button class="btn btn-bordered btn-sm mt-2" type="button"${ssrRenderAttr("aria-label", trans("Retry loading map"))}${ssrRenderAttr("title", trans("Retry loading map"))} data-v-c7001a2e${_scopeId}><i class="fas fa-redo mr-2" aria-hidden="true" data-v-c7001a2e${_scopeId}></i>${ssrInterpolate(trans("Retry"))}</button></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="contact-map" style="${ssrRenderStyle({
              display: isMapLoading.value || mapError.value ? "none" : "block",
              visibility: isMapLoading.value || mapError.value ? "hidden" : "visible"
            })}" data-v-c7001a2e${_scopeId}></div></div>`);
            if (!branchesWithCoords.value || branchesWithCoords.value.length === 0) {
              _push2(`<div class="text-muted mt-3" data-v-c7001a2e${_scopeId}><p data-v-c7001a2e${_scopeId}><i class="fas fa-info-circle mr-2" data-v-c7001a2e${_scopeId}></i>${ssrInterpolate(trans("No branches with coordinates available"))}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div></section>`);
            _push2(ssrRenderComponent(FaqSection, { faqs: faqs.value }, null, _parent2, _scopeId));
            if (showComplaintModal.value) {
              _push2(`<div class="modal-overlay" data-v-c7001a2e${_scopeId}><div class="modal-content" data-v-c7001a2e${_scopeId}><div class="modal-header" data-v-c7001a2e${_scopeId}><h5 class="modal-title" data-v-c7001a2e${_scopeId}><i class="fa-solid fa-exclamation-triangle me-2" data-v-c7001a2e${_scopeId}></i> ${ssrInterpolate(trans("Submit a complaint on branch"))}</h5><button type="button" class="btn-close"${ssrRenderAttr("aria-label", trans("Close modal"))}${ssrRenderAttr("title", trans("Close modal"))} data-v-c7001a2e${_scopeId}></button></div><div class="modal-body" data-v-c7001a2e${_scopeId}><form class="contact-us__form" data-v-c7001a2e${_scopeId}><div class="row" data-v-c7001a2e${_scopeId}><div class="col-12" data-v-c7001a2e${_scopeId}><div class="contact-us__input" data-v-c7001a2e${_scopeId}><label${ssrRenderAttr("for", "complaint-branch")} class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Branch"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><input type="text"${ssrRenderAttr("value", selectedBranch.value ? selectedBranch.value.name[locale.value] || selectedBranch.value.name : "")} disabled data-v-c7001a2e${_scopeId}><input type="hidden"${ssrRenderAttr("value", unref(complaintForm).branch_id)} data-v-c7001a2e${_scopeId}></div></div><div class="col-md-6" data-v-c7001a2e${_scopeId}><div class="contact-us__input" data-v-c7001a2e${_scopeId}><label${ssrRenderAttr("for", "complaint-name")} class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Name"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><input${ssrRenderAttr("value", unref(complaintForm).name)} type="text"${ssrRenderAttr("placeholder", trans("Name"))} class="${ssrRenderClass({ "error": unref(complaintForm).errors.name })}"${ssrIncludeBooleanAttr(unref(complaintForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>`);
              if (unref(complaintForm).errors.name) {
                _push2(`<div class="text-danger mt-1 small" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(complaintForm).errors.name)}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div><div class="col-md-6" data-v-c7001a2e${_scopeId}><div class="contact-us__input" data-v-c7001a2e${_scopeId}><label${ssrRenderAttr("for", "complaint-mobile")} class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Phone"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><input${ssrRenderAttr("value", unref(complaintForm).mobile)} type="text"${ssrRenderAttr("placeholder", trans("Phone"))} class="${ssrRenderClass({ "error": unref(complaintForm).errors.mobile })}"${ssrIncludeBooleanAttr(unref(complaintForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>`);
              if (unref(complaintForm).errors.mobile) {
                _push2(`<div class="text-danger mt-1 small" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(complaintForm).errors.mobile)}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div><div class="col-12" data-v-c7001a2e${_scopeId}><div class="contact-us__textarea" data-v-c7001a2e${_scopeId}><label${ssrRenderAttr("for", "complaint-description")} class="form-label" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Description"))} <span class="text-danger" data-v-c7001a2e${_scopeId}>*</span></label><textarea rows="5"${ssrRenderAttr("placeholder", trans("Please describe your complaint"))} class="${ssrRenderClass({ "error": unref(complaintForm).errors.description })}"${ssrIncludeBooleanAttr(unref(complaintForm).processing) ? " disabled" : ""} required data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(complaintForm).description)}</textarea>`);
              if (unref(complaintForm).errors.description) {
                _push2(`<div class="text-danger mt-1 small" data-v-c7001a2e${_scopeId}>${ssrInterpolate(unref(complaintForm).errors.description)}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
              if (complaintSuccess.value) {
                _push2(`<div class="col-12" data-v-c7001a2e${_scopeId}><div class="alert alert-success mb-3" data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Thank you for submitting your complaint! We will review it and get back to you soon."))}</div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="modal-footer" data-v-c7001a2e${_scopeId}><button type="button" class="rr-btn rr-btn-secondary"${ssrIncludeBooleanAttr(unref(complaintForm).processing) ? " disabled" : ""}${ssrRenderAttr("aria-label", trans("Cancel"))}${ssrRenderAttr("title", trans("Cancel"))} data-v-c7001a2e${_scopeId}>${ssrInterpolate(trans("Cancel"))}</button><button type="submit"${ssrIncludeBooleanAttr(unref(complaintForm).processing) ? " disabled" : ""} class="${ssrRenderClass([{ "opacity-50": unref(complaintForm).processing }, "rr-btn"])}"${ssrRenderAttr("aria-label", trans("Submit Complaint"))}${ssrRenderAttr("title", trans("Submit Complaint"))} data-v-c7001a2e${_scopeId}>`);
              if (unref(complaintForm).processing) {
                _push2(`<span data-v-c7001a2e${_scopeId}><i class="fa-solid fa-spinner fa-spin me-2" aria-hidden="true" data-v-c7001a2e${_scopeId}></i>${ssrInterpolate(trans("Submitting..."))}</span>`);
              } else {
                _push2(`<span data-v-c7001a2e${_scopeId}><i class="fa-solid fa-paper-plane me-2" aria-hidden="true" data-v-c7001a2e${_scopeId}></i>${ssrInterpolate(trans("Submit Complaint"))}</span>`);
              }
              _push2(`</button></div></form></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(trans("Contact Us")), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(trans("Contact Us")), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "section blog-area ptb_100" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12 col-lg-7" }, [
                      createVNode("div", { class: "contact-box" }, [
                        createVNode("div", { class: "section-heading mb-4" }, [
                          createVNode("h2", { class: "mb-3" }, toDisplayString(trans("Send a message")), 1),
                          createVNode("p", { class: "text-muted" }, toDisplayString(trans("Fill out the form below and we'll get back to you as soon as possible")), 1)
                        ]),
                        createVNode("form", {
                          onSubmit: withModifiers(handleSubmit, ["prevent"]),
                          class: "contact-form"
                        }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("div", { class: "form-group" }, [
                                createVNode("label", {
                                  for: "name",
                                  class: "form-label"
                                }, [
                                  createTextVNode(toDisplayString(trans("Name")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(contactForm).name = $event,
                                  id: "name",
                                  name: "name",
                                  type: "text",
                                  class: ["form-control", { "is-invalid": unref(contactForm).errors.name }],
                                  placeholder: trans("Name"),
                                  disabled: unref(contactForm).processing,
                                  required: ""
                                }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                                  [vModelText, unref(contactForm).name]
                                ]),
                                unref(contactForm).errors.name ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "invalid-feedback d-block"
                                }, toDisplayString(unref(contactForm).errors.name), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("div", { class: "form-group" }, [
                                createVNode("label", {
                                  for: "email",
                                  class: "form-label"
                                }, [
                                  createTextVNode(toDisplayString(trans("Email")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(contactForm).email = $event,
                                  id: "email",
                                  name: "email",
                                  type: "email",
                                  class: ["form-control", { "is-invalid": unref(contactForm).errors.email }],
                                  placeholder: trans("Email"),
                                  disabled: unref(contactForm).processing,
                                  required: ""
                                }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                                  [vModelText, unref(contactForm).email]
                                ]),
                                unref(contactForm).errors.email ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "invalid-feedback d-block"
                                }, toDisplayString(unref(contactForm).errors.email), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("div", { class: "form-group" }, [
                                createVNode("label", {
                                  for: "mobile",
                                  class: "form-label"
                                }, [
                                  createTextVNode(toDisplayString(trans("Phone")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(contactForm).mobile = $event,
                                  id: "mobile",
                                  name: "mobile",
                                  type: "text",
                                  class: ["form-control", { "is-invalid": unref(contactForm).errors.mobile }],
                                  placeholder: trans("Phone"),
                                  disabled: unref(contactForm).processing,
                                  required: ""
                                }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                                  [vModelText, unref(contactForm).mobile]
                                ]),
                                unref(contactForm).errors.mobile ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "invalid-feedback d-block"
                                }, toDisplayString(unref(contactForm).errors.mobile), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("div", { class: "form-group" }, [
                                createVNode("label", {
                                  for: "subject",
                                  class: "form-label"
                                }, [
                                  createTextVNode(toDisplayString(trans("Subject")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(contactForm).subject = $event,
                                  id: "subject",
                                  name: "subject",
                                  type: "text",
                                  class: ["form-control", { "is-invalid": unref(contactForm).errors.subject }],
                                  placeholder: trans("Subject"),
                                  disabled: unref(contactForm).processing,
                                  required: ""
                                }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                                  [vModelText, unref(contactForm).subject]
                                ]),
                                unref(contactForm).errors.subject ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "invalid-feedback d-block"
                                }, toDisplayString(unref(contactForm).errors.subject), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-12" }, [
                              createVNode("div", { class: "form-group" }, [
                                createVNode("label", {
                                  for: "message",
                                  class: "form-label"
                                }, [
                                  createTextVNode(toDisplayString(trans("Message")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                withDirectives(createVNode("textarea", {
                                  "onUpdate:modelValue": ($event) => unref(contactForm).message = $event,
                                  id: "message",
                                  name: "message",
                                  rows: "6",
                                  class: ["form-control", { "is-invalid": unref(contactForm).errors.message }],
                                  placeholder: trans("Message"),
                                  disabled: unref(contactForm).processing,
                                  required: ""
                                }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                                  [vModelText, unref(contactForm).message]
                                ]),
                                unref(contactForm).errors.message ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "invalid-feedback d-block"
                                }, toDisplayString(unref(contactForm).errors.message), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-12" }, [
                              createVNode("button", {
                                type: "submit",
                                class: ["btn btn-primary mt-3", { "opacity-50": unref(contactForm).processing }],
                                disabled: unref(contactForm).processing
                              }, [
                                unref(contactForm).processing ? (openBlock(), createBlock("span", { key: 0 }, [
                                  createVNode("i", { class: "fas fa-spinner fa-spin mr-2" }),
                                  createTextVNode(toDisplayString(trans("Sending...")), 1)
                                ])) : (openBlock(), createBlock("span", { key: 1 }, [
                                  createVNode("i", { class: "fas fa-paper-plane mr-2" }),
                                  createTextVNode(toDisplayString(trans("Send Message")), 1)
                                ]))
                              ], 10, ["disabled"]),
                              submitSuccess.value ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "alert alert-success mt-3"
                              }, toDisplayString(trans("Thank you for contacting us! We will get back to you soon.")), 1)) : createCommentVNode("", true)
                            ])
                          ])
                        ], 32)
                      ])
                    ]),
                    createVNode("div", { class: "col-12 col-lg-5 pt-4 pt-lg-0" }, [
                      createVNode("div", { class: "contact-box" }, [
                        createVNode("div", { class: "section-heading mb-4" }, [
                          createVNode("h2", { class: "mb-3" }, toDisplayString(trans("Our Branches")), 1),
                          createVNode("p", { class: "text-muted" }, toDisplayString(trans("Find our locations and reach the nearest branch.")), 1)
                        ]),
                        createVNode("div", { class: "contact-map-shell" }, [
                          isMapLoading.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "contact-map-loading"
                          }, [
                            createVNode("div", { class: "loading-spinner" }, [
                              createVNode("i", { class: "fas fa-spinner fa-spin fa-2x" }),
                              createVNode("p", { class: "mt-3" }, toDisplayString(trans("Loading map...")), 1)
                            ])
                          ])) : createCommentVNode("", true),
                          mapError.value ? (openBlock(), createBlock("div", {
                            key: 1,
                            class: "contact-map-error"
                          }, [
                            createVNode("div", { class: "error-message" }, [
                              createVNode("i", { class: "fas fa-exclamation-triangle fa-2x text-warning mb-3" }),
                              createVNode("p", null, toDisplayString(mapError.value), 1),
                              createVNode("button", {
                                onClick: ($event) => initBranchMap(),
                                class: "btn btn-bordered btn-sm mt-2",
                                type: "button",
                                "aria-label": trans("Retry loading map"),
                                title: trans("Retry loading map")
                              }, [
                                createVNode("i", {
                                  class: "fas fa-redo mr-2",
                                  "aria-hidden": "true"
                                }),
                                createTextVNode(toDisplayString(trans("Retry")), 1)
                              ], 8, ["onClick", "aria-label", "title"])
                            ])
                          ])) : createCommentVNode("", true),
                          createVNode("div", {
                            ref_key: "mapEl",
                            ref: mapEl,
                            class: "contact-map",
                            style: {
                              display: isMapLoading.value || mapError.value ? "none" : "block",
                              visibility: isMapLoading.value || mapError.value ? "hidden" : "visible"
                            }
                          }, null, 4)
                        ]),
                        !branchesWithCoords.value || branchesWithCoords.value.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-muted mt-3"
                        }, [
                          createVNode("p", null, [
                            createVNode("i", { class: "fas fa-info-circle mr-2" }),
                            createTextVNode(toDisplayString(trans("No branches with coordinates available")), 1)
                          ])
                        ])) : createCommentVNode("", true)
                      ])
                    ])
                  ])
                ])
              ]),
              createVNode(FaqSection, { faqs: faqs.value }, null, 8, ["faqs"]),
              showComplaintModal.value ? (openBlock(), createBlock("div", {
                key: 0,
                class: "modal-overlay",
                onClick: withModifiers(closeComplaintModal, ["self"]),
                onKeydown: withKeys(closeComplaintModal, ["esc"])
              }, [
                createVNode("div", {
                  class: "modal-content",
                  onClick: withModifiers(() => {
                  }, ["stop"])
                }, [
                  createVNode("div", { class: "modal-header" }, [
                    createVNode("h5", { class: "modal-title" }, [
                      createVNode("i", { class: "fa-solid fa-exclamation-triangle me-2" }),
                      createTextVNode(" " + toDisplayString(trans("Submit a complaint on branch")), 1)
                    ]),
                    createVNode("button", {
                      type: "button",
                      class: "btn-close",
                      onClick: closeComplaintModal,
                      "aria-label": trans("Close modal"),
                      title: trans("Close modal")
                    }, null, 8, ["aria-label", "title"])
                  ]),
                  createVNode("div", { class: "modal-body" }, [
                    createVNode("form", {
                      onSubmit: withModifiers(handleComplaintSubmit, ["prevent"]),
                      class: "contact-us__form"
                    }, [
                      createVNode("div", { class: "row" }, [
                        createVNode("div", { class: "col-12" }, [
                          createVNode("div", { class: "contact-us__input" }, [
                            createVNode("label", {
                              for: "complaint-branch",
                              class: "form-label"
                            }, [
                              createTextVNode(toDisplayString(trans("Branch")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            createVNode("input", {
                              type: "text",
                              value: selectedBranch.value ? selectedBranch.value.name[locale.value] || selectedBranch.value.name : "",
                              disabled: ""
                            }, null, 8, ["value"]),
                            withDirectives(createVNode("input", {
                              type: "hidden",
                              "onUpdate:modelValue": ($event) => unref(complaintForm).branch_id = $event
                            }, null, 8, ["onUpdate:modelValue"]), [
                              [vModelText, unref(complaintForm).branch_id]
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "col-md-6" }, [
                          createVNode("div", { class: "contact-us__input" }, [
                            createVNode("label", {
                              for: "complaint-name",
                              class: "form-label"
                            }, [
                              createTextVNode(toDisplayString(trans("Name")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => unref(complaintForm).name = $event,
                              type: "text",
                              placeholder: trans("Name"),
                              class: { "error": unref(complaintForm).errors.name },
                              disabled: unref(complaintForm).processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, unref(complaintForm).name]
                            ]),
                            unref(complaintForm).errors.name ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "text-danger mt-1 small"
                            }, toDisplayString(unref(complaintForm).errors.name), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-md-6" }, [
                          createVNode("div", { class: "contact-us__input" }, [
                            createVNode("label", {
                              for: "complaint-mobile",
                              class: "form-label"
                            }, [
                              createTextVNode(toDisplayString(trans("Phone")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => unref(complaintForm).mobile = $event,
                              type: "text",
                              placeholder: trans("Phone"),
                              class: { "error": unref(complaintForm).errors.mobile },
                              disabled: unref(complaintForm).processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, unref(complaintForm).mobile]
                            ]),
                            unref(complaintForm).errors.mobile ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "text-danger mt-1 small"
                            }, toDisplayString(unref(complaintForm).errors.mobile), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-12" }, [
                          createVNode("div", { class: "contact-us__textarea" }, [
                            createVNode("label", {
                              for: "complaint-description",
                              class: "form-label"
                            }, [
                              createTextVNode(toDisplayString(trans("Description")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("textarea", {
                              "onUpdate:modelValue": ($event) => unref(complaintForm).description = $event,
                              rows: "5",
                              placeholder: trans("Please describe your complaint"),
                              class: { "error": unref(complaintForm).errors.description },
                              disabled: unref(complaintForm).processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, unref(complaintForm).description]
                            ]),
                            unref(complaintForm).errors.description ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "text-danger mt-1 small"
                            }, toDisplayString(unref(complaintForm).errors.description), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        complaintSuccess.value ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "col-12"
                        }, [
                          createVNode("div", { class: "alert alert-success mb-3" }, toDisplayString(trans("Thank you for submitting your complaint! We will review it and get back to you soon.")), 1)
                        ])) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "modal-footer" }, [
                        createVNode("button", {
                          type: "button",
                          class: "rr-btn rr-btn-secondary",
                          onClick: closeComplaintModal,
                          disabled: unref(complaintForm).processing,
                          "aria-label": trans("Cancel"),
                          title: trans("Cancel")
                        }, toDisplayString(trans("Cancel")), 9, ["disabled", "aria-label", "title"]),
                        createVNode("button", {
                          type: "submit",
                          class: ["rr-btn", { "opacity-50": unref(complaintForm).processing }],
                          disabled: unref(complaintForm).processing,
                          "aria-label": trans("Submit Complaint"),
                          title: trans("Submit Complaint")
                        }, [
                          unref(complaintForm).processing ? (openBlock(), createBlock("span", { key: 0 }, [
                            createVNode("i", {
                              class: "fa-solid fa-spinner fa-spin me-2",
                              "aria-hidden": "true"
                            }),
                            createTextVNode(toDisplayString(trans("Submitting...")), 1)
                          ])) : (openBlock(), createBlock("span", { key: 1 }, [
                            createVNode("i", {
                              class: "fa-solid fa-paper-plane me-2",
                              "aria-hidden": "true"
                            }),
                            createTextVNode(toDisplayString(trans("Submit Complaint")), 1)
                          ]))
                        ], 10, ["disabled", "aria-label", "title"])
                      ])
                    ], 32)
                  ])
                ], 8, ["onClick"])
              ], 32)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Support/resources/assets/js/Pages/Index.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const Index$1 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-c7001a2e"]]);
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$1
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$7 = {
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const locale = computed(() => page.props.locale || "en");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const testimonials = computed(() => {
      const source = page.props.testimonials || { data: [], links: [], last_page: 1 };
      const data = Array.isArray(source.data) ? source.data.filter((testimonial) => testimonial && testimonial.id) : [];
      return {
        ...source,
        data
      };
    });
    const translateField = (value) => {
      if (!value) {
        return "";
      }
      if (typeof value === "string") {
        return value;
      }
      const loc = locale.value;
      if (typeof value === "object" && value !== null) {
        if (value[loc]) {
          return value[loc];
        }
      }
      return "";
    };
    const getRating = (rating) => {
      const value = Number(rating || 0);
      if (Number.isNaN(value)) {
        return 0;
      }
      return Math.max(0, Math.min(5, value));
    };
    const pagination = computed(() => {
      var _a, _b, _c;
      const links = ((_a = testimonials.value) == null ? void 0 : _a.links) || [];
      const pages = links.slice(1, -1).filter((link) => link.url && /^[0-9]+$/.test(link.label));
      return {
        prev: ((_b = links[0]) == null ? void 0 : _b.url) || null,
        next: ((_c = links[links.length - 1]) == null ? void 0 : _c.url) || null,
        pages
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title data-v-be7ea3ef${_scopeId}>${ssrInterpolate(trans("Testimonials"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("Testimonials")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-be7ea3ef${_scopeId}><div class="container" data-v-be7ea3ef${_scopeId}><div class="row" data-v-be7ea3ef${_scopeId}><div class="col-12" data-v-be7ea3ef${_scopeId}><div class="breadcrumb-content text-center" data-v-be7ea3ef${_scopeId}><h2 class="text-white text-uppercase mb-3 breadcrumb-title" data-v-be7ea3ef${_scopeId}>${ssrInterpolate(trans("Testimonials"))}</h2><ol class="breadcrumb d-flex justify-content-center flex-wrap" data-v-be7ea3ef${_scopeId}><li class="breadcrumb-item" data-v-be7ea3ef${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-be7ea3ef${_scopeId}>${ssrInterpolate(trans("Testimonials"))}</li></ol></div></div></div></div></section><section id="testimonials" class="section blog-area ptb_100" data-v-be7ea3ef${_scopeId}><div class="container" data-v-be7ea3ef${_scopeId}><div class="row" data-v-be7ea3ef${_scopeId}>`);
            if (testimonials.value.data && testimonials.value.data.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(testimonials.value.data, (testimonial, index) => {
                _push2(`<div class="${ssrRenderClass(["col-12", "col-md-6", "col-lg-4", index % 3 !== 2 ? "res-margin" : ""])}" data-v-be7ea3ef${_scopeId}><div class="single-blog testimonial-card" data-v-be7ea3ef${_scopeId}><div class="blog-content" data-v-be7ea3ef${_scopeId}><div class="testimonial-card__quote" data-v-be7ea3ef${_scopeId}> &quot;${ssrInterpolate(translateField(testimonial.quote))}&quot; </div><div class="testimonial-card__rating" data-v-be7ea3ef${_scopeId}><!--[-->`);
                ssrRenderList(5, (star) => {
                  _push2(`<i class="${ssrRenderClass([
                    "fa-star",
                    star <= getRating(testimonial.rating) ? "fa-solid" : "fa-regular",
                    "testimonial-card__star"
                  ])}" data-v-be7ea3ef${_scopeId}></i>`);
                });
                _push2(`<!--]--></div><div class="testimonial-card__author" data-v-be7ea3ef${_scopeId}><div data-v-be7ea3ef${_scopeId}><h4 class="testimonial-card__name" data-v-be7ea3ef${_scopeId}>${ssrInterpolate(translateField(testimonial.name))}</h4><span class="testimonial-card__position" data-v-be7ea3ef${_scopeId}>${ssrInterpolate(translateField(testimonial.position))}</span></div></div></div></div></div>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="col-12" data-v-be7ea3ef${_scopeId}><div class="text-center py-5" data-v-be7ea3ef${_scopeId}><h3 class="text-muted" data-v-be7ea3ef${_scopeId}>${ssrInterpolate(trans("No testimonials found"))} <i class="fa fa-times text-danger" data-v-be7ea3ef${_scopeId}></i></h3></div></div>`);
            }
            _push2(`</div>`);
            if (testimonials.value.last_page > 1) {
              _push2(`<div class="row mt-4" data-v-be7ea3ef${_scopeId}><div class="col-12" data-v-be7ea3ef${_scopeId}><ul class="pagination justify-content-center flex-wrap pagination-mobile" data-v-be7ea3ef${_scopeId}><li class="${ssrRenderClass(["px-1", !pagination.value.prev ? "disabled" : ""])}" data-v-be7ea3ef${_scopeId}>`);
              if (pagination.value.prev) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.prev,
                  "aria-label": "Previous",
                  class: "pagination-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-be7ea3ef${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Previous" class="pagination-link" data-v-be7ea3ef${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left")}" data-v-be7ea3ef${_scopeId}></i></a>`);
              }
              _push2(`</li><!--[-->`);
              ssrRenderList(pagination.value.pages, (link) => {
                _push2(`<li class="${ssrRenderClass(["px-1", link.active ? "active" : ""])}" data-v-be7ea3ef${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: link.url,
                  class: "pagination-link",
                  "aria-label": trans("Go to page") + " " + link.label,
                  title: trans("Go to page") + " " + link.label
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(link.label)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(link.label), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--><li class="${ssrRenderClass(["px-1", !pagination.value.next ? "disabled" : ""])}" data-v-be7ea3ef${_scopeId}>`);
              if (pagination.value.next) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: pagination.value.next,
                  "aria-label": "Next",
                  class: "pagination-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-be7ea3ef${_scopeId2}></i>`);
                    } else {
                      return [
                        createVNode("i", {
                          class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                        }, null, 2)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<a aria-label="Next" class="pagination-link" data-v-be7ea3ef${_scopeId}><i class="${ssrRenderClass(locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right")}" data-v-be7ea3ef${_scopeId}></i></a>`);
              }
              _push2(`</li></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section>`);
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3 breadcrumb-title" }, toDisplayString(trans("Testimonials")), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center flex-wrap" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(trans("Testimonials")), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", {
                id: "testimonials",
                class: "section blog-area ptb_100"
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    testimonials.value.data && testimonials.value.data.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(testimonials.value.data, (testimonial, index) => {
                      return openBlock(), createBlock("div", {
                        key: testimonial.id,
                        class: ["col-12", "col-md-6", "col-lg-4", index % 3 !== 2 ? "res-margin" : ""]
                      }, [
                        createVNode("div", { class: "single-blog testimonial-card" }, [
                          createVNode("div", { class: "blog-content" }, [
                            createVNode("div", { class: "testimonial-card__quote" }, ' "' + toDisplayString(translateField(testimonial.quote)) + '" ', 1),
                            createVNode("div", { class: "testimonial-card__rating" }, [
                              (openBlock(), createBlock(Fragment, null, renderList(5, (star) => {
                                return createVNode("i", {
                                  key: star,
                                  class: [
                                    "fa-star",
                                    star <= getRating(testimonial.rating) ? "fa-solid" : "fa-regular",
                                    "testimonial-card__star"
                                  ]
                                }, null, 2);
                              }), 64))
                            ]),
                            createVNode("div", { class: "testimonial-card__author" }, [
                              createVNode("div", null, [
                                createVNode("h4", { class: "testimonial-card__name" }, toDisplayString(translateField(testimonial.name)), 1),
                                createVNode("span", { class: "testimonial-card__position" }, toDisplayString(translateField(testimonial.position)), 1)
                              ])
                            ])
                          ])
                        ])
                      ], 2);
                    }), 128)) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "col-12"
                    }, [
                      createVNode("div", { class: "text-center py-5" }, [
                        createVNode("h3", { class: "text-muted" }, [
                          createTextVNode(toDisplayString(trans("No testimonials found")) + " ", 1),
                          createVNode("i", { class: "fa fa-times text-danger" })
                        ])
                      ])
                    ]))
                  ]),
                  testimonials.value.last_page > 1 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "row mt-4"
                  }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("ul", { class: "pagination justify-content-center flex-wrap pagination-mobile" }, [
                        createVNode("li", {
                          class: ["px-1", !pagination.value.prev ? "disabled" : ""]
                        }, [
                          pagination.value.prev ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.prev,
                            "aria-label": "Previous",
                            class: "pagination-link"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Previous",
                            class: "pagination-link"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-right" : "fas fa-arrow-left"
                            }, null, 2)
                          ]))
                        ], 2),
                        (openBlock(true), createBlock(Fragment, null, renderList(pagination.value.pages, (link) => {
                          return openBlock(), createBlock("li", {
                            key: link.label,
                            class: ["px-1", link.active ? "active" : ""]
                          }, [
                            createVNode(unref(Link), {
                              href: link.url,
                              class: "pagination-link",
                              "aria-label": trans("Go to page") + " " + link.label,
                              title: trans("Go to page") + " " + link.label
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(link.label), 1)
                              ]),
                              _: 2
                            }, 1032, ["href", "aria-label", "title"])
                          ], 2);
                        }), 128)),
                        createVNode("li", {
                          class: ["px-1", !pagination.value.next ? "disabled" : ""]
                        }, [
                          pagination.value.next ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: pagination.value.next,
                            "aria-label": "Next",
                            class: "pagination-link"
                          }, {
                            default: withCtx(() => [
                              createVNode("i", {
                                class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                              }, null, 2)
                            ]),
                            _: 1
                          }, 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            "aria-label": "Next",
                            class: "pagination-link"
                          }, [
                            createVNode("i", {
                              class: locale.value === "ar" ? "fas fa-arrow-left" : "fas fa-arrow-right"
                            }, null, 2)
                          ]))
                        ], 2)
                      ])
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Testimonial/resources/assets/js/Pages/Index.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const Index = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-be7ea3ef"]]);
const __vite_glob_0_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$6 = {
  __name: "RateUs",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => page.props.translations[key] || key;
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const form = reactive({
      name: "",
      email: "",
      position: "",
      quote: "",
      rating: 0
    });
    const errors = reactive({});
    const isSubmitting = ref(false);
    const successMessage = ref("");
    const setRating = (value) => {
      form.rating = value;
    };
    const validateForm = () => {
      const nextErrors = {};
      if (!form.name || form.name.length < 2) {
        nextErrors.name = trans("Please enter your name.");
      }
      if (form.email) {
        const emailPattern = /^\S+@\S+\.\S+$/;
        if (!emailPattern.test(form.email)) {
          nextErrors.email = trans("Please enter a valid email.");
        }
      }
      if (!form.rating || form.rating < 1) {
        nextErrors.rating = trans("Please select a rating.");
      }
      if (!form.quote || form.quote.length < 5) {
        nextErrors.quote = trans("Please share a short testimonial.");
      }
      return nextErrors;
    };
    const resetForm = () => {
      form.name = "";
      form.email = "";
      form.position = "";
      form.quote = "";
      form.rating = 0;
    };
    const submitForm = async () => {
      successMessage.value = "";
      Object.keys(errors).forEach((key) => {
        delete errors[key];
      });
      const nextErrors = validateForm();
      if (Object.keys(nextErrors).length) {
        Object.assign(errors, nextErrors);
        return;
      }
      isSubmitting.value = true;
      try {
        const payload = new FormData();
        payload.append("name", form.name);
        if (form.email) payload.append("email", form.email);
        if (form.position) payload.append("position", form.position);
        payload.append("quote", form.quote);
        payload.append("rating", String(form.rating));
        const response = await fetch("/api/testimonials/submit", {
          method: "POST",
          headers: {
            Accept: "application/json"
          },
          body: payload
        });
        if (response.status === 422) {
          const data2 = await response.json();
          if (data2 == null ? void 0 : data2.errors) {
            Object.entries(data2.errors).forEach(([key, messages]) => {
              errors[key] = Array.isArray(messages) ? messages[0] : messages;
            });
          }
          return;
        }
        if (!response.ok) {
          errors.form = trans("Something went wrong. Please try again.");
          return;
        }
        const data = await response.json();
        successMessage.value = data.message || trans("Thank you! Your testimonial is pending approval.");
        resetForm();
      } catch (error) {
        errors.form = trans("Something went wrong. Please try again.");
      } finally {
        isSubmitting.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Rate Us"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("Rate Us")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-63776ffb${_scopeId}><div class="container" data-v-63776ffb${_scopeId}><div class="row align-items-center justify-content-between" data-v-63776ffb${_scopeId}><div class="col-12" data-v-63776ffb${_scopeId}><div class="breadcrumb-content text-center" data-v-63776ffb${_scopeId}><h2 class="text-white text-uppercase mb-3" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Rate Us"))}</h2><ol class="breadcrumb d-flex justify-content-center" data-v-63776ffb${_scopeId}><li class="breadcrumb-item" data-v-63776ffb${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "text-uppercase text-white",
              href: _ctx.route("home")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li><li class="breadcrumb-item text-white active" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Rate Us"))}</li></ol></div></div></div></div></section><section class="my-5 ptb-50" data-v-63776ffb${_scopeId}><div class="container" data-v-63776ffb${_scopeId}><div class="row justify-content-center" data-v-63776ffb${_scopeId}><div class="col-lg-12" data-v-63776ffb${_scopeId}><div class="rate-us-card" data-v-63776ffb${_scopeId}><h3 class="rate-us-title wow fadeInLeft animated" data-wow-delay=".3s" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Share your experience"))}</h3><p class="rate-us-subtitle wow fadeInLeft animated" data-wow-delay=".5s" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Your feedback helps us improve our services."))}</p>`);
            if (successMessage.value) {
              _push2(`<div class="alert alert-success mb-4" data-v-63776ffb${_scopeId}>${ssrInterpolate(successMessage.value)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (errors.form) {
              _push2(`<div class="alert alert-danger mb-4" data-v-63776ffb${_scopeId}>${ssrInterpolate(errors.form)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<form class="contact-us__form" data-v-63776ffb${_scopeId}><div class="row" data-v-63776ffb${_scopeId}><div class="col-12 mb-3" data-v-63776ffb${_scopeId}><div class="contact-us__input" data-v-63776ffb${_scopeId}><label class="form-label" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Rating"))} <span class="text-danger" data-v-63776ffb${_scopeId}>*</span></label><div class="rating-input" data-v-63776ffb${_scopeId}><!--[-->`);
            ssrRenderList(5, (star) => {
              _push2(`<button type="button" class="${ssrRenderClass([{ active: star <= form.rating }, "rating-star"])}"${ssrRenderAttr("aria-pressed", star <= form.rating)}${ssrRenderAttr("aria-label", trans("Rate") + " " + star + " " + trans("out of 5 stars"))}${ssrRenderAttr("title", trans("Rate") + " " + star + " " + trans("out of 5 stars"))} data-v-63776ffb${_scopeId}><i class="fas fa-star" aria-hidden="true" data-v-63776ffb${_scopeId}></i></button>`);
            });
            _push2(`<!--]-->`);
            if (form.rating) {
              _push2(`<span class="rating-value" data-v-63776ffb${_scopeId}>${ssrInterpolate(form.rating)}/5</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (errors.rating) {
              _push2(`<div class="text-danger mt-1 small" data-v-63776ffb${_scopeId}>${ssrInterpolate(errors.rating)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-md-6 mb-3" data-v-63776ffb${_scopeId}><div class="contact-us__input" data-v-63776ffb${_scopeId}><label class="form-label" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Name"))} <span class="text-danger" data-v-63776ffb${_scopeId}>*</span></label><input${ssrRenderAttr("value", form.name)} type="text"${ssrRenderAttr("placeholder", trans("Name"))} class="${ssrRenderClass({ error: errors.name })}" required data-v-63776ffb${_scopeId}>`);
            if (errors.name) {
              _push2(`<div class="text-danger mt-1 small" data-v-63776ffb${_scopeId}>${ssrInterpolate(errors.name)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-md-6 mb-3" data-v-63776ffb${_scopeId}><div class="contact-us__input" data-v-63776ffb${_scopeId}><label class="form-label" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Email"))}</label><input${ssrRenderAttr("value", form.email)} type="email"${ssrRenderAttr("placeholder", trans("Email"))} class="${ssrRenderClass({ error: errors.email })}" data-v-63776ffb${_scopeId}>`);
            if (errors.email) {
              _push2(`<div class="text-danger mt-1 small" data-v-63776ffb${_scopeId}>${ssrInterpolate(errors.email)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-md-6 mb-3" data-v-63776ffb${_scopeId}><div class="contact-us__input" data-v-63776ffb${_scopeId}><label class="form-label" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Position / Company"))}</label><input${ssrRenderAttr("value", form.position)} type="text"${ssrRenderAttr("placeholder", trans("Position / Company"))} class="${ssrRenderClass({ error: errors.position })}" data-v-63776ffb${_scopeId}>`);
            if (errors.position) {
              _push2(`<div class="text-danger mt-1 small" data-v-63776ffb${_scopeId}>${ssrInterpolate(errors.position)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="col-12 mb-3" data-v-63776ffb${_scopeId}><div class="contact-us__textarea" data-v-63776ffb${_scopeId}><label class="form-label" data-v-63776ffb${_scopeId}>${ssrInterpolate(trans("Your Testimonial"))} <span class="text-danger" data-v-63776ffb${_scopeId}>*</span></label><textarea rows="4"${ssrRenderAttr("placeholder", trans("Your Testimonial"))} class="${ssrRenderClass({ error: errors.quote })}" required data-v-63776ffb${_scopeId}>${ssrInterpolate(form.quote)}</textarea>`);
            if (errors.quote) {
              _push2(`<div class="text-danger mt-1 small" data-v-63776ffb${_scopeId}>${ssrInterpolate(errors.quote)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div><button type="submit"${ssrIncludeBooleanAttr(isSubmitting.value) ? " disabled" : ""} class="${ssrRenderClass([{ "opacity-50": isSubmitting.value }, "btn btn-primary radius-100 mt-30"])}" data-v-63776ffb${_scopeId}>`);
            if (isSubmitting.value) {
              _push2(`<span data-v-63776ffb${_scopeId}><i class="fas fa-spinner fa-spin me-2" data-v-63776ffb${_scopeId}></i>${ssrInterpolate(trans("Submitting..."))}</span>`);
            } else {
              _push2(`<span data-v-63776ffb${_scopeId}><i class="fas fa-paper-plane me-2" data-v-63776ffb${_scopeId}></i>${ssrInterpolate(trans("Submit"))}</span>`);
            }
            _push2(`</button></form></div></div></div></div></section>`);
          } else {
            return [
              createVNode("section", {
                class: "section breadcrumb-area overlay-dark d-flex align-items-center",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb-content text-center" }, [
                        createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString(trans("Rate Us")), 1),
                        createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                          createVNode("li", { class: "breadcrumb-item" }, [
                            createVNode(unref(Link), {
                              class: "text-uppercase text-white",
                              href: _ctx.route("home")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Home")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ]),
                          createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString(trans("Rate Us")), 1)
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "my-5 ptb-50" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row justify-content-center" }, [
                    createVNode("div", { class: "col-lg-12" }, [
                      createVNode("div", { class: "rate-us-card" }, [
                        createVNode("h3", {
                          class: "rate-us-title wow fadeInLeft animated",
                          "data-wow-delay": ".3s"
                        }, toDisplayString(trans("Share your experience")), 1),
                        createVNode("p", {
                          class: "rate-us-subtitle wow fadeInLeft animated",
                          "data-wow-delay": ".5s"
                        }, toDisplayString(trans("Your feedback helps us improve our services.")), 1),
                        successMessage.value ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "alert alert-success mb-4"
                        }, toDisplayString(successMessage.value), 1)) : createCommentVNode("", true),
                        errors.form ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "alert alert-danger mb-4"
                        }, toDisplayString(errors.form), 1)) : createCommentVNode("", true),
                        createVNode("form", {
                          onSubmit: withModifiers(submitForm, ["prevent"]),
                          class: "contact-us__form"
                        }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-12 mb-3" }, [
                              createVNode("div", { class: "contact-us__input" }, [
                                createVNode("label", { class: "form-label" }, [
                                  createTextVNode(toDisplayString(trans("Rating")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                createVNode("div", { class: "rating-input" }, [
                                  (openBlock(), createBlock(Fragment, null, renderList(5, (star) => {
                                    return createVNode("button", {
                                      key: star,
                                      type: "button",
                                      class: ["rating-star", { active: star <= form.rating }],
                                      "aria-pressed": star <= form.rating,
                                      "aria-label": trans("Rate") + " " + star + " " + trans("out of 5 stars"),
                                      title: trans("Rate") + " " + star + " " + trans("out of 5 stars"),
                                      onClick: ($event) => setRating(star)
                                    }, [
                                      createVNode("i", {
                                        class: "fas fa-star",
                                        "aria-hidden": "true"
                                      })
                                    ], 10, ["aria-pressed", "aria-label", "title", "onClick"]);
                                  }), 64)),
                                  form.rating ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    class: "rating-value"
                                  }, toDisplayString(form.rating) + "/5", 1)) : createCommentVNode("", true)
                                ]),
                                errors.rating ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-danger mt-1 small"
                                }, toDisplayString(errors.rating), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-md-6 mb-3" }, [
                              createVNode("div", { class: "contact-us__input" }, [
                                createVNode("label", { class: "form-label" }, [
                                  createTextVNode(toDisplayString(trans("Name")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => form.name = $event,
                                  type: "text",
                                  placeholder: trans("Name"),
                                  class: { error: errors.name },
                                  required: ""
                                }, null, 10, ["onUpdate:modelValue", "placeholder"]), [
                                  [
                                    vModelText,
                                    form.name,
                                    void 0,
                                    { trim: true }
                                  ]
                                ]),
                                errors.name ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-danger mt-1 small"
                                }, toDisplayString(errors.name), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-md-6 mb-3" }, [
                              createVNode("div", { class: "contact-us__input" }, [
                                createVNode("label", { class: "form-label" }, toDisplayString(trans("Email")), 1),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => form.email = $event,
                                  type: "email",
                                  placeholder: trans("Email"),
                                  class: { error: errors.email }
                                }, null, 10, ["onUpdate:modelValue", "placeholder"]), [
                                  [
                                    vModelText,
                                    form.email,
                                    void 0,
                                    { trim: true }
                                  ]
                                ]),
                                errors.email ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-danger mt-1 small"
                                }, toDisplayString(errors.email), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-md-6 mb-3" }, [
                              createVNode("div", { class: "contact-us__input" }, [
                                createVNode("label", { class: "form-label" }, toDisplayString(trans("Position / Company")), 1),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => form.position = $event,
                                  type: "text",
                                  placeholder: trans("Position / Company"),
                                  class: { error: errors.position }
                                }, null, 10, ["onUpdate:modelValue", "placeholder"]), [
                                  [
                                    vModelText,
                                    form.position,
                                    void 0,
                                    { trim: true }
                                  ]
                                ]),
                                errors.position ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-danger mt-1 small"
                                }, toDisplayString(errors.position), 1)) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-12 mb-3" }, [
                              createVNode("div", { class: "contact-us__textarea" }, [
                                createVNode("label", { class: "form-label" }, [
                                  createTextVNode(toDisplayString(trans("Your Testimonial")) + " ", 1),
                                  createVNode("span", { class: "text-danger" }, "*")
                                ]),
                                withDirectives(createVNode("textarea", {
                                  "onUpdate:modelValue": ($event) => form.quote = $event,
                                  rows: "4",
                                  placeholder: trans("Your Testimonial"),
                                  class: { error: errors.quote },
                                  required: ""
                                }, null, 10, ["onUpdate:modelValue", "placeholder"]), [
                                  [
                                    vModelText,
                                    form.quote,
                                    void 0,
                                    { trim: true }
                                  ]
                                ]),
                                errors.quote ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-danger mt-1 small"
                                }, toDisplayString(errors.quote), 1)) : createCommentVNode("", true)
                              ])
                            ])
                          ]),
                          createVNode("button", {
                            type: "submit",
                            class: ["btn btn-primary radius-100 mt-30", { "opacity-50": isSubmitting.value }],
                            disabled: isSubmitting.value
                          }, [
                            isSubmitting.value ? (openBlock(), createBlock("span", { key: 0 }, [
                              createVNode("i", { class: "fas fa-spinner fa-spin me-2" }),
                              createTextVNode(toDisplayString(trans("Submitting...")), 1)
                            ])) : (openBlock(), createBlock("span", { key: 1 }, [
                              createVNode("i", { class: "fas fa-paper-plane me-2" }),
                              createTextVNode(toDisplayString(trans("Submit")), 1)
                            ]))
                          ], 10, ["disabled"])
                        ], 32)
                      ])
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/Testimonial/resources/assets/js/Pages/RateUs.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const RateUs = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-63776ffb"]]);
const __vite_glob_0_14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: RateUs
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$5 = {
  components: {
    AppLayout: _sfc_main$p,
    Link,
    Head
  },
  props: {
    errors: Object
  },
  setup() {
    const page = usePage();
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const trans = (key) => {
      var _a;
      try {
        return ((_a = page.props.translations) == null ? void 0 : _a[key]) || key;
      } catch (e) {
        return key;
      }
    };
    const form = useForm({
      email: ""
    });
    return { form, seo, trans, breadcrumbStyle };
  }
};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Head = resolveComponent("Head");
  const _component_app_layout = resolveComponent("app-layout");
  const _component_Link = resolveComponent("Link");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(_component_Head, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<title${_scopeId}>${ssrInterpolate($setup.trans("Forgot Password"))} | ${ssrInterpolate($setup.seo.website_name)}</title>`);
      } else {
        return [
          createVNode("title", null, toDisplayString($setup.trans("Forgot Password")) + " | " + toDisplayString($setup.seo.website_name), 1)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_app_layout, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle($setup.breadcrumbStyle)}"${_scopeId}><div class="container"${_scopeId}><div class="row align-items-center justify-content-between"${_scopeId}><div class="col-12"${_scopeId}><div class="breadcrumb-content text-center"${_scopeId}><h2 class="text-white text-uppercase mb-3"${_scopeId}>${ssrInterpolate($setup.trans("Forgot Password"))}</h2><ol class="breadcrumb d-flex justify-content-center"${_scopeId}><li class="breadcrumb-item"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          class: "text-uppercase text-white",
          href: _ctx.route("home")
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Home"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Home")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</li><li class="breadcrumb-item text-white active"${_scopeId}>${ssrInterpolate($setup.trans("Forgot Password"))}</li></ol></div></div></div></div></section><section class="contact-area ptb_100"${_scopeId}><div class="container"${_scopeId}><div class="row justify-content-center"${_scopeId}><div class="col-12 col-lg-8"${_scopeId}><div class="contact-box text-center"${_scopeId}><div class="section-heading text-center mb-4"${_scopeId}><h2${_scopeId}>${ssrInterpolate($setup.trans("Reset Your Password"))}</h2><p class="mt-3"${_scopeId}>${ssrInterpolate($setup.trans("Enter your email address and we'll send you a link to reset your password"))}</p></div><form${_scopeId}><div class="form-group text-left"${_scopeId}><label for="email"${_scopeId}>${ssrInterpolate($setup.trans("Email"))} <span class="text-danger"${_scopeId}>*</span></label><input id="email"${ssrRenderAttr("value", $setup.form.email)} autofocus name="email" type="email"${ssrRenderAttr("placeholder", $setup.trans("Email"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.email }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.email) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.email)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div><button type="submit"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} class="${ssrRenderClass([{ "opacity-50": $setup.form.processing }, "btn btn-bordered btn-block mt-3"])}"${_scopeId}>`);
        if ($setup.form.processing) {
          _push2(`<span${_scopeId}><i class="fas fa-spinner fa-spin mr-2"${_scopeId}></i>${ssrInterpolate($setup.trans("Sending..."))}</span>`);
        } else {
          _push2(`<span${_scopeId}><i class="fas fa-envelope mr-2"${_scopeId}></i>${ssrInterpolate($setup.trans("Send Email Verification"))}</span>`);
        }
        _push2(`</button><div class="mt-3"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          href: _ctx.route("login"),
          class: "service-btn"
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Back to Login"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Back to Login")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div></form></div></div></div></div></section>`);
      } else {
        return [
          createVNode("section", {
            class: "section breadcrumb-area overlay-dark d-flex align-items-center",
            style: $setup.breadcrumbStyle
          }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row align-items-center justify-content-between" }, [
                createVNode("div", { class: "col-12" }, [
                  createVNode("div", { class: "breadcrumb-content text-center" }, [
                    createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString($setup.trans("Forgot Password")), 1),
                    createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                      createVNode("li", { class: "breadcrumb-item" }, [
                        createVNode(_component_Link, {
                          class: "text-uppercase text-white",
                          href: _ctx.route("home")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString($setup.trans("Home")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ]),
                      createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString($setup.trans("Forgot Password")), 1)
                    ])
                  ])
                ])
              ])
            ])
          ], 4),
          createVNode("section", { class: "contact-area ptb_100" }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row justify-content-center" }, [
                createVNode("div", { class: "col-12 col-lg-8" }, [
                  createVNode("div", { class: "contact-box text-center" }, [
                    createVNode("div", { class: "section-heading text-center mb-4" }, [
                      createVNode("h2", null, toDisplayString($setup.trans("Reset Your Password")), 1),
                      createVNode("p", { class: "mt-3" }, toDisplayString($setup.trans("Enter your email address and we'll send you a link to reset your password")), 1)
                    ]),
                    createVNode("form", {
                      onSubmit: withModifiers(($event) => $setup.form.post(_ctx.route("password.email")), ["prevent"])
                    }, [
                      createVNode("div", { class: "form-group text-left" }, [
                        createVNode("label", { for: "email" }, [
                          createTextVNode(toDisplayString($setup.trans("Email")) + " ", 1),
                          createVNode("span", { class: "text-danger" }, "*")
                        ]),
                        withDirectives(createVNode("input", {
                          id: "email",
                          "onUpdate:modelValue": ($event) => $setup.form.email = $event,
                          autofocus: "",
                          name: "email",
                          type: "email",
                          class: ["form-control", { "is-invalid": $props.errors.email }],
                          placeholder: $setup.trans("Email"),
                          disabled: $setup.form.processing,
                          required: ""
                        }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                          [vModelText, $setup.form.email]
                        ]),
                        $props.errors.email ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "invalid-feedback d-block"
                        }, toDisplayString($props.errors.email), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("button", {
                        type: "submit",
                        class: ["btn btn-bordered btn-block mt-3", { "opacity-50": $setup.form.processing }],
                        disabled: $setup.form.processing
                      }, [
                        $setup.form.processing ? (openBlock(), createBlock("span", { key: 0 }, [
                          createVNode("i", { class: "fas fa-spinner fa-spin mr-2" }),
                          createTextVNode(toDisplayString($setup.trans("Sending...")), 1)
                        ])) : (openBlock(), createBlock("span", { key: 1 }, [
                          createVNode("i", { class: "fas fa-envelope mr-2" }),
                          createTextVNode(toDisplayString($setup.trans("Send Email Verification")), 1)
                        ]))
                      ], 10, ["disabled"]),
                      createVNode("div", { class: "mt-3" }, [
                        createVNode(_component_Link, {
                          href: _ctx.route("login"),
                          class: "service-btn"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString($setup.trans("Back to Login")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])
                    ], 40, ["onSubmit"])
                  ])
                ])
              ])
            ])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/User/resources/assets/js/Pages/Auth/ForgotPassword.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const ForgotPassword = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["ssrRender", _sfc_ssrRender$3]]);
const __vite_glob_0_15 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ForgotPassword
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$4 = {
  components: {
    AppLayout: _sfc_main$p,
    Link,
    Head
  },
  props: {
    errors: Object
  },
  setup() {
    const page = usePage();
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const trans = (key) => {
      var _a;
      try {
        return ((_a = page.props.translations) == null ? void 0 : _a[key]) || key;
      } catch (e) {
        return key;
      }
    };
    const form = useForm({
      email: "",
      password: "",
      remember: false
    });
    return { form, seo, trans, breadcrumbStyle };
  }
};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Head = resolveComponent("Head");
  const _component_app_layout = resolveComponent("app-layout");
  const _component_Link = resolveComponent("Link");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(_component_Head, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<title${_scopeId}>${ssrInterpolate($setup.trans("Login"))} | ${ssrInterpolate($setup.seo.website_name)}</title>`);
      } else {
        return [
          createVNode("title", null, toDisplayString($setup.trans("Login")) + " | " + toDisplayString($setup.seo.website_name), 1)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_app_layout, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle($setup.breadcrumbStyle)}"${_scopeId}><div class="container"${_scopeId}><div class="row align-items-center justify-content-between"${_scopeId}><div class="col-12"${_scopeId}><div class="breadcrumb-content text-center"${_scopeId}><h2 class="text-white text-uppercase mb-3"${_scopeId}>${ssrInterpolate($setup.trans("Login"))}</h2><ol class="breadcrumb d-flex justify-content-center"${_scopeId}><li class="breadcrumb-item"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          class: "text-uppercase text-white",
          href: _ctx.route("home")
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Home"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Home")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</li><li class="breadcrumb-item text-white active"${_scopeId}>${ssrInterpolate($setup.trans("Login"))}</li></ol></div></div></div></div></section><section class="contact-area ptb_100"${_scopeId}><div class="container"${_scopeId}><div class="row justify-content-center"${_scopeId}><div class="col-12 col-lg-8"${_scopeId}><div class="contact-box text-center"${_scopeId}><div class="section-heading text-center mb-4"${_scopeId}><h2${_scopeId}>${ssrInterpolate($setup.trans("Sign In to Your Account"))}</h2><p class="mt-3"${_scopeId}>${ssrInterpolate($setup.trans("Enter your credentials to access your account"))}</p></div><form${_scopeId}><div class="form-group text-left"${_scopeId}><label for="email"${_scopeId}>${ssrInterpolate($setup.trans("Email"))} <span class="text-danger"${_scopeId}>*</span></label><input id="email"${ssrRenderAttr("value", $setup.form.email)} autofocus name="email" type="email"${ssrRenderAttr("placeholder", $setup.trans("Email"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.email }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.email) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.email)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div><div class="form-group text-left"${_scopeId}><label for="password"${_scopeId}>${ssrInterpolate($setup.trans("Password"))} <span class="text-danger"${_scopeId}>*</span></label><input id="password"${ssrRenderAttr("value", $setup.form.password)} name="password" type="password"${ssrRenderAttr("placeholder", $setup.trans("Password"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.password }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.password) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.password)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div><div class="form-group text-left"${_scopeId}><div class=""${_scopeId}><input id="remember"${ssrIncludeBooleanAttr(Array.isArray($setup.form.remember) ? ssrLooseContain($setup.form.remember, null) : $setup.form.remember) ? " checked" : ""} class="mx-1" type="checkbox"${_scopeId}><label class="" for="remember"${_scopeId}>${ssrInterpolate($setup.trans("Remember Me"))}</label></div></div><button type="submit"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} class="${ssrRenderClass([{ "opacity-50": $setup.form.processing }, "btn btn-bordered btn-block mt-3"])}"${ssrRenderAttr("aria-label", $setup.trans("Sign In"))}${ssrRenderAttr("title", $setup.trans("Sign In"))}${_scopeId}>`);
        if ($setup.form.processing) {
          _push2(`<span${_scopeId}><i class="fas fa-spinner fa-spin mr-2" aria-hidden="true"${_scopeId}></i>${ssrInterpolate($setup.trans("Signing In..."))}</span>`);
        } else {
          _push2(`<span${_scopeId}><i class="fas fa-sign-in-alt mr-2" aria-hidden="true"${_scopeId}></i>${ssrInterpolate($setup.trans("Sign In"))}</span>`);
        }
        _push2(`</button><div class="mt-3"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          href: _ctx.route("password.request"),
          class: "service-btn"
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Forgot Password"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Forgot Password")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`<span class="mx-2"${_scopeId}>|</span>`);
        _push2(ssrRenderComponent(_component_Link, {
          href: _ctx.route("register"),
          class: "service-btn"
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("I Don't Have Account!"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("I Don't Have Account!")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div></form></div></div></div></div></section>`);
      } else {
        return [
          createVNode("section", {
            class: "section breadcrumb-area overlay-dark d-flex align-items-center",
            style: $setup.breadcrumbStyle
          }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row align-items-center justify-content-between" }, [
                createVNode("div", { class: "col-12" }, [
                  createVNode("div", { class: "breadcrumb-content text-center" }, [
                    createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString($setup.trans("Login")), 1),
                    createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                      createVNode("li", { class: "breadcrumb-item" }, [
                        createVNode(_component_Link, {
                          class: "text-uppercase text-white",
                          href: _ctx.route("home")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString($setup.trans("Home")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ]),
                      createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString($setup.trans("Login")), 1)
                    ])
                  ])
                ])
              ])
            ])
          ], 4),
          createVNode("section", { class: "contact-area ptb_100" }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row justify-content-center" }, [
                createVNode("div", { class: "col-12 col-lg-8" }, [
                  createVNode("div", { class: "contact-box text-center" }, [
                    createVNode("div", { class: "section-heading text-center mb-4" }, [
                      createVNode("h2", null, toDisplayString($setup.trans("Sign In to Your Account")), 1),
                      createVNode("p", { class: "mt-3" }, toDisplayString($setup.trans("Enter your credentials to access your account")), 1)
                    ]),
                    createVNode("form", {
                      onSubmit: withModifiers(($event) => $setup.form.post(_ctx.route("login")), ["prevent"])
                    }, [
                      createVNode("div", { class: "form-group text-left" }, [
                        createVNode("label", { for: "email" }, [
                          createTextVNode(toDisplayString($setup.trans("Email")) + " ", 1),
                          createVNode("span", { class: "text-danger" }, "*")
                        ]),
                        withDirectives(createVNode("input", {
                          id: "email",
                          "onUpdate:modelValue": ($event) => $setup.form.email = $event,
                          autofocus: "",
                          name: "email",
                          type: "email",
                          class: ["form-control", { "is-invalid": $props.errors.email }],
                          placeholder: $setup.trans("Email"),
                          disabled: $setup.form.processing,
                          required: ""
                        }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                          [vModelText, $setup.form.email]
                        ]),
                        $props.errors.email ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "invalid-feedback d-block"
                        }, toDisplayString($props.errors.email), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-group text-left" }, [
                        createVNode("label", { for: "password" }, [
                          createTextVNode(toDisplayString($setup.trans("Password")) + " ", 1),
                          createVNode("span", { class: "text-danger" }, "*")
                        ]),
                        withDirectives(createVNode("input", {
                          id: "password",
                          "onUpdate:modelValue": ($event) => $setup.form.password = $event,
                          name: "password",
                          type: "password",
                          class: ["form-control", { "is-invalid": $props.errors.password }],
                          placeholder: $setup.trans("Password"),
                          disabled: $setup.form.processing,
                          required: ""
                        }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                          [vModelText, $setup.form.password]
                        ]),
                        $props.errors.password ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "invalid-feedback d-block"
                        }, toDisplayString($props.errors.password), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-group text-left" }, [
                        createVNode("div", { class: "" }, [
                          withDirectives(createVNode("input", {
                            id: "remember",
                            "onUpdate:modelValue": ($event) => $setup.form.remember = $event,
                            class: "mx-1",
                            type: "checkbox"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelCheckbox, $setup.form.remember]
                          ]),
                          createVNode("label", {
                            class: "",
                            for: "remember"
                          }, toDisplayString($setup.trans("Remember Me")), 1)
                        ])
                      ]),
                      createVNode("button", {
                        type: "submit",
                        class: ["btn btn-bordered btn-block mt-3", { "opacity-50": $setup.form.processing }],
                        disabled: $setup.form.processing,
                        "aria-label": $setup.trans("Sign In"),
                        title: $setup.trans("Sign In")
                      }, [
                        $setup.form.processing ? (openBlock(), createBlock("span", { key: 0 }, [
                          createVNode("i", {
                            class: "fas fa-spinner fa-spin mr-2",
                            "aria-hidden": "true"
                          }),
                          createTextVNode(toDisplayString($setup.trans("Signing In...")), 1)
                        ])) : (openBlock(), createBlock("span", { key: 1 }, [
                          createVNode("i", {
                            class: "fas fa-sign-in-alt mr-2",
                            "aria-hidden": "true"
                          }),
                          createTextVNode(toDisplayString($setup.trans("Sign In")), 1)
                        ]))
                      ], 10, ["disabled", "aria-label", "title"]),
                      createVNode("div", { class: "mt-3" }, [
                        createVNode(_component_Link, {
                          href: _ctx.route("password.request"),
                          class: "service-btn"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString($setup.trans("Forgot Password")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode("span", { class: "mx-2" }, "|"),
                        createVNode(_component_Link, {
                          href: _ctx.route("register"),
                          class: "service-btn"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString($setup.trans("I Don't Have Account!")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])
                    ], 40, ["onSubmit"])
                  ])
                ])
              ])
            ])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/User/resources/assets/js/Pages/Auth/Login.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const Login = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["ssrRender", _sfc_ssrRender$2]]);
const __vite_glob_0_16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Login
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$3 = {
  components: {
    AppLayout: _sfc_main$p,
    Link,
    Head
  },
  props: {
    errors: Object
  },
  setup() {
    const page = usePage();
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const trans = (key) => {
      var _a;
      try {
        return ((_a = page.props.translations) == null ? void 0 : _a[key]) || key;
      } catch (e) {
        return key;
      }
    };
    const form = useForm({
      name: "",
      email: "",
      mobile: "",
      password: "",
      password_confirmation: ""
    });
    return { form, seo, trans, breadcrumbStyle };
  }
};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Head = resolveComponent("Head");
  const _component_app_layout = resolveComponent("app-layout");
  const _component_Link = resolveComponent("Link");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(_component_Head, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<title${_scopeId}>${ssrInterpolate($setup.trans("Register"))} | ${ssrInterpolate($setup.seo.website_name)}</title>`);
      } else {
        return [
          createVNode("title", null, toDisplayString($setup.trans("Register")) + " | " + toDisplayString($setup.seo.website_name), 1)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_app_layout, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle($setup.breadcrumbStyle)}"${_scopeId}><div class="container"${_scopeId}><div class="row align-items-center justify-content-between"${_scopeId}><div class="col-12"${_scopeId}><div class="breadcrumb-content text-center"${_scopeId}><h2 class="text-white text-uppercase mb-3"${_scopeId}>${ssrInterpolate($setup.trans("Register"))}</h2><ol class="breadcrumb d-flex justify-content-center"${_scopeId}><li class="breadcrumb-item"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          class: "text-uppercase text-white",
          href: _ctx.route("home")
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Home"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Home")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</li><li class="breadcrumb-item text-white active"${_scopeId}>${ssrInterpolate($setup.trans("Register"))}</li></ol></div></div></div></div></section><section class="contact-area ptb_100"${_scopeId}><div class="container"${_scopeId}><div class="row justify-content-center"${_scopeId}><div class="col-12 col-lg-8"${_scopeId}><div class="contact-box text-center"${_scopeId}><div class="section-heading text-center mb-4"${_scopeId}><h2${_scopeId}>${ssrInterpolate($setup.trans("Create A New Account"))}</h2><p class="mt-3"${_scopeId}>${ssrInterpolate($setup.trans("Fill out the form below to create your account"))}</p></div><form${_scopeId}><div class="row"${_scopeId}><div class="col-sm-6"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="name"${_scopeId}>${ssrInterpolate($setup.trans("Name"))} <span class="text-danger"${_scopeId}>*</span></label><input id="name"${ssrRenderAttr("value", $setup.form.name)} autofocus name="name" type="text"${ssrRenderAttr("placeholder", $setup.trans("Name"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.name }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.name) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.name)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-sm-6"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="email"${_scopeId}>${ssrInterpolate($setup.trans("Email"))} <span class="text-danger"${_scopeId}>*</span></label><input id="email"${ssrRenderAttr("value", $setup.form.email)} name="email" type="email"${ssrRenderAttr("placeholder", $setup.trans("Email"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.email }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.email) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.email)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-sm-6"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="mobile"${_scopeId}>${ssrInterpolate($setup.trans("Mobile"))} <span class="text-danger"${_scopeId}>*</span></label><input id="mobile"${ssrRenderAttr("value", $setup.form.mobile)} name="mobile" type="text"${ssrRenderAttr("placeholder", $setup.trans("Mobile"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.mobile }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.mobile) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.mobile)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-sm-6"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="password"${_scopeId}>${ssrInterpolate($setup.trans("Password"))} <span class="text-danger"${_scopeId}>*</span></label><input id="password"${ssrRenderAttr("value", $setup.form.password)} name="password" type="password"${ssrRenderAttr("placeholder", $setup.trans("Password"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.password }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.password) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.password)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-sm-6"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="password_confirmation"${_scopeId}>${ssrInterpolate($setup.trans("Confirm Password"))} <span class="text-danger"${_scopeId}>*</span></label><input id="password_confirmation"${ssrRenderAttr("value", $setup.form.password_confirmation)} name="password_confirmation" type="password"${ssrRenderAttr("placeholder", $setup.trans("Confirm Password"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.password_confirmation }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.password_confirmation) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.password_confirmation)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-12"${_scopeId}><button type="submit"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} class="${ssrRenderClass([{ "opacity-50": $setup.form.processing }, "btn btn-bordered btn-block mt-3"])}"${_scopeId}>`);
        if ($setup.form.processing) {
          _push2(`<span${_scopeId}><i class="fas fa-spinner fa-spin mr-2"${_scopeId}></i>${ssrInterpolate($setup.trans("Registering..."))}</span>`);
        } else {
          _push2(`<span${_scopeId}><i class="fas fa-user-plus mr-2"${_scopeId}></i>${ssrInterpolate($setup.trans("Register"))}</span>`);
        }
        _push2(`</button></div><div class="col-12 mt-3 text-center"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          href: _ctx.route("login"),
          class: "service-btn"
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Already Have An Account?"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Already Have An Account?")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div></div></form></div></div></div></div></section>`);
      } else {
        return [
          createVNode("section", {
            class: "section breadcrumb-area overlay-dark d-flex align-items-center",
            style: $setup.breadcrumbStyle
          }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row align-items-center justify-content-between" }, [
                createVNode("div", { class: "col-12" }, [
                  createVNode("div", { class: "breadcrumb-content text-center" }, [
                    createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString($setup.trans("Register")), 1),
                    createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                      createVNode("li", { class: "breadcrumb-item" }, [
                        createVNode(_component_Link, {
                          class: "text-uppercase text-white",
                          href: _ctx.route("home")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString($setup.trans("Home")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ]),
                      createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString($setup.trans("Register")), 1)
                    ])
                  ])
                ])
              ])
            ])
          ], 4),
          createVNode("section", { class: "contact-area ptb_100" }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row justify-content-center" }, [
                createVNode("div", { class: "col-12 col-lg-8" }, [
                  createVNode("div", { class: "contact-box text-center" }, [
                    createVNode("div", { class: "section-heading text-center mb-4" }, [
                      createVNode("h2", null, toDisplayString($setup.trans("Create A New Account")), 1),
                      createVNode("p", { class: "mt-3" }, toDisplayString($setup.trans("Fill out the form below to create your account")), 1)
                    ]),
                    createVNode("form", {
                      onSubmit: withModifiers(($event) => $setup.form.post(_ctx.route("register")), ["prevent"])
                    }, [
                      createVNode("div", { class: "row" }, [
                        createVNode("div", { class: "col-sm-6" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "name" }, [
                              createTextVNode(toDisplayString($setup.trans("Name")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "name",
                              "onUpdate:modelValue": ($event) => $setup.form.name = $event,
                              autofocus: "",
                              name: "name",
                              type: "text",
                              class: ["form-control", { "is-invalid": $props.errors.name }],
                              placeholder: $setup.trans("Name"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.name]
                            ]),
                            $props.errors.name ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.name), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-6" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "email" }, [
                              createTextVNode(toDisplayString($setup.trans("Email")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "email",
                              "onUpdate:modelValue": ($event) => $setup.form.email = $event,
                              name: "email",
                              type: "email",
                              class: ["form-control", { "is-invalid": $props.errors.email }],
                              placeholder: $setup.trans("Email"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.email]
                            ]),
                            $props.errors.email ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.email), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-6" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "mobile" }, [
                              createTextVNode(toDisplayString($setup.trans("Mobile")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "mobile",
                              "onUpdate:modelValue": ($event) => $setup.form.mobile = $event,
                              name: "mobile",
                              type: "text",
                              class: ["form-control", { "is-invalid": $props.errors.mobile }],
                              placeholder: $setup.trans("Mobile"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.mobile]
                            ]),
                            $props.errors.mobile ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.mobile), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-6" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "password" }, [
                              createTextVNode(toDisplayString($setup.trans("Password")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "password",
                              "onUpdate:modelValue": ($event) => $setup.form.password = $event,
                              name: "password",
                              type: "password",
                              class: ["form-control", { "is-invalid": $props.errors.password }],
                              placeholder: $setup.trans("Password"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.password]
                            ]),
                            $props.errors.password ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.password), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-6" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "password_confirmation" }, [
                              createTextVNode(toDisplayString($setup.trans("Confirm Password")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "password_confirmation",
                              "onUpdate:modelValue": ($event) => $setup.form.password_confirmation = $event,
                              name: "password_confirmation",
                              type: "password",
                              class: ["form-control", { "is-invalid": $props.errors.password_confirmation }],
                              placeholder: $setup.trans("Confirm Password"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.password_confirmation]
                            ]),
                            $props.errors.password_confirmation ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.password_confirmation), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-12" }, [
                          createVNode("button", {
                            type: "submit",
                            class: ["btn btn-bordered btn-block mt-3", { "opacity-50": $setup.form.processing }],
                            disabled: $setup.form.processing
                          }, [
                            $setup.form.processing ? (openBlock(), createBlock("span", { key: 0 }, [
                              createVNode("i", { class: "fas fa-spinner fa-spin mr-2" }),
                              createTextVNode(toDisplayString($setup.trans("Registering...")), 1)
                            ])) : (openBlock(), createBlock("span", { key: 1 }, [
                              createVNode("i", { class: "fas fa-user-plus mr-2" }),
                              createTextVNode(toDisplayString($setup.trans("Register")), 1)
                            ]))
                          ], 10, ["disabled"])
                        ]),
                        createVNode("div", { class: "col-12 mt-3 text-center" }, [
                          createVNode(_component_Link, {
                            href: _ctx.route("login"),
                            class: "service-btn"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString($setup.trans("Already Have An Account?")), 1)
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])
                      ])
                    ], 40, ["onSubmit"])
                  ])
                ])
              ])
            ])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/User/resources/assets/js/Pages/Auth/Register.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const Register = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["ssrRender", _sfc_ssrRender$1]]);
const __vite_glob_0_17 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Register
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$2 = {
  components: {
    AppLayout: _sfc_main$p,
    Link,
    Head
  },
  props: {
    errors: Object
  },
  setup() {
    const page = usePage();
    const seo = computed(() => page.props.seo);
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const trans = (key) => {
      var _a;
      try {
        return ((_a = page.props.translations) == null ? void 0 : _a[key]) || key;
      } catch (e) {
        return key;
      }
    };
    const params = new URLSearchParams(window.location.search);
    const form = useForm({
      email: "",
      password: "",
      remember: false,
      token: params.get("token") || ""
    });
    return { form, seo, trans, breadcrumbStyle };
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Head = resolveComponent("Head");
  const _component_app_layout = resolveComponent("app-layout");
  const _component_Link = resolveComponent("Link");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(_component_Head, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<title${_scopeId}>${ssrInterpolate($setup.trans("Reset Password"))} | ${ssrInterpolate($setup.seo.website_name)}</title>`);
      } else {
        return [
          createVNode("title", null, toDisplayString($setup.trans("Reset Password")) + " | " + toDisplayString($setup.seo.website_name), 1)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_app_layout, null, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<section class="section breadcrumb-area overlay-dark d-flex align-items-center" style="${ssrRenderStyle($setup.breadcrumbStyle)}"${_scopeId}><div class="container"${_scopeId}><div class="row align-items-center justify-content-between"${_scopeId}><div class="col-12"${_scopeId}><div class="breadcrumb-content text-center"${_scopeId}><h2 class="text-white text-uppercase mb-3"${_scopeId}>${ssrInterpolate($setup.trans("Reset Password"))}</h2><ol class="breadcrumb d-flex justify-content-center"${_scopeId}><li class="breadcrumb-item"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          class: "text-uppercase text-white",
          href: _ctx.route("home")
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Home"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Home")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</li><li class="breadcrumb-item text-white active"${_scopeId}>${ssrInterpolate($setup.trans("Reset Password"))}</li></ol></div></div></div></div></section><section class="contact-area ptb_100"${_scopeId}><div class="container"${_scopeId}><div class="row justify-content-center"${_scopeId}><div class="col-12 col-lg-8"${_scopeId}><div class="contact-box text-center"${_scopeId}><div class="section-heading text-center mb-4"${_scopeId}><h2${_scopeId}>${ssrInterpolate($setup.trans("Set New Password"))}</h2><p class="mt-3"${_scopeId}>${ssrInterpolate($setup.trans("Enter your email and new password to reset your account"))}</p></div><form${_scopeId}><input${ssrRenderAttr("value", $setup.form.token)} name="token" type="hidden"${_scopeId}><div class="row"${_scopeId}><div class="col-12"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="email"${_scopeId}>${ssrInterpolate($setup.trans("Email"))} <span class="text-danger"${_scopeId}>*</span></label><input id="email"${ssrRenderAttr("value", $setup.form.email)} autofocus name="email" type="email"${ssrRenderAttr("placeholder", $setup.trans("Email"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.email }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.email) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.email)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-sm-6"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="password"${_scopeId}>${ssrInterpolate($setup.trans("Password"))} <span class="text-danger"${_scopeId}>*</span></label><input id="password"${ssrRenderAttr("value", $setup.form.password)} name="password" type="password"${ssrRenderAttr("placeholder", $setup.trans("Password"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.password }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.password) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.password)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-sm-6"${_scopeId}><div class="form-group text-left"${_scopeId}><label for="password_confirmation"${_scopeId}>${ssrInterpolate($setup.trans("Confirm Password"))} <span class="text-danger"${_scopeId}>*</span></label><input id="password_confirmation"${ssrRenderAttr("value", $setup.form.password_confirmation)} name="password_confirmation" type="password"${ssrRenderAttr("placeholder", $setup.trans("Confirm Password"))} class="${ssrRenderClass([{ "is-invalid": $props.errors.password_confirmation }, "form-control"])}"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} required${_scopeId}>`);
        if ($props.errors.password_confirmation) {
          _push2(`<div class="invalid-feedback d-block"${_scopeId}>${ssrInterpolate($props.errors.password_confirmation)}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div></div><div class="col-12"${_scopeId}><button type="submit"${ssrIncludeBooleanAttr($setup.form.processing) ? " disabled" : ""} class="${ssrRenderClass([{ "opacity-50": $setup.form.processing }, "btn btn-bordered btn-block mt-3"])}"${_scopeId}>`);
        if ($setup.form.processing) {
          _push2(`<span${_scopeId}><i class="fas fa-spinner fa-spin mr-2"${_scopeId}></i>${ssrInterpolate($setup.trans("Resetting..."))}</span>`);
        } else {
          _push2(`<span${_scopeId}><i class="fas fa-key mr-2"${_scopeId}></i>${ssrInterpolate($setup.trans("Reset Password"))}</span>`);
        }
        _push2(`</button></div><div class="col-12 mt-3 text-center"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_Link, {
          href: _ctx.route("login"),
          class: "service-btn"
        }, {
          default: withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`${ssrInterpolate($setup.trans("Back to Login"))}`);
            } else {
              return [
                createTextVNode(toDisplayString($setup.trans("Back to Login")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div></div></form></div></div></div></div></section>`);
      } else {
        return [
          createVNode("section", {
            class: "section breadcrumb-area overlay-dark d-flex align-items-center",
            style: $setup.breadcrumbStyle
          }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row align-items-center justify-content-between" }, [
                createVNode("div", { class: "col-12" }, [
                  createVNode("div", { class: "breadcrumb-content text-center" }, [
                    createVNode("h2", { class: "text-white text-uppercase mb-3" }, toDisplayString($setup.trans("Reset Password")), 1),
                    createVNode("ol", { class: "breadcrumb d-flex justify-content-center" }, [
                      createVNode("li", { class: "breadcrumb-item" }, [
                        createVNode(_component_Link, {
                          class: "text-uppercase text-white",
                          href: _ctx.route("home")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString($setup.trans("Home")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ]),
                      createVNode("li", { class: "breadcrumb-item text-white active" }, toDisplayString($setup.trans("Reset Password")), 1)
                    ])
                  ])
                ])
              ])
            ])
          ], 4),
          createVNode("section", { class: "contact-area ptb_100" }, [
            createVNode("div", { class: "container" }, [
              createVNode("div", { class: "row justify-content-center" }, [
                createVNode("div", { class: "col-12 col-lg-8" }, [
                  createVNode("div", { class: "contact-box text-center" }, [
                    createVNode("div", { class: "section-heading text-center mb-4" }, [
                      createVNode("h2", null, toDisplayString($setup.trans("Set New Password")), 1),
                      createVNode("p", { class: "mt-3" }, toDisplayString($setup.trans("Enter your email and new password to reset your account")), 1)
                    ]),
                    createVNode("form", {
                      onSubmit: withModifiers(($event) => $setup.form.post(_ctx.route("password.update")), ["prevent"])
                    }, [
                      createVNode("input", {
                        value: $setup.form.token,
                        name: "token",
                        type: "hidden"
                      }, null, 8, ["value"]),
                      createVNode("div", { class: "row" }, [
                        createVNode("div", { class: "col-12" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "email" }, [
                              createTextVNode(toDisplayString($setup.trans("Email")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "email",
                              "onUpdate:modelValue": ($event) => $setup.form.email = $event,
                              autofocus: "",
                              name: "email",
                              type: "email",
                              class: ["form-control", { "is-invalid": $props.errors.email }],
                              placeholder: $setup.trans("Email"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.email]
                            ]),
                            $props.errors.email ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.email), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-6" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "password" }, [
                              createTextVNode(toDisplayString($setup.trans("Password")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "password",
                              "onUpdate:modelValue": ($event) => $setup.form.password = $event,
                              name: "password",
                              type: "password",
                              class: ["form-control", { "is-invalid": $props.errors.password }],
                              placeholder: $setup.trans("Password"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.password]
                            ]),
                            $props.errors.password ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.password), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-6" }, [
                          createVNode("div", { class: "form-group text-left" }, [
                            createVNode("label", { for: "password_confirmation" }, [
                              createTextVNode(toDisplayString($setup.trans("Confirm Password")) + " ", 1),
                              createVNode("span", { class: "text-danger" }, "*")
                            ]),
                            withDirectives(createVNode("input", {
                              id: "password_confirmation",
                              "onUpdate:modelValue": ($event) => $setup.form.password_confirmation = $event,
                              name: "password_confirmation",
                              type: "password",
                              class: ["form-control", { "is-invalid": $props.errors.password_confirmation }],
                              placeholder: $setup.trans("Confirm Password"),
                              disabled: $setup.form.processing,
                              required: ""
                            }, null, 10, ["onUpdate:modelValue", "placeholder", "disabled"]), [
                              [vModelText, $setup.form.password_confirmation]
                            ]),
                            $props.errors.password_confirmation ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "invalid-feedback d-block"
                            }, toDisplayString($props.errors.password_confirmation), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "col-12" }, [
                          createVNode("button", {
                            type: "submit",
                            class: ["btn btn-bordered btn-block mt-3", { "opacity-50": $setup.form.processing }],
                            disabled: $setup.form.processing
                          }, [
                            $setup.form.processing ? (openBlock(), createBlock("span", { key: 0 }, [
                              createVNode("i", { class: "fas fa-spinner fa-spin mr-2" }),
                              createTextVNode(toDisplayString($setup.trans("Resetting...")), 1)
                            ])) : (openBlock(), createBlock("span", { key: 1 }, [
                              createVNode("i", { class: "fas fa-key mr-2" }),
                              createTextVNode(toDisplayString($setup.trans("Reset Password")), 1)
                            ]))
                          ], 10, ["disabled"])
                        ]),
                        createVNode("div", { class: "col-12 mt-3 text-center" }, [
                          createVNode(_component_Link, {
                            href: _ctx.route("login"),
                            class: "service-btn"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString($setup.trans("Back to Login")), 1)
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])
                      ])
                    ], 40, ["onSubmit"])
                  ])
                ])
              ])
            ])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Modules/User/resources/assets/js/Pages/Auth/ResetPassword.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const ResetPassword = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["ssrRender", _sfc_ssrRender]]);
const __vite_glob_0_18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ResetPassword
}, Symbol.toStringTag, { value: "Module" }));
const __default__$1 = {
  components: {
    AppLayout: _sfc_main$p
  }
};
const _sfc_main$1 = /* @__PURE__ */ Object.assign(__default__$1, {
  __name: "Error404",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => {
      var _a;
      try {
        return ((_a = page.props.translations) == null ? void 0 : _a[key]) || key;
      } catch (e) {
        return key;
      }
    };
    const seo = computed(() => page.props.seo || { website_name: "Sham Media" });
    const asset_path = computed(() => page.props.asset_path || "/");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const getHomeUrl = () => {
      try {
        return route("home");
      } catch (e) {
        return "/";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title data-v-c565de69${_scopeId}>${ssrInterpolate(trans("404 Error"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("404 Error")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-c565de69${_scopeId}><div class="banner-home__middel-shape inner-top-shape" data-v-c565de69${_scopeId}></div><div class="container" data-v-c565de69${_scopeId}><div class="banner-all-shape-wrapper" data-v-c565de69${_scopeId}><div class="banner-home__banner-shape-1 first-shape" data-v-c565de69${_scopeId}><img class="upDown-top"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-1.svg")} alt="img not found" data-v-c565de69${_scopeId}></div><div class="banner-home__banner-shape-2 second-shape" data-v-c565de69${_scopeId}><img class="upDown-bottom"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-2.svg")} alt="img not found" data-v-c565de69${_scopeId}></div><div class="right-shape" data-v-c565de69${_scopeId}><img class="zooming"${ssrRenderAttr("src", asset_path.value + "site/imgs/inner-img/inner-right-shape.svg")} alt="img not found" data-v-c565de69${_scopeId}></div></div><div class="row align-items-center justify-content-between" data-v-c565de69${_scopeId}><div class="col-12" data-v-c565de69${_scopeId}><div class="breadcrumb__content text-center" data-v-c565de69${_scopeId}><div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" data-v-c565de69${_scopeId}><h1 class="breadcrumb__title color-white wow fadeIn animated" data-wow-delay=".1s" data-v-c565de69${_scopeId}>${ssrInterpolate(trans("404 Error"))}</h1></div><div class="breadcrumb__menu wow fadeIn animated" data-wow-delay=".5s" data-v-c565de69${_scopeId}><nav data-v-c565de69${_scopeId}><ul data-v-c565de69${_scopeId}><li data-v-c565de69${_scopeId}><span data-v-c565de69${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: getHomeUrl()
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</span></li><li class="active" data-v-c565de69${_scopeId}><span data-v-c565de69${_scopeId}>${ssrInterpolate(trans("404 Error"))}</span></li></ul></nav></div></div></div></div></div></div><section class="error section-space" data-v-c565de69${_scopeId}><div class="container" data-v-c565de69${_scopeId}><div class="row" data-v-c565de69${_scopeId}><div class="col-12" data-v-c565de69${_scopeId}><div class="error__content" data-v-c565de69${_scopeId}><div class="error__content-media mb-40 mb-sm-35 mb-xs-30" data-v-c565de69${_scopeId}><img class="upDown-bottom"${ssrRenderAttr("src", asset_path.value + "images/404.png")} alt="404 error" data-v-c565de69${_scopeId}></div><div class="section__title-wrapper text-center" data-v-c565de69${_scopeId}><h3 class="section__title mb-15 mb-xs-10 wow fadeIn animated" data-wow-delay=".3s" data-v-c565de69${_scopeId}>${ssrInterpolate(trans("Sorry.... This Page Not Found"))}</h3><p class="mb-40 mb-sm-25 mb-xs-20 wow fadeIn animated" data-wow-delay=".5s" data-v-c565de69${_scopeId}>${ssrInterpolate(trans("The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."))}</p><div class="error-btn-wrap" data-v-c565de69${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: getHomeUrl(),
              class: "error-btn wow fadeIn animated",
              "data-wow-delay": ".7s"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Back To Home Page"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Back To Home Page")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div></div></div></div></section>`);
          } else {
            return [
              createVNode("div", {
                class: "breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "banner-home__middel-shape inner-top-shape" }),
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "banner-all-shape-wrapper" }, [
                    createVNode("div", { class: "banner-home__banner-shape-1 first-shape" }, [
                      createVNode("img", {
                        class: "upDown-top",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-1.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "banner-home__banner-shape-2 second-shape" }, [
                      createVNode("img", {
                        class: "upDown-bottom",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-2.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "right-shape" }, [
                      createVNode("img", {
                        class: "zooming",
                        src: asset_path.value + "site/imgs/inner-img/inner-right-shape.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ])
                  ]),
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb__content text-center" }, [
                        createVNode("div", { class: "breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" }, [
                          createVNode("h1", {
                            class: "breadcrumb__title color-white wow fadeIn animated",
                            "data-wow-delay": ".1s"
                          }, toDisplayString(trans("404 Error")), 1)
                        ]),
                        createVNode("div", {
                          class: "breadcrumb__menu wow fadeIn animated",
                          "data-wow-delay": ".5s"
                        }, [
                          createVNode("nav", null, [
                            createVNode("ul", null, [
                              createVNode("li", null, [
                                createVNode("span", null, [
                                  createVNode(unref(Link), {
                                    href: getHomeUrl()
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(trans("Home")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["href"])
                                ])
                              ]),
                              createVNode("li", { class: "active" }, [
                                createVNode("span", null, toDisplayString(trans("404 Error")), 1)
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "error section-space" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "error__content" }, [
                        createVNode("div", { class: "error__content-media mb-40 mb-sm-35 mb-xs-30" }, [
                          createVNode("img", {
                            class: "upDown-bottom",
                            src: asset_path.value + "images/404.png",
                            alt: "404 error"
                          }, null, 8, ["src"])
                        ]),
                        createVNode("div", { class: "section__title-wrapper text-center" }, [
                          createVNode("h3", {
                            class: "section__title mb-15 mb-xs-10 wow fadeIn animated",
                            "data-wow-delay": ".3s"
                          }, toDisplayString(trans("Sorry.... This Page Not Found")), 1),
                          createVNode("p", {
                            class: "mb-40 mb-sm-25 mb-xs-20 wow fadeIn animated",
                            "data-wow-delay": ".5s"
                          }, toDisplayString(trans("The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.")), 1),
                          createVNode("div", { class: "error-btn-wrap" }, [
                            createVNode(unref(Link), {
                              href: getHomeUrl(),
                              class: "error-btn wow fadeIn animated",
                              "data-wow-delay": ".7s"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Back To Home Page")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Error404.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const Error404 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-c565de69"]]);
const __vite_glob_1_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Error404
}, Symbol.toStringTag, { value: "Module" }));
const __default__ = {
  components: {
    AppLayout: _sfc_main$p
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "Error500",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const trans = (key) => {
      var _a;
      try {
        return ((_a = page.props.translations) == null ? void 0 : _a[key]) || key;
      } catch (e) {
        return key;
      }
    };
    const seo = computed(() => page.props.seo || { website_name: "Sham Media" });
    const asset_path = computed(() => page.props.asset_path || "/");
    const settings = computed(() => page.props.settings || {});
    const storage_path = computed(() => page.props.storage_path || "");
    const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null);
    const appEnv = computed(() => page.props.app_env || "production");
    const isNonProduction = computed(() => appEnv.value !== "production");
    const getHomeUrl = () => {
      try {
        return route("home");
      } catch (e) {
        return "/";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<title data-v-9ebec551${_scopeId}>${ssrInterpolate(trans("500 Error"))} | ${ssrInterpolate(seo.value.website_name)}</title>`);
          } else {
            return [
              createVNode("title", null, toDisplayString(trans("500 Error")) + " | " + toDisplayString(seo.value.website_name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$p, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
          if (_push2) {
            _push2(`<div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" style="${ssrRenderStyle(breadcrumbStyle.value)}" data-v-9ebec551${_scopeId}><div class="banner-home__middel-shape inner-top-shape" data-v-9ebec551${_scopeId}></div><div class="container" data-v-9ebec551${_scopeId}><div class="banner-all-shape-wrapper" data-v-9ebec551${_scopeId}><div class="banner-home__banner-shape-1 first-shape" data-v-9ebec551${_scopeId}><img class="upDown-top"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-1.svg")} alt="img not found" data-v-9ebec551${_scopeId}></div><div class="banner-home__banner-shape-2 second-shape" data-v-9ebec551${_scopeId}><img class="upDown-bottom"${ssrRenderAttr("src", asset_path.value + "site/imgs/banner-1/banner-shape-2.svg")} alt="img not found" data-v-9ebec551${_scopeId}></div><div class="right-shape" data-v-9ebec551${_scopeId}><img class="zooming"${ssrRenderAttr("src", asset_path.value + "site/imgs/inner-img/inner-right-shape.svg")} alt="img not found" data-v-9ebec551${_scopeId}></div></div><div class="row align-items-center justify-content-between" data-v-9ebec551${_scopeId}><div class="col-12" data-v-9ebec551${_scopeId}><div class="breadcrumb__content text-center" data-v-9ebec551${_scopeId}><div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" data-v-9ebec551${_scopeId}><h1 class="breadcrumb__title color-white wow fadeIn animated" data-wow-delay=".1s" data-v-9ebec551${_scopeId}>${ssrInterpolate(trans("500 Error"))}</h1></div><div class="breadcrumb__menu wow fadeIn animated" data-wow-delay=".5s" data-v-9ebec551${_scopeId}><nav data-v-9ebec551${_scopeId}><ul data-v-9ebec551${_scopeId}><li data-v-9ebec551${_scopeId}><span data-v-9ebec551${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: getHomeUrl()
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Home"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Home")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</span></li><li class="active" data-v-9ebec551${_scopeId}><span data-v-9ebec551${_scopeId}>${ssrInterpolate(trans("500 Error"))}</span></li></ul></nav></div></div></div></div></div></div><section class="error section-space" data-v-9ebec551${_scopeId}><div class="container" data-v-9ebec551${_scopeId}><div class="row" data-v-9ebec551${_scopeId}><div class="col-12" data-v-9ebec551${_scopeId}><div class="error__content" data-v-9ebec551${_scopeId}><div class="section__title-wrapper text-center" data-v-9ebec551${_scopeId}><h3 class="section__title mb-15 mb-xs-10 wow fadeIn animated" data-wow-delay=".3s" data-v-9ebec551${_scopeId}>${ssrInterpolate(trans("Internal Server Error"))}</h3><p class="mb-40 mb-sm-25 mb-xs-20 wow fadeIn animated" data-wow-delay=".5s" data-v-9ebec551${_scopeId}>${ssrInterpolate(trans("We're sorry, but something went wrong on our end. Please try again later or contact support if the problem persists."))}</p>`);
            if (isNonProduction.value && (((_b = (_a = unref(page)) == null ? void 0 : _a.props) == null ? void 0 : _b.error) || ((_d = (_c = unref(page)) == null ? void 0 : _c.props) == null ? void 0 : _d.trace))) {
              _push2(`<div class="alert alert-danger text-start mb-40" style="${ssrRenderStyle({ "white-space": "pre-wrap", "word-break": "break-word" })}" data-v-9ebec551${_scopeId}><strong data-v-9ebec551${_scopeId}>Debug Error:</strong>`);
              if ((_f = (_e = unref(page)) == null ? void 0 : _e.props) == null ? void 0 : _f.error) {
                _push2(`<div data-v-9ebec551${_scopeId}>${ssrInterpolate(unref(page).props.error)}</div>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_h = (_g = unref(page)) == null ? void 0 : _g.props) == null ? void 0 : _h.trace) {
                _push2(`<details class="mt-3" data-v-9ebec551${_scopeId}><summary data-v-9ebec551${_scopeId}>Stack trace</summary><pre class="mt-2" data-v-9ebec551${_scopeId}>${ssrInterpolate(unref(page).props.trace)}</pre></details>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="error-btn-wrap" data-v-9ebec551${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: getHomeUrl(),
              class: "error-btn wow fadeIn animated",
              "data-wow-delay": ".7s"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(trans("Back To Home Page"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(trans("Back To Home Page")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div></div></div></div></section>`);
          } else {
            return [
              createVNode("div", {
                class: "breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg",
                style: breadcrumbStyle.value
              }, [
                createVNode("div", { class: "banner-home__middel-shape inner-top-shape" }),
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "banner-all-shape-wrapper" }, [
                    createVNode("div", { class: "banner-home__banner-shape-1 first-shape" }, [
                      createVNode("img", {
                        class: "upDown-top",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-1.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "banner-home__banner-shape-2 second-shape" }, [
                      createVNode("img", {
                        class: "upDown-bottom",
                        src: asset_path.value + "site/imgs/banner-1/banner-shape-2.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ]),
                    createVNode("div", { class: "right-shape" }, [
                      createVNode("img", {
                        class: "zooming",
                        src: asset_path.value + "site/imgs/inner-img/inner-right-shape.svg",
                        alt: "img not found"
                      }, null, 8, ["src"])
                    ])
                  ]),
                  createVNode("div", { class: "row align-items-center justify-content-between" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "breadcrumb__content text-center" }, [
                        createVNode("div", { class: "breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5" }, [
                          createVNode("h1", {
                            class: "breadcrumb__title color-white wow fadeIn animated",
                            "data-wow-delay": ".1s"
                          }, toDisplayString(trans("500 Error")), 1)
                        ]),
                        createVNode("div", {
                          class: "breadcrumb__menu wow fadeIn animated",
                          "data-wow-delay": ".5s"
                        }, [
                          createVNode("nav", null, [
                            createVNode("ul", null, [
                              createVNode("li", null, [
                                createVNode("span", null, [
                                  createVNode(unref(Link), {
                                    href: getHomeUrl()
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(trans("Home")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["href"])
                                ])
                              ]),
                              createVNode("li", { class: "active" }, [
                                createVNode("span", null, toDisplayString(trans("500 Error")), 1)
                              ])
                            ])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ], 4),
              createVNode("section", { class: "error section-space" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-12" }, [
                      createVNode("div", { class: "error__content" }, [
                        createVNode("div", { class: "section__title-wrapper text-center" }, [
                          createVNode("h3", {
                            class: "section__title mb-15 mb-xs-10 wow fadeIn animated",
                            "data-wow-delay": ".3s"
                          }, toDisplayString(trans("Internal Server Error")), 1),
                          createVNode("p", {
                            class: "mb-40 mb-sm-25 mb-xs-20 wow fadeIn animated",
                            "data-wow-delay": ".5s"
                          }, toDisplayString(trans("We're sorry, but something went wrong on our end. Please try again later or contact support if the problem persists.")), 1),
                          isNonProduction.value && (((_j = (_i = unref(page)) == null ? void 0 : _i.props) == null ? void 0 : _j.error) || ((_l = (_k = unref(page)) == null ? void 0 : _k.props) == null ? void 0 : _l.trace)) ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "alert alert-danger text-start mb-40",
                            style: { "white-space": "pre-wrap", "word-break": "break-word" }
                          }, [
                            createVNode("strong", null, "Debug Error:"),
                            ((_n = (_m = unref(page)) == null ? void 0 : _m.props) == null ? void 0 : _n.error) ? (openBlock(), createBlock("div", { key: 0 }, toDisplayString(unref(page).props.error), 1)) : createCommentVNode("", true),
                            ((_p = (_o = unref(page)) == null ? void 0 : _o.props) == null ? void 0 : _p.trace) ? (openBlock(), createBlock("details", {
                              key: 1,
                              class: "mt-3"
                            }, [
                              createVNode("summary", null, "Stack trace"),
                              createVNode("pre", { class: "mt-2" }, toDisplayString(unref(page).props.trace), 1)
                            ])) : createCommentVNode("", true)
                          ])) : createCommentVNode("", true),
                          createVNode("div", { class: "error-btn-wrap" }, [
                            createVNode(unref(Link), {
                              href: getHomeUrl(),
                              class: "error-btn wow fadeIn animated",
                              "data-wow-delay": ".7s"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(trans("Back To Home Page")), 1)
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Error500.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Error500 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9ebec551"]]);
const __vite_glob_1_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Error500
}, Symbol.toStringTag, { value: "Module" }));
async function resolvePageComponent(path, pages) {
  for (const p of Array.isArray(path) ? path : [path]) {
    const page = pages[p];
    if (typeof page === "undefined") {
      continue;
    }
    return typeof page === "function" ? page() : page;
  }
  throw new Error(`Page not found: ${path}`);
}
createServer(
  (page) => createInertiaApp({
    page,
    render: renderToString,
    resolve: (name) => {
      const modules = name.split("::");
      if (modules.length > 1) {
        return resolvePageComponent(
          `../../Modules/${modules[0]}/resources/assets/js/Pages/${modules[1]}.vue`,
          /* @__PURE__ */ Object.assign({
            "../../Modules/Base/resources/assets/js/Pages/Index.vue": __vite_glob_0_0,
            "../../Modules/Cms/resources/assets/js/Pages/AboutUs.vue": __vite_glob_0_1,
            "../../Modules/Cms/resources/assets/js/Pages/BlogIndex.vue": __vite_glob_0_2,
            "../../Modules/Cms/resources/assets/js/Pages/BlogShow.vue": __vite_glob_0_3,
            "../../Modules/Cms/resources/assets/js/Pages/OurClients.vue": __vite_glob_0_4,
            "../../Modules/Cms/resources/assets/js/Pages/PageShow.vue": __vite_glob_0_5,
            "../../Modules/Project/resources/assets/js/Pages/ProjectIndex.vue": __vite_glob_0_6,
            "../../Modules/Project/resources/assets/js/Pages/ProjectShow.vue": __vite_glob_0_7,
            "../../Modules/Services/resources/assets/js/Pages/ServiceIndex.vue": __vite_glob_0_8,
            "../../Modules/Services/resources/assets/js/Pages/ServiceShow.vue": __vite_glob_0_9,
            "../../Modules/Shop/resources/assets/js/Pages/ShopIndex.vue": __vite_glob_0_10,
            "../../Modules/Shop/resources/assets/js/Pages/ShopShow.vue": __vite_glob_0_11,
            "../../Modules/Support/resources/assets/js/Pages/Index.vue": __vite_glob_0_12,
            "../../Modules/Testimonial/resources/assets/js/Pages/Index.vue": __vite_glob_0_13,
            "../../Modules/Testimonial/resources/assets/js/Pages/RateUs.vue": __vite_glob_0_14,
            "../../Modules/User/resources/assets/js/Pages/Auth/ForgotPassword.vue": __vite_glob_0_15,
            "../../Modules/User/resources/assets/js/Pages/Auth/Login.vue": __vite_glob_0_16,
            "../../Modules/User/resources/assets/js/Pages/Auth/Register.vue": __vite_glob_0_17,
            "../../Modules/User/resources/assets/js/Pages/Auth/ResetPassword.vue": __vite_glob_0_18
          })
        );
      }
      return resolvePageComponent(
        `./Pages/${name}.vue`,
        /* @__PURE__ */ Object.assign({ "./Pages/Error404.vue": __vite_glob_1_0, "./Pages/Error500.vue": __vite_glob_1_1 })
      );
    },
    setup({ App, props, plugin }) {
      return createSSRApp({
        render: () => h(App, props)
      }).use(plugin);
    }
  })
);
