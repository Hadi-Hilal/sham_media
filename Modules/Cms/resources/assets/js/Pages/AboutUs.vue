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
                            <h2 class="text-white text-uppercase mb-3">{{ trans('About Us') }}</h2>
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
                <div class="row justify-content-between align-items-center">
                    <div class="col-12 col-lg-6">
                        <!-- About Thumb -->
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
                    <div class="col-12 col-lg-6">
                        <!-- About Content -->
                        <div class="about-content section-heading text-center text-lg-left pl-md-4 mt-5 mt-lg-0 mb-0">
                            <h2 class="mb-3">{{ trans("Your Partner In Success") }}</h2>
                            <p>
                                {{ trans('Sham Media is your ideal destination for providing integrated and innovative solutions in the world of marketing and advertising. We work to achieve your vision through professional services that include high-quality photography and editing, thoughtful digital marketing, and efficient social media campaign management that ensures your digital excellence.') }}
                            </p>
                            <br>
                            <p>
                                {{ trans('We also provide advanced programming solutions, creative motion graphics designs, and 3D engineering designs that add a unique touch to your projects. Our goal is to enhance your brand identity in a professional manner that reflects your ambitions and achieves the success you deserve.') }}
                            </p>
                            <!-- Counter Area -->
                            <div class="couter-area mt-5">
                                <!-- Single Counter -->
                                <div class="single-counter d-block d-md-inline-block m-4 m-md-2">
                                    <div class="counter-inner">
                                        <!-- Counter Item -->
                                        <div class="counter-item d-inline-block mb-3">
                                            <span class="counter color-1 fw-7">{{ settings.happy_clients || 17 }}</span><span class="color-1 fw-7">+</span>
                                        </div>
                                    </div>
                                    <h4 class="text-uppercase fw-7">{{ trans('Happy Clients') }}</h4>
                                </div>
                                <!-- Single Counter -->
                                <div class="single-counter d-block d-md-inline-block m-4 m-md-2">
                                    <div class="counter-inner">
                                        <!-- Counter Item -->
                                        <div class="counter-item d-inline-block mb-3">
                                            <span class="counter color-2 fw-7">{{ settings.projects_completed || 30 }}</span><span class="color-2 fw-7">+</span>
                                        </div>
                                    </div>
                                    <h4 class="text-uppercase fw-7">{{ trans('Projects Completed') }}</h4>
                                </div>
                                <!-- Single Counter -->
                                <div class="single-counter d-block d-md-inline-block m-4 m-md-2">
                                    <div class="counter-inner">
                                        <!-- Counter Item -->
                                        <div class="counter-item d-inline-block mb-3">
                                            <span class="counter color-3 fw-7">{{ settings.running_projects || 20 }}</span><span class="color-3 fw-7">+</span>
                                        </div>
                                    </div>
                                    <h4 class="text-uppercase fw-7">{{ trans('Running Projects') }}</h4>
                                </div>
                            </div>
                        </div>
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
                        <div class="section-heading text-center">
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

.cta-section {
    background: #f9f9f9;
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
</style>

