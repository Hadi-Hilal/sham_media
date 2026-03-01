<template>
    <!-- Scroll To Top Area Start -->
    <div
        id="scrollUp"
        title="Scroll To Top"
        :style="{ display: showScrollTop ? 'block' : 'none' }"
        @click="scrollToTop"
    >
        <i class="fas fa-arrow-up"></i>
    </div>
    <!-- Scroll To Top Area End -->

    <!-- WhatsApp Floating Button Start -->
    <a
        v-if="whatsappLink !== '#'"
        class="whatsapp-float"
        :href="whatsappLink"
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
    >
        <i class="fab fa-whatsapp"></i>
    </a>
    <!-- WhatsApp Floating Button End -->

    <!-- Header area start -->
    <header id="header" :class="{ 'is-home': isHomeRoute }">
        <nav class="navbar navbar-expand">
            <div class="container-fluid px-3 header">
                <Link class="navbar-brand" :href="route('home')">
                    <img class="navbar-brand-regular logo" :src="storage_path + settings.white_logo" alt="white logo">
                    <img class="navbar-brand-sticky logo" :src="storage_path + settings.dark_logo" alt="dark logo">
                </Link>
                <div class="header-spacer"></div>
                <ul class="navbar-nav items">
                    <li class="nav-item" :class="{ active: isActive('home') }">
                        <Link :href="route('home')" class="nav-link" @click="closeMenuModal">{{ trans('Home') }}</Link>
                    </li>

                    <li class="nav-item" :class="{ active: isActive('about-us') }">
                        <Link :href="route('about-us')" class="nav-link" @click="closeMenuModal">{{
                                trans('About Us')
                            }}
                        </Link>
                    </li>

                    <li class="nav-item dropdown"
                        :class="{ active: isActive('services.index') || isActive('services.show') }">
                        <a class="nav-link" href="#">
                            {{ trans('Our Services') }} <i class="fas fa-angle-down ml-1"></i>
                        </a>
                        <ul class="dropdown-menu">
                            <li class="nav-item" v-for="service in servicesList" :key="service.id">
                                <Link :href="getServiceUrl(service)" class="nav-link" @click="closeMenuModal">
                                    {{ service.title[locale] || service.title }}
                                </Link>
                            </li>
                            <li class="nav-item">
                                <Link :href="route('services.index')" class="nav-link" @click="closeMenuModal">
                                    {{ trans('View All Services') }}
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <li class="nav-item" :class="{ active: isActive('projects.index') || isActive('projects.show') }">
                        <Link :href="route('projects.index')" class="nav-link" @click="closeMenuModal">
                            {{ trans('Our Projects') }}
                        </Link>
                    </li>


                    <li class="nav-item" :class="{ active: isActive('blogs.index') || isActive('blogs.show') }">
                        <Link :href="route('blogs.index')" class="nav-link" @click="closeMenuModal">{{
                                trans('Blogs')
                            }}
                        </Link>
                    </li>
                    <li class="nav-item" :class="{ active: isActive('contact-us') }">
                        <Link :href="route('contact-us')" class="nav-link" @click="closeMenuModal">
                            {{ trans('Contact Us') }}
                        </Link>
                    </li>
                    <li class="nav-item dropdown" :class="pages.length === 0 ? 'd-none' : ''">
                        <Link :href="pages.length ? route('page.view' , pages[0].slug) : '#'" class="nav-link">
                            {{ trans('Pages') }} <i class="fas fa-angle-down ml-1"></i>
                        </Link>
                        <ul class="dropdown-menu">
                            <li class="nav-item" v-for="page in pages" :key="page.id">
                                <Link :href="route('page.view' , page.slug)" class="nav-link" @click="closeMenuModal">
                                    {{ page.title[locale] }}
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <li v-if="auth?.type === 'admin'" class="nav-item"
                        :class="{ active: isActive('admin.dashboard.index') }">
                        <a :href="route('admin.dashboard.index')" class="nav-link" @click="closeMenuModal">
                            {{ trans('Dashboard') }}
                        </a>
                    </li>
                </ul>
                <ul class="navbar-nav icons d-none d-lg-flex">
                    <li class="nav-item">
                        <a href="#" class="nav-link" data-toggle="modal" data-target="#search">
                            <i class="fas fa-search"></i>
                        </a>
                    </li>
                    <li class="nav-item social">
                        <a :href="settings.facebook || '#'" class="nav-link" target="_blank" rel="noopener">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                    </li>
                    <li class="nav-item social">
                        <a :href="settings.instagram || '#'" class="nav-link" target="_blank" rel="noopener">
                            <i class="fab fa-instagram"></i>
                        </a>
                    </li>

                </ul>
                <ul class="navbar-nav toggle d-xl-none">
                    <li class="nav-item">
                        <a href="#menu" class="nav-link" data-toggle="modal" data-target="#menu">
                            <i class="fas fa-bars toggle-icon m-0"></i>
                        </a>
                    </li>
                </ul>
                <ul class="navbar-nav action align-items-center">
                    <li class="nav-item lang-switch-item">
                        <a v-if="locale === 'ar'" @click.prevent="switchLocale('en')" href="#"
                           class="lang-switch-link cursor-pointer">
                            <i class="fa fa-globe mx-1"></i> EN
                        </a>
                        <a v-else-if="locale === 'en'" @click.prevent="switchLocale('ar')" href="#"
                           class="lang-switch-link cursor-pointer">
                            <i class="fa fa-globe mx-1"></i> AR
                        </a>
                    </li>

                </ul>
            </div>
        </nav>

    </header>
    <!-- Header area end -->

    <!--====== Modal Search Area Start ======-->
    <div id="search" class="modal fade p-0">
        <div class="modal-dialog dialog-animated">
            <div class="modal-content h-100">
                <div class="modal-header" data-dismiss="modal">
                    {{ trans('Search') }} <i class="far fa-times-circle icon-close"></i>
                </div>
                <div class="modal-body">
                    <form class="row" @submit.prevent="handleSearchSubmit">
                        <div class="col-12 align-self-center">
                            <div class="row">
                                <div class="col-12 pb-3">
                                    <h2 class="search-title mb-3">{{ trans('What are you looking for?') }}</h2>
                                    <p>{{ trans('Enter a keyword to search the site.') }}</p>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-12 input-group">
                                    <input
                                        v-model="searchQuery"
                                        type="text"
                                        class="form-control"
                                        :placeholder="trans('Enter your keywords')"
                                        aria-label="Search"
                                    >
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-12 input-group align-self-center">
                                    <button type="submit" class="btn btn-bordered mt-3">
                                        {{ trans('Search') }}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
    <!--====== Modal Search Area End ======-->
    <!-- Body main wrapper start -->
    <main>
        <slot/>
    </main>

    <!-- Cookie consent banner -->
    <div
        v-if="showCookieBanner"
        class="cookie-banner"
        :class="{'cookie-banner-rtl': locale === 'ar'}"
    >
        <div class="cookie-banner__text">
            {{ trans('We use cookies to improve your experience. By using our site, you agree to our cookie policy.') }}
        </div>
        <div class="cookie-banner__actions">
            <button
                type="button"
                class="cookie-banner__btn cookie-banner__btn-accept"
                @click="acceptCookies"
            >
                {{ trans('Accept') }}
            </button>
            <button
                type="button"
                class="cookie-banner__btn cookie-banner__btn-decline"
                @click="hideCookieBanner"
            >
                {{ trans('Close') }}
            </button>
        </div>
    </div>


    <!-- Footer area start -->
    <footer class="section footer-area">
        <div class="footer-top ptb_50">
            <div class="container">
                <div class="row">
                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="footer-items">
                            <Link class="footer-logo d-inline-block " :href="route('home')">
                                <img class="logo" :src="storage_path + settings.white_logo" :alt="seo.website_name">
                            </Link>

                            <p class="mb-2">{{ seo.main_title || seo.website_desc }}</p>
                            <ul class="social-icons list-inline pt-2">
                                <li class="list-inline-item px-1">
                                    <a :href="settings.facebook || '#'" target="_blank" rel="noopener"><i
                                        class="fab fa-facebook"></i></a>
                                </li>
                                <li class="list-inline-item px-1">
                                    <a :href="settings.instagram || '#'" target="_blank" rel="noopener"><i
                                        class="fab fa-instagram"></i></a>
                                </li>
                                <li class="list-inline-item px-1">
                                    <a :href="settings.youtube || '#'" target="_blank" rel="noopener"><i
                                        class="fab fa-youtube"></i></a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="footer-items">
                            <h3 class="footer-title text-uppercase mb-2">{{ trans('Pages') }}</h3>
                            <ul>
                                <li class="py-2">
                                    <Link :href="route('testimonials.rate-us')">{{ trans('Rate Us') }}</Link>
                                </li>
                                <li class="py-2">
                                    <Link :href="route('testimonials.index')">{{ trans('Testimonials') }}</Link>
                                </li>
                                <li class="py-2" v-for="page in footerPages" :key="page.id">
                                    <Link :href="route('page.view', page.slug)">
                                        {{ page.title[locale] }}
                                    </Link>
                                </li>
                            </ul>

                        </div>
                    </div>
                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="footer-items">
                            <h3 class="footer-title text-uppercase mb-2">{{ trans('Quick Links') }}</h3>
                            <ul>
                                <!--                                <li class="py-2">-->
                                <!--                                    <Link class="text-black-50" :href="route('home')">{{ trans('Home') }}</Link>-->
                                <!--                                </li>-->
                                <li class="py-2">
                                    <Link :href="route('services.index')">{{ trans('Our Services') }}</Link>
                                </li>
                                <li class="py-2">
                                    <Link :href="route('projects.index')">{{ trans('Our Projects') }}</Link>
                                </li>
                                <li class="py-2">
                                    <Link :href="route('blogs.index')">{{ trans('Blogs') }}</Link>
                                </li>

                                <li class="py-2">
                                    <Link :href="route('contact-us')">{{ trans('Contact Us') }}</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="footer-items">
                            <h3 class="footer-title text-uppercase mb-2">{{ trans('Services') }}</h3>
                            <ul>
                                <li class="py-2" v-for="service in footerServices" :key="service.id">
                                    <Link :href="getServiceUrl(service)">
                                        {{ service.title[locale] || service.title }}
                                    </Link>
                                </li>
                                <!--                                <li class="py-2">-->
                                <!--                                    <Link :href="route('services.index')">{{ trans('View All Services') }}</Link>-->
                                <!--                                </li>-->
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer-bottom ">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div
                            class="copyright-area d-flex flex-wrap justify-content-center justify-content-sm-between text-center py-4">
                            <div class="copyright-left">
                                © 2026 {{ seo.website_name }} {{ trans('All rights are reserved') }}.
                            </div>
                            <div class="copyright-right">
                                {{ trans('Developed By') }}
                                <a href="http://sham-media.net" target="_blank" rel="noopener">{{
                                        trans('Sham Media')
                                    }}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    <!-- Footer area end -->

    <!--====== Modal Responsive Menu Area Start ======-->
    <div id="menu" class="modal fade p-0">
        <div class="modal-dialog dialog-animated">
            <div class="modal-content h-100">
                <div class="modal-header" data-dismiss="modal">
                    {{ trans('Menu') }} <i class="far fa-times-circle icon-close"></i>
                </div>
                <div class="menu modal-body">
                    <div class="row w-100">
                        <div class="items p-0 col-12 text-center">
                            <ul class="navbar-nav items">
                                <li class="nav-item" :class="{ active: isActive('home') }">
                                    <Link :href="route('home')" class="nav-link" @click="closeMenuModal">
                                        {{ trans('Home') }}
                                    </Link>
                                </li>

                                <li class="nav-item" :class="{ active: isActive('about-us') }">
                                    <Link :href="route('about-us')" class="nav-link" @click="closeMenuModal">
                                        {{ trans('About Us') }}
                                    </Link>
                                </li>

                                <li class="nav-item dropdown"
                                    :class="{ active: isActive('services.index') || isActive('services.show') }">
                                    <a class="nav-link" href="#" @click.prevent="toggleMobileDropdown($event)">
                                        {{ trans('Our Services') }} <i class="fas fa-angle-down ml-1"></i>
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li class="nav-item" v-for="service in servicesList" :key="service.id">
                                            <Link :href="getServiceUrl(service)" class="nav-link"
                                                  @click="closeMenuModal">
                                                {{ service.title[locale] || service.title }}
                                            </Link>
                                        </li>
                                        <li class="nav-item">
                                            <Link :href="route('services.index')" class="nav-link"
                                                  @click="closeMenuModal">
                                                {{ trans('View All Services') }}
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                                <li class="nav-item"
                                    :class="{ active: isActive('projects.index') || isActive('projects.show') }">
                                    <Link :href="route('projects.index')" class="nav-link" @click="closeMenuModal">
                                        {{ trans('Our Projects') }}
                                    </Link>
                                </li>


                                <li class="nav-item"
                                    :class="{ active: isActive('blogs.index') || isActive('blogs.show') }">
                                    <Link :href="route('blogs.index')" class="nav-link" @click="closeMenuModal">
                                        {{ trans('Blogs') }}
                                    </Link>
                                </li>
                                <li class="nav-item" :class="{ active: isActive('contact-us') }">
                                    <Link :href="route('contact-us')" class="nav-link" @click="closeMenuModal">
                                        {{ trans('Contact Us') }}
                                    </Link>
                                </li>
                                <li class="nav-item dropdown" :class="pages.length === 0 ? 'd-none' : ''">
                                    <a class="nav-link" href="#" @click.prevent="toggleMobileDropdown($event)">
                                        {{ trans('Pages') }} <i class="fas fa-angle-down ml-1"></i>
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li class="nav-item" v-for="page in pages" :key="page.id">
                                            <Link :href="route('page.view' , page.slug)" class="nav-link"
                                                  @click="closeMenuModal">
                                                {{ page.title[locale] }}
                                            </Link>
                                        </li>
                                    </ul>
                                </li>
                                <li v-if="auth?.type === 'admin'" class="nav-item"
                                    :class="{ active: isActive('admin.dashboard.index') }">
                                    <a :href="route('admin.dashboard.index')" class="nav-link" @click="closeMenuModal">
                                        {{ trans('Dashboard') }}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!--====== Modal Responsive Menu Area End ======-->
</template>

<script setup>
import {computed, onMounted, onUnmounted, ref, nextTick} from 'vue'
import {Link, usePage, router} from '@inertiajs/vue3'

const showCookieBanner = ref(false)
const showScrollTop = ref(false)

const page = usePage()

const trans = (key) => page.props.translations[key] || key;
const settings = computed(() => page.props.settings)
const storage_path = computed(() => page.props.storage_path)
const locale = computed(() => page.props.locale)
const seo = computed(() => page.props.seo)
const servicesList = computed(() => page.props.servicesList || [])
const auth = computed(() => page.props.auth)
const pages = computed(() => page.props.pages || [])
const footerServices = computed(() => servicesList.value.slice(0, 5))
const footerPages = computed(() => pages.value.slice(0, 5))
const searchQuery = ref('')
const whatsappLink = computed(() => {
    const value = settings.value?.whatsapp
    if (!value) {
        return '#'
    }
    const digits = String(value).replace(/\D/g, '')
    return digits ? `https://wa.me/${digits}` : '#'
})

// Helper function to safely get service category URL
const getServiceUrl = (service) => {
    if (!service || !service.slug) {
        return route('services.index')
    }
    try {
        return route('services.index', {category: service.slug})
    } catch (e) {
        return route('services.index')
    }
}

const switchLocale = (newLocale) => {
    const currentPath = window.location.pathname;
    const oldLocaleSegment = `/${locale.value}`;
    const newLocaleSegment = `/${newLocale}`;
    // Force full page reload
    window.location.href = currentPath.replace(oldLocaleSegment, newLocaleSegment);
};
const isActive = (routeName) => {
    return route().current(routeName); // Use route().current() to check if the current route matches the route name
};

const isHomeRoute = computed(() => route().current('home'))

const COOKIE_CONSENT_KEY = 'cookie_consent_status';

const initCookieBanner = () => {
    if (typeof window === 'undefined') return;
    try {
        const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
        showCookieBanner.value = stored !== 'accepted';
    } catch (e) {
        showCookieBanner.value = true;
    }
};

const acceptCookies = () => {
    try {
        window.localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    } catch (e) {
        // ignore write errors
    }
    showCookieBanner.value = false;
};

const hideCookieBanner = () => {
    showCookieBanner.value = false;
};

const closeSearchModal = () => {
    if (typeof window === 'undefined') return
    try {
        if (window.$) {
            window.$('#search').modal('hide')
        }
    } catch (e) {
        // ignore jQuery errors
    }
    const body = document.body
    if (body) {
        body.classList.remove('modal-open')
        body.style.removeProperty('overflow')
        body.style.removeProperty('padding-right')
    }
    if (document.documentElement) {
        document.documentElement.style.removeProperty('overflow')
    }
    document.querySelectorAll('.modal-backdrop').forEach((el) => el.remove())
}

const closeMenuModal = () => {
    if (typeof window === 'undefined') return
    try {
        if (window.$) {
            window.$('#menu').modal('hide')
        }
    } catch (e) {
        // ignore jQuery errors
    }
    const body = document.body
    if (body) {
        body.classList.remove('modal-open')
        body.style.removeProperty('overflow')
        body.style.removeProperty('padding-right')
    }
    if (document.documentElement) {
        document.documentElement.style.removeProperty('overflow')
    }
    document.querySelectorAll('.modal-backdrop').forEach((el) => el.remove())
}

const toggleMobileDropdown = (event) => {
    const link = event.currentTarget;
    const dropdownMenu = link.nextElementSibling;
    if (dropdownMenu) {
        dropdownMenu.classList.toggle('show');
    }
}

const handleSearchSubmit = () => {
    const query = String(searchQuery.value || '').trim()
    closeSearchModal()
    if (!query) {
        router.get(route('services.index'))
        return
    }
    router.get(route('services.index'), {search: query})
}

// Scroll to top functionality
const handleScroll = () => {
    if (typeof window === 'undefined') return
    const offset = 300
    showScrollTop.value = window.scrollY > offset
}

const scrollToTop = () => {
    if (typeof window === 'undefined') return
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}

onMounted(async () => {
    const preloader = document.getElementById('preloader')
    if (preloader) {
        preloader.style.display = 'none'
    }
    // Initialize cookie banner visibility based on previous consent
    initCookieBanner();
    try {
        const params = new URLSearchParams(window.location.search)
        searchQuery.value = params.get('search') || ''
    } catch (e) {
        searchQuery.value = ''
    }

    // Wait for next tick to ensure DOM is fully rendered
    await nextTick();

    // Ensure modal/backdrop never locks scrolling after navigation
    router.on('start', () => {
        closeSearchModal();
        closeMenuModal();
    })
    router.on('finish', () => {
        closeSearchModal();
        closeMenuModal();
    })

    // Initialize scroll to top functionality
    const initScrollToTop = () => {
        if (typeof window !== 'undefined') {
            handleScroll() // Check initial scroll position
            window.addEventListener('scroll', handleScroll)
        }
    }

    initScrollToTop()

    // Re-initialize after Inertia navigation
    router.on('success', () => {
        if (typeof window !== 'undefined') {
            handleScroll() // Check scroll position after navigation
        }
    })
})

onUnmounted(() => {
    if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', handleScroll)
    }
})

</script>

<style>
.navbar-brand .logo {
    max-width: 100px;
}

#header .navbar {
    min-height: 84px;
}

#header .header-spacer {
    margin-inline-start: auto;
}

#header .lang-switch-item {
    margin-inline-start: 0.75rem;
}

#header .navbar .nav-link {
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    line-height: 1.25;
    padding-top: 0.8rem;
    padding-bottom: 0.8rem;
}

#header .navbar .dropdown-menu .nav-link {
    font-size: 0.9rem;
    font-weight: 500;
    padding-top: 0.6rem;
    padding-bottom: 0.6rem;
}

.search-title {
    font-size: clamp(1.45rem, 1.2rem + 1vw, 2.1rem);
    line-height: 1.25;
}

.cookie-banner__text {
    font-size: 0.94rem;
    line-height: 1.6;
}

.cookie-banner__btn {
    font-size: 0.86rem;
    font-weight: 600;
}

.footer-area .footer-title {
    font-size: 1.04rem;
    font-weight: 700;
    letter-spacing: 0.03em;
}

.footer-area .footer-items p,
.footer-area .footer-items a,
.footer-area .footer-items li {
    font-size: 0.95rem;
    line-height: 1.7;
}

.copyright-area {
    font-size: 0.9rem;
    line-height: 1.6;
}

#header .lang-switch-link {
    color: inherit;
    font-weight: 600;
    transition: color 0.2s ease;
}

#header.is-home .navbar:not(.navbar-sticky) .lang-switch-link {
    color: #fff;
}

#header.is-home .navbar:not(.navbar-sticky) .lang-switch-link i {
    color: inherit;
}

#header.is-home .navbar.navbar-sticky .lang-switch-link {
    color: #cc3333;
}

@media (max-width: 991.98px) {
    #header .navbar {
        min-height: 72px;
    }

    #header .navbar .nav-link {
        font-size: 0.92rem;
    }

    .footer-area .footer-title {
        margin-top: 0.4rem;
    }
}

@media (max-width: 575.98px) {
    #header .header {
        padding-left: 0.65rem !important;
        padding-right: 0.65rem !important;
    }

    #header .lang-switch-item {
        margin-inline-start: 0.5rem;
    }

    #header .navbar .nav-link {
        font-size: 0.88rem;
    }

    .cookie-banner__text {
        font-size: 0.86rem;
    }

    .footer-area .footer-items p,
    .footer-area .footer-items a,
    .footer-area .footer-items li {
        font-size: 0.9rem;
    }
}
</style>
