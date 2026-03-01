<template>
    <Head>
        <title>{{trans('About Us')}} | {{seo.website_name}}</title>
    </Head>
    <app-layout>


        <!-- ***** Breadcrumb Area Start ***** -->
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <!-- Breamcrumb Content -->
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3 ui-breadcrumb-title">{{ trans('About Us') }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">
                                        {{ trans("Home") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans('About Us') }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Breadcrumb Area End ***** -->

        <!-- ***** About Area Start ***** -->
        <section class="section about-area ptb_50">
            <div class="container">
                <div class="row justify-content-between align-items-center g-4 g-lg-5">
                    <div class="col-12 col-lg-6">
                        <div class="about-media-wrap">
                            <div class="about-thumb text-center">
                                <img
                                    v-if="settings.about_us_img1"
                                    :src="storage_path + settings.about_us_img1"
                                    alt="About Sham Media"
                                >
                                <img
                                    v-else
                                    :src="asset_path + 'images/about-us/about_thumb_1.jpg'"
                                    alt="About Sham Media"
                                >
                            </div>
                        </div>
                    </div>
                    <div class="col-12 col-lg-6">
                        <div class="about-content section-heading text-center text-lg-left pl-md-4 mt-2 mt-lg-0 mb-0">
                            <h2 class="mb-3">{{ trans("Your Partner In Success") }}</h2>
                            <p>
                                {{ trans('Sham Media is your ideal destination for providing integrated and innovative solutions in the world of marketing and advertising. We work to achieve your vision through professional services that include high-quality photography and editing, thoughtful digital marketing, and efficient social media campaign management that ensures your digital excellence.') }}
                            </p>
                            <p class="mb-0">
                                {{ trans('We also provide advanced programming solutions, creative motion graphics designs, and 3D engineering designs that add a unique touch to your projects. Our goal is to enhance your brand identity in a professional manner that reflects your ambitions and achieves the success you deserve.') }}
                            </p>
                        </div>
                    </div>
                </div>

                <div class="row about-stats-row g-3 g-md-4">
                    <div v-for="stat in aboutStats" :key="stat.label" class="col-12 col-md-4">
                        <article class="about-stat-card text-center">
                            <div class="about-stat-value">
                                <span class="counter">{{ stat.value }}</span><span>+</span>
                            </div>
                            <h4>{{ stat.label }}</h4>
                        </article>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** About Area End ***** -->

        <!-- ***** Review Area Start ***** -->
        <section id="review" class="section review-area bg-overlay ptb_100" v-if="testimonialList.length">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-7">
                        <div class="section-heading section-heading--about text-center">
                            <h2 class="text-white">{{ trans('What our clients say') }}</h2>
                            <p class="text-white d-none d-sm-block mt-4">
                                {{ trans('Real feedback from teams we helped grow through design, development, and marketing.') }}
                            </p>
                            <p class="text-white d-block d-sm-none mt-4">
                                {{ trans('Real feedback from teams we support.') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="client-reviews owl-carousel">
                        <div v-for="testimonial in testimonialList" :key="testimonial.id" class="single-review p-5">
                            <div class="review-content">
                                <div class="review-text">
                                    <p>{{ getTestimonialQuote(testimonial) }}</p>
                                </div>
                                <div class="quot-icon">
                                    <img class="avatar-sm" :src="asset_path + 'site/img/quote.png'" :alt="trans('Quote icon')">
                                </div>
                            </div>
                            <div class="reviewer media mt-3">
                                <div class="reviewer-thumb">
                                </div>
                                <div class="reviewer-meta media-body align-self-center ml-4">
                                    <h5 class="reviewer-name color-primary mb-2">{{ getTestimonialName(testimonial) }}</h5>
                                    <h6 class="text-secondary fw-6">{{ getTestimonialPosition(testimonial) }}</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Review Area End ***** -->

        <!-- ***** CTA Area Start ***** -->
        <section class="section cta-section ptb_100">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-lg-8 text-center">
                        <div class="cta-panel">
                            <h2 class="mb-4">{{ trans("Start with us now") }}</h2>
                            <p class="mb-5">
                                {{ trans("Ready to develop your digital presence? Sham Media team is ready to build an integrated marketing plan that suits your goals and budget. Start your journey now or contact us for a customized consultation.") }}
                            </p>
                            <div class="cta-buttons d-flex flex-wrap justify-content-center gap-3">
                                <Link
                                    :href="route('services.index')"
                                    class="btn btn-primary btn-lg mx-1"
                                    :aria-label="trans('Start your marketing journey')"
                                    :title="trans('Start your marketing journey')"
                                >
                                    {{ trans("Start your marketing journey") }}
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-left ms-2' : 'fas fa-arrow-right ms-2'"></i>
                                </Link>
                                <Link
                                    :href="route('contact-us')"
                                    class="btn btn-outline-secondary btn-lg"
                                    :aria-label="trans('Contact us now')"
                                    :title="trans('Contact us now')"
                                >
                                    {{ trans("Contact us now") }}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** CTA Area End ***** -->

    </app-layout>
</template>

<script setup>
import {computed, onMounted, nextTick} from 'vue'
import {Link, usePage, Head} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key;
const seo = computed(() => page.props.seo)
const asset_path = computed(() => page.props.asset_path || '')
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => ({ backgroundImage: `url('${asset_path.value}/images/about_us.png')` }))
const locale = computed(() => page.props.locale || 'en')

const testimonials = computed(() => {
    const source = page.props.testimonials || {data: [], links: [], last_page: 1}
    const data = Array.isArray(source.data)
        ? source.data.filter((testimonial) => testimonial && testimonial.id)
        : []
    return {
        ...source,
        data,
    }
})

const testimonialList = computed(() => testimonials.value.data.slice(0, 3))

const aboutStats = computed(() => [
    {
        label: trans('Happy Clients'),
        value: settings.value.happy_clients || 17,
    },
    {
        label: trans('Projects Completed'),
        value: settings.value.projects_completed || 30,
    },
    {
        label: trans('Running Projects'),
        value: settings.value.running_projects || 20,
    },
])

const translateField = (value) => {
    if (!value) {
        return ''
    }
    if (typeof value === 'string') {
        return value
    }
    const loc = locale.value
    if (typeof value === 'object' && value !== null) {
        if (value[loc]) {
            return value[loc]
        }
        return value.en || value[Object.keys(value)[0]] || ''
    }
    return ''
}

const getTestimonialName = (testimonial) => translateField(testimonial?.name) || testimonial?.name || ''
const getTestimonialPosition = (testimonial) => translateField(testimonial?.position) || testimonial?.position || ''
const getTestimonialQuote = (testimonial) => translateField(testimonial?.quote) || testimonial?.quote || ''

onMounted(() => {
    nextTick(() => {
        // Initialize Testimonials carousel (Owl Carousel) if available
        if (testimonialList.value.length && window.jQuery && window.jQuery.fn && window.jQuery.fn.owlCarousel) {
            const $ = window.jQuery;
            const $reviews = $('.client-reviews.owl-carousel');
            if ($reviews.length && !$reviews.hasClass('owl-loaded')) {
                $reviews.owlCarousel({
                    rtl: locale.value === 'ar',
                    loop: true,
                    center: true,
                    margin: 40,
                    nav: false,
                    dots: false,
                    smartSpeed: 1000,
                    autoplay: true,
                    autoplayTimeout: 4000,
                    animateOut: 'slideOutDown',
                    animateIn: 'flipInX',
                    responsive: {
                        0: { items: 1 },
                        576: { items: 1 },
                        768: { items: 2 },
                        992: { items: 3 },
                    },
                });
            }
        }
    });
});

</script>

<style scoped>
.about-area {
    position: relative;
}

.about-media-wrap {
    position: relative;
}

.about-thumb {
    border-radius: 0;
    overflow: visible;
    border: 0;
    box-shadow: none;
}

.about-thumb img {
    width: 100%;
    height: auto;
    display: block;
}

.about-content h2 {
    font-size: clamp(1.6rem, 1.3rem + 1.15vw, 2.3rem);
    line-height: 1.2;
}

.about-content p {
    font-size: 1rem;
    line-height: 1.88;
    color: #4f5d6f;
}

.about-stats-row {
    margin-top: clamp(1rem, 1.2vw, 1.5rem);
}

.about-stat-card {
    height: 100%;
    background: transparent;
    border: 0;
    border-radius: 0;
    padding: 10px 8px;
    box-shadow: none;
    transition: none;
}

.about-stat-card:hover {
    transform: none;
    box-shadow: none;
}

.about-stat-value {
    font-size: clamp(1.8rem, 1.4rem + 1.2vw, 2.4rem);
    line-height: 1.1;
    font-weight: 800;
    color: #cc3333;
    margin-bottom: 0.6rem;
}

.about-stat-card h4 {
    font-size: 0.92rem;
    line-height: 1.45;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    margin: 0;
}

.section-heading--about {
    max-width: 780px;
    margin-inline: auto;
}

.section-heading--about h2 {
    font-size: clamp(1.5rem, 1.24rem + 1vw, 2.2rem);
    line-height: 1.24;
    margin-bottom: 0.5rem;
}

.section-heading--about p {
    font-size: 0.98rem;
    line-height: 1.82;
    max-width: 63ch;
    margin-inline: auto;
}

.cta-section {
    background: #f9f9f9;
}

.cta-panel {
    border: 1px solid rgba(204, 51, 51, 0.16);
    border-radius: 24px;
    background: #fff;
    box-shadow: 0 18px 34px rgba(15, 23, 42, 0.08);
    padding: clamp(24px, 2.3vw, 38px);
}

.cta-section h2 {
    font-size: clamp(1.55rem, 1.3rem + 1vw, 2.25rem);
    line-height: 1.25;
}

.cta-section p {
    font-size: 1rem;
    line-height: 1.85;
    max-width: 65ch;
    margin-inline: auto;
}

.cta-buttons .btn-primary {
    background: linear-gradient(135deg, #cc3333 0%, #e04444 100%);
    border: none;
    color: white;
    padding: 12px 30px;
    border-radius: 50px;
    font-weight: 600;
    transition: all 0.3s ease;
}

.cta-buttons .btn-primary:hover {
    background: linear-gradient(135deg, #e04444 0%, #cc3333 100%);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(204, 51, 51, 0.3);
}

.cta-buttons .btn-outline-secondary {
    border: 2px solid #e5e7eb;
    color: #1b1b1b;
    padding: 12px 30px;
    border-radius: 50px;
    font-weight: 600;
    background: white;
    transition: all 0.3s ease;
}

.cta-buttons .btn-outline-secondary:hover {
    border-color: #cc3333;
    color: #cc3333;
    background: white;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

@media (max-width: 991.98px) {
}

@media (max-width: 767.98px) {
    .about-thumb {
        border-radius: 0;
    }

    .about-content,
    .section-heading--about {
        text-align: center;
    }

    .about-stat-card {
        border-radius: 0;
        padding: 8px 6px;
    }

    .cta-panel {
        border-radius: 18px;
        padding: 18px;
    }

    .cta-buttons .btn-primary,
    .cta-buttons .btn-outline-secondary {
        width: 100%;
        margin-inline: 0 !important;
    }
}
</style>
