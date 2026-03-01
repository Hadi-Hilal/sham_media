<template>
    <SeoHead
        :title="`${getServiceTitle(service)} | ${seo.website_name}`"
        :description="getServiceDescription(service)"
        :image="service.image_link"
        :url="getServiceUrl(service)"
        type="service"
        :keywords="service.keywords || (service.category ? getCategoryName(service.category) : null)"
    />
    <app-layout>

        <div
            class="section breadcrumb-area overlay-dark d-flex align-items-center"
            :style="breadcrumbStyle"
        >
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center"><h2 class="text-white text-uppercase mb-3 ui-breadcrumb-title">
                            {{ getServiceTitle(service) }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link :href="route('home')" class="text-uppercase text-white">{{
                                            trans("Home")
                                        }}
                                    </Link>
                                </li>

                                <li class="breadcrumb-item">
                                    <Link :href="route('services.index')" class="text-uppercase text-white">
                                        {{ trans("Our Services") }}
                                    </Link>
                                </li>

                                <li class="breadcrumb-item text-white active"> {{ getServiceTitle(service) }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>

        </div>


        <!-- service details area start -->
        <section class="section service-details-area ptb_50">
            <div class="container">

                <div class="">
                    <div class="service-details">
                        <div class="service-details__card">

                            <div class="service-details__body">
                                <h2 class="service-details__title">{{ getServiceTitle(service) }}</h2>
                                <p v-if="getServiceDescription(service)" class="service-details__excerpt">
                                    {{ getServiceDescription(service) }}
                                </p>
                                <div class="service-details__content" v-html="service.content"></div>

                                <!-- Service Features Section -->
                                <section v-if="service.features && service.features.length > 0" class="features mt-5">
                                    <article
                                        v-for="(feature, index) in service.features"
                                        :key="feature.id"
                                        class="feature"
                                        :style="{ animationDelay: `${index * 0.1}s` }"
                                    >
                                        <div class="feature__head">
                                            <i :class="feature.icon || 'fas fa-check-circle'"></i>
                                            <h3>{{ getFeatureTitle(feature) }}</h3>
                                        </div>
                                        <p v-if="getFeatureDescription(feature)">
                                            {{ getFeatureDescription(feature) }}
                                        </p>
                                    </article>
                                </section>
                            </div>
                        </div>


                        <div
                            v-if="false"
                            class="next-prev-post mt-60 mb-80 d-none "
                            :class="{ 'rtl': locale === 'ar' }"
                        >
                            <!-- LTR: NEXT on left, PREV on right -->
                            <!-- RTL: PREV on left, NEXT on right -->
                            <div v-if="nextService" class="next-post post-wrap">
                                <Link :href="getServiceUrl(nextService)" class="btn btn-next"
                                      :aria-label="trans('Next service') + ': ' + getServiceTitle(nextService)"
                                      :title="trans('Next service') + ': ' + getServiceTitle(nextService)">
                                    <span v-if="locale !== 'ar'" class="btn-text">{{ trans("NEXT") }}</span>
                                    <span class="btn-icon-circle btn-icon-circle-next">
                                            <svg v-if="locale === 'ar'" width="20" height="20" viewBox="0 0 20 20"
                                                 fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12.5 5L7.5 10L12.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M7.5 5L2.5 10L7.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                            <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="none"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path d="M7.5 5L12.5 10L7.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M12.5 5L17.5 10L12.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                        </span>
                                    <span v-if="locale === 'ar'" class="btn-text">{{ trans("NEXT") }}</span>
                                </Link>
                            </div>
                            <div v-if="previousService" class="prev-post post-wrap">
                                <Link :href="getServiceUrl(previousService)" class="btn btn-prev"
                                      :aria-label="trans('Previous service') + ': ' + getServiceTitle(previousService)"
                                      :title="trans('Previous service') + ': ' + getServiceTitle(previousService)">
                                        <span v-if="locale !== 'ar'" class="btn-icon-circle btn-icon-circle-prev">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12.5 5L7.5 10L12.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M7.5 5L2.5 10L7.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                        </span>
                                    <span class="btn-text">{{ trans("PREV") }}</span>
                                    <span v-if="locale === 'ar'" class="btn-icon-circle btn-icon-circle-prev">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path d="M7.5 5L12.5 10L7.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M12.5 5L17.5 10L12.5 15" stroke="white" stroke-width="2.5"
                                                      stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                        </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>


                <div v-if="relatedProjects.length" class="portfolio-details-righ-widget mb-30 ">
                    <h3 class="mb-5 service-section-title">{{ trans('Related Projects') }}:</h3>
                    <div class="row related-projects-grid">
                        <div
                            v-for="item in relatedProjects"
                            :key="item.id"
                            class="service-client-item related-project-item mb-15 col-12 col-sm-6 col-lg-4"
                        >
                            <RelatedItem
                                :item="item"
                                route-name="projects.show"
                                :show-meta="true"
                            />
                        </div>

                    </div>
                </div>


            </div>
        </section>
        <!-- service details area end -->

        <section
            v-if="pricingPlans.length"
            id="pricing"
            class="section price-plan-area service-pricing-area bg-grey overflow-hidden ptb_50"
        >
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-7">
                        <div class="section-heading service-pricing-heading text-center">
                            <h2 class="service-section-title text-center">{{ trans('Service Pricing') }}</h2>
                            <p class="d-none d-sm-block mt-4">
                                {{ trans('Choose the plan that fits your needs and budget.') }}
                            </p>
                            <p class="d-block d-sm-none mt-4">
                                {{ trans('Plans tailored for your needs.') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="row justify-content-center">
                    <div class="col-12 col-lg-12">
                        <div class="row price-plan-wrapper">
                            <div
                                v-for="(plan, index) in pricingPlans"
                                :key="plan.id"
                                class="col-12 col-md-6 col-xl-4 mt-4 mt-md-0 d-flex"
                            >
                                <div
                                    :class="[
                                        'single-price-plan',
                                        `color-${(index % 3) + 1}`,
                                        'bg-hover',
                                        'hover-top',
                                        'text-center',
                                        'p-5',
                                        'service-pricing-card',
                                        plan.is_recommended ? 'active' : '',
                                    ]"
                                >
                                    <div class="plan-title service-pricing-card__title mb-2 mb-sm-3">
                                        <h3 class="mb-2">
                                            {{ getPricingTitle(plan) }}
                                            <sup v-if="!!plan.is_recommended">
                                                <span class="badge badge-pill badge-warning mt-3">
                                                    {{ trans('Most requested') }}
                                                </span>
                                            </sup>
                                        </h3>
                                        <p v-if="getPricingDesc(plan)">{{ getPricingDesc(plan) }}</p>
                                    </div>
                                    <div class="plan-price pb-2 pb-sm-3">
                                        <span class="h1 fw-7">{{ plan.price }}$</span>
                                        <sub v-if="plan.billing_cycle" class="validity text-muted fw-5">
                                            {{ formatBillingCycle(plan.billing_cycle) }}
                                        </sub>
                                    </div>
                                    <div v-if="plan.features && plan.features.length" class="plan-description service-pricing-card__features">
                                        <ul class="plan-features">
                                            <li
                                                v-for="feature in plan.features"
                                                :key="feature.id"
                                                :class="['py-2', 'd-flex', 'align-items-center', !feature.is_included ? 'text-muted' : '']"
                                            >
                                                <i
                                                    :class="[
                                                        'mx-1',
                                                        feature.is_included ? 'fas fa-check text-success' : 'fas fa-times text-danger'
                                                    ]"
                                                ></i>
                                                {{ feature.label || getFeatureName(feature) }}
                                            </li>
                                        </ul>
                                    </div>
                                    <div class="plan-button service-pricing-card__action">
                                        <a :href="getWhatsAppLink(plan)"
                                           target="_blank"
                                           rel="noopener noreferrer"
                                           class="btn btn-bordered mt-3"
                                           :aria-label="trans('Get Started with') + ' ' + getPricingTitle(plan)"
                                           :title="trans('Get Started with') + ' ' + getPricingTitle(plan)">
                                            <svg class="svg-inline--fa fa-whatsapp fa-w-14 mx-1" aria-hidden="true"
                                                 focusable="false" data-prefix="fab" data-icon="whatsapp" role="img"
                                                 xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                                                 data-fa-i2svg="">
                                                <path fill="currentColor"
                                                      d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
                                            </svg>
                                            {{ trans('Get Started') }}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section v-if="relatedServices.length" class="ptb_50">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="related-blogs mt-20 mt-xs-10">
                            <h3 class="mb-5 service-section-title">{{ trans('Related Services') }}:</h3>
                            <div class="row related-services-grid">
                                <div
                                    v-for="item in relatedServices"
                                    :key="item.id"
                                    class="col-12 col-sm-6 col-lg-4 mb-30 related-services-item"
                                >
                                    <ServiceCard :service="item"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </app-layout>
</template>

<script setup>
import {computed} from 'vue'
import {usePage, Link} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'
import RelatedItem from '@/Components/RelatedItem.vue'
import ServiceCard from '@/Components/ServiceCard.vue'
import SeoHead from '@/Components/SeoHead.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key;
const seo = computed(() => page.props.seo)
const settings = computed(() => page.props.settings || {})
const pricingPlans = computed(() => page.props.pricingPlans || [])

const breadcrumbStyle = computed(() => service.value?.image_link ? {backgroundImage: `url('${service.value.image_link}')`} : null)

const locale = computed(() => page.props.locale || 'en')
const service = computed(() => page.props.service)
const relatedServices = computed(() => page.props.relatedServices || [])
const relatedProjects = computed(() => page.props.relatedProjects || [])


const previousService = computed(() => page.props.previousService)
const nextService = computed(() => page.props.nextService)

// Helper function to safely get service URL
const getServiceUrl = (serviceItem) => {
    if (!serviceItem || !serviceItem.slug) {
        return '#'
    }
    try {
        return route('services.show', serviceItem.slug)
    } catch (e) {
        return '#'
    }
}


// Helpers to safely handle translatable title/description/category fields
const getServiceTitle = (serviceItem) => {
    if (!serviceItem || !serviceItem.title) {
        return ''
    }
    if (typeof serviceItem.title === 'string') {
        return serviceItem.title
    }
    if (typeof serviceItem.title === 'object') {
        return serviceItem.title[locale.value] ||
            serviceItem.title['en'] ||
            serviceItem.title[Object.keys(serviceItem.title)[0]] ||
            ''
    }
    return ''
}

const getServiceDescription = (serviceItem) => {
    if (!serviceItem || !serviceItem.description) {
        return ''
    }
    if (typeof serviceItem.description === 'string') {
        return serviceItem.description
    }
    if (typeof serviceItem.description === 'object') {
        return serviceItem.description[locale.value] ||
            serviceItem.description['en'] ||
            serviceItem.description[Object.keys(serviceItem.description)[0]] ||
            ''
    }
    return ''
}

const getCategoryName = (category) => {
    if (!category) return ''

    // Check for title field first (ServiceCategory uses title)
    if (category.title) {
        if (typeof category.title === 'string') {
            return category.title
        }
        if (typeof category.title === 'object') {
            return category.title[locale.value] || category.title['en'] || category.title[Object.keys(category.title)[0]] || ''
        }
    }

    // Fallback to name field (for compatibility)
    if (category.name) {
        if (typeof category.name === 'string') {
            return category.name
        }
        if (typeof category.name === 'object') {
            return category.name[locale.value] || category.name['en'] || category.name[Object.keys(category.name)[0]] || ''
        }
    }

    return ''
}

const getCategoryUrl = (category) => {
    if (!category || !category.slug) {
        return route('services.index')
    }
    try {
        return route('services.index', {category: category.slug})
    } catch (e) {
        return route('services.index')
    }
}

const translateField = (value) => {
    if (!value) return ''
    if (typeof value === 'string') return value
    const loc = locale.value
    if (typeof value === 'object' && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || ''
    }
    return ''
}

const getPricingTitle = (plan) => translateField(plan?.title) || plan?.title || ''
const getPricingDesc = (plan) => translateField(plan?.description) || plan?.description || ''
const getFeatureName = (feature) => translateField(feature?.name) || feature?.name || ''
const getFeatureTitle = (feature) => translateField(feature?.title) || feature?.title || ''
const getFeatureDescription = (feature) => translateField(feature?.description) || feature?.description || ''
const formatBillingCycle = (cycle) => {
    if (!cycle) return ''
    // Capitalize first letter to match translation keys (Monthly, Yearly)
    const capitalized = cycle.charAt(0).toUpperCase() + cycle.slice(1)
    return `/${trans(capitalized)}`
}

// Generate WhatsApp link with plan information
const getWhatsAppLink = (plan) => {
    const whatsappNumber = settings.value?.whatsapp


    // Extract digits from WhatsApp number
    const digits = String(whatsappNumber).replace(/\D/g, '')


    // Create a message with plan name
    const planTitle = getPricingTitle(plan)
    const serviceTitle = getServiceTitle(service.value)
    const message = encodeURIComponent(
        `${trans('Hello, I am interested in the')} "${planTitle}" ${trans('plan for')} "${serviceTitle}" ${trans('service')}.`
    )

    return `https://wa.me/${digits}?text=${message}`
}

</script>

<style scoped>

.breadcrumb__area .container {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    align-items: center;
}

.service-details {
    margin-bottom: 40px;
}

.service-details__card {
    background: #ffffff;
    border-radius: 32px;
    overflow: hidden;
    box-shadow: 0 18px 45px rgba(15, 25, 40, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.4);
}

.service-details__media img {
    width: 100%;
    height: 380px;
    object-fit: cover;
    transform: scale(1.03);
    transition: transform 0.8s ease;
}

.service-details__card:hover .service-details__media img {
    transform: scale(1.08);
}



.service-details__body {
    padding: clamp(20px, 2.4vw, 34px) clamp(18px, 2.2vw, 34px);
}

[dir="rtl"] .service-details__body {
    text-align: right;
}


.service-details__title {
    font-size: clamp(1.55rem, 1.25rem + 1.28vw, 2.2rem);
    line-height: 1.25;
    margin-bottom: 0.6rem;
    letter-spacing: 0;
    text-wrap: balance;
}

.service-details__excerpt {
    font-size: 1.03rem;
    color: #4a5764;
    margin-bottom: 1rem;
    line-height: 1.9;
    max-width: 72ch;
    text-wrap: pretty;
}

.service-details__content {
    color: #1e293b;
}

.service-details__content :deep(*) {
    letter-spacing: 0;
}

.service-details__content :deep(h1),
.service-details__content :deep(h2),
.service-details__content :deep(h3),
.service-details__content :deep(h4) {
    margin-top: 1.1em;
    margin-bottom: 0.45em;
    line-height: 1.32;
    color: #0f172a;
    text-wrap: balance;
}

.service-details__content :deep(h2) {
    font-size: clamp(1.32rem, 1.15rem + 0.74vw, 1.78rem);
}

.service-details__content :deep(h3) {
    font-size: clamp(1.14rem, 1.04rem + 0.45vw, 1.38rem);
}

.service-details__content :deep(p) {
    margin-bottom: 0.8rem;
    color: #1e293b;
    font-size: 1rem;
    line-height: 1.95;
    text-wrap: pretty;
}

.service-details__content :deep(ul),
.service-details__content :deep(ol) {
    padding-left: 20px;
    margin-bottom: 0.95rem;
}

.service-details__content :deep(li) {
    font-size: 0.98rem;
    line-height: 1.9;
    margin-bottom: 0.3rem;
}

.service-details__content :deep(strong) {
    font-weight: 700;
    color: #0f172a;
}

.service-details__content :deep(blockquote) {
    margin: 1rem 0;
    padding: 0.8rem 1rem;
    border-inline-start: 3px solid rgba(204, 51, 51, 0.45);
    background: rgba(204, 51, 51, 0.06);
    border-radius: 8px;
}

[dir="rtl"] .service-details__content :deep(ul),
[dir="rtl"] .service-details__content :deep(ol) {
    padding-left: 0;
    padding-right: 20px;
}


.latest-blog__item-media a img {
    width: 100%;
    height: 230px;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.related-blogs .latest-blog__item-slide.service-card--compact:hover
.latest-blog__item-media a img {
    transform: scale(1.06);
}

.latest-blog__item-text.service-card {
    padding: 18px 18px 20px;
}

.service-card__date {
    font-size: 12px;
    color: #6b7280;
}

.service-card__readmore {
    margin-top: 8px;
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
}

.service-card__readmore i {
    font-size: 12px;
    margin-inline-start: 8px;
}

@media (max-width: 991.98px) {
    .service-details__media img {
        height: 280px;
    }

    .service-details__title {
        font-size: 24px;
    }
}

.portfolio-details-righ-widget .title {
    font-size: 20px;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 16px;
}

.portfolio-details-righ-widget .nav-pills {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.portfolio-details-righ-widget .nav-pills :deep(.nav-link) {
    border: 1px solid rgba(204, 51, 51, 0.25);
    color: #0f172a;
    background: #fff;
    border-radius: 8px;
    padding: 10px 16px;
    font-weight: 500;
    transition: all 0.25s ease;
    text-align: left;
}

[dir="rtl"] .portfolio-details-righ-widget .nav-pills :deep(.nav-link) {
    text-align: right;
}

.portfolio-details-righ-widget .nav-pills :deep(.nav-link:hover) {
    border-color: #cc3333;
    color: #cc3333;
    background: rgba(204, 51, 51, 0.05);
    box-shadow: 0 4px 12px rgba(204, 51, 51, 0.1);
}

.service-clients-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.service-client-item .client-link,
.service-client-item .client-info {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px;
    border-radius: 12px;
    background: #f8fafc;
    transition: all 0.3s ease;
    text-decoration: none;
    color: inherit;
}

.service-client-item .client-link:hover {
    background: #f1f5f9;
    transform: translateX(5px);
}


[dir="rtl"] .plan-features li {
    text-align: right;
}

[dir="rtl"] .plan-features li i {
    margin-right: 0;
    margin-left: 0.5rem;
}


[dir="rtl"] .service-client-item .client-link:hover {
    transform: translateX(-5px);
}

.features {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin-bottom: 22px;
}

.feature {
    background: var(--surface, #ffffff);
    border: 1px solid var(--border, rgba(0, 0, 0, 0.1));
    border-radius: 16px;
    padding: 18px 16px;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    animation: rise 0.7s ease both;
}

.feature__head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 0.15rem;
}

.feature i {
    width: 40px;
    height: 40px;
    border-radius: 11px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #cc3333;
    background: rgba(204, 51, 51, 0.12);
    font-size: 1rem;
    flex: 0 0 auto;
}

.feature h3 {
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.4;
    font-weight: 600;
}

.feature p {
    margin: 0.55rem 0 0;
    color: var(--muted, #64748b);
    font-size: 0.94rem;
    line-height: 1.85;
}

.feature:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(20, 49, 27, 0.13);
}

.service-section-title {
    font-size: clamp(1.28rem, 1.12rem + 0.76vw, 1.8rem);
    line-height: 1.3;
    letter-spacing: 0;
    text-wrap: balance;
}

.service-pricing-area {
    position: relative;
}

.service-pricing-heading {
    max-width: 740px;
    margin-inline: auto;
}

.service-pricing-heading p {
    max-width: 60ch;
    margin-inline: auto;
    line-height: 1.85;
}

.price-plan-wrapper {
    row-gap: 1.1rem;
}

.service-pricing-card {
    width: 100%;
    border-radius: 22px;
    border: 1px solid rgba(204, 51, 51, 0.15);
    box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
    padding: 1.5rem 1.2rem !important;
    display: flex;
    flex-direction: column;
    text-align: start !important;
}

.service-pricing-card.active {
    transform: translateY(-2px);
}

.service-pricing-card__title h3 {
    font-size: clamp(1.15rem, 1.03rem + 0.5vw, 1.46rem);
    line-height: 1.35;
    margin-bottom: 0.45rem !important;
}

.service-pricing-card__title p {
    font-size: 0.93rem;
    line-height: 1.7;
    margin-bottom: 0;
    color: #596579;
}

.service-pricing-card .plan-price {
    margin: 0.35rem 0 0.5rem;
    padding-bottom: 0.4rem !important;
}

.service-pricing-card .plan-price .h1 {
    font-size: clamp(1.75rem, 1.45rem + 1.3vw, 2.55rem);
    line-height: 1.1;
}

.service-pricing-card .validity {
    font-size: 0.86rem;
    margin-inline-start: 0.25rem;
}

.service-pricing-card__features {
    flex: 1 1 auto;
}

.service-pricing-card__features .plan-features {
    margin: 0;
    padding: 0;
    list-style: none;
}

.service-pricing-card__features .plan-features li {
    padding-block: 0.45rem !important;
    font-size: 0.94rem;
    line-height: 1.7;
    border-bottom: 1px dashed rgba(15, 23, 42, 0.08);
}

.service-pricing-card__features .plan-features li:last-child {
    border-bottom: 0;
}

.service-pricing-card__features .plan-features li i {
    width: 18px;
    text-align: center;
}

.service-pricing-card__action {
    margin-top: 0.7rem;
}

.service-pricing-card__action .btn {
    width: 100%;
    min-height: 46px;
    border-radius: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.93rem;
    font-weight: 600;
    line-height: 1.2;
}

[dir="rtl"] .service-pricing-card {
    text-align: right !important;
}

.related-projects-grid,
.related-services-grid {
    --bs-gutter-x: 1rem;
    --bs-gutter-y: 1rem;
}

.related-project-item,
.related-services-item {
    display: flex;
    margin-bottom: 0 !important;
}

.related-project-item :deep(.related-item-card),
.related-services-item :deep(.service-card) {
    width: 100%;
    height: 100%;
}

.related-services-item :deep(.service-card__panel) {
    width: 100%;
}

@keyframes rise {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (max-width: 992px) {
    .features {
        grid-template-columns: repeat(2, 1fr);
    }

    .service-details__title {
        font-size: clamp(1.4rem, 1.2rem + 1vw, 1.9rem);
    }

    .service-pricing-card {
        border-radius: 18px;
        padding: 1.25rem 1rem !important;
    }
}

@media (max-width: 768px) {
    .features {
        grid-template-columns: 1fr;
    }

    .feature i {
        width: 36px;
        height: 36px;
        font-size: 0.92rem;
    }

    .feature h3 {
        font-size: 0.98rem;
        line-height: 1.38;
    }

    .feature p {
        font-size: 0.89rem;
    }

    .service-details__excerpt,
    .service-details__content :deep(p),
    .service-details__content :deep(li) {
        font-size: 0.95rem;
    }

    .related-projects-grid,
    .related-services-grid {
        --bs-gutter-x: 0.85rem;
        --bs-gutter-y: 0.85rem;
    }

    .related-project-item :deep(.related-item-card) {
        border-radius: 14px;
        padding: 14px !important;
    }

    .related-project-item :deep(.service-card__icon-img) {
        width: 120px;
        height: 82px;
    }

    .related-project-item :deep(h3) {
        font-size: 0.98rem;
        line-height: 1.45;
        margin-block: 0.7rem !important;
    }

    .related-project-item :deep(.service-card__desc) {
        min-height: 0;
        font-size: 0.89rem;
        line-height: 1.7;
    }

    .related-project-item :deep(.related-item__meta) {
        font-size: 0.83rem;
        line-height: 1.6;
        gap: 2px;
    }

    .related-project-item :deep(.service-card__btn),
    .related-services-item :deep(.service-card__btn) {
        width: 100%;
        justify-content: center;
        padding: 8px 12px;
        font-size: 0.87rem;
    }

    .related-services-item :deep(.service-card__panel) {
        border-radius: 14px;
        padding: 16px !important;
    }

    .related-services-item :deep(.service-card__icon),
    .related-services-item :deep(.service-card__icon-img) {
        width: 96px;
        height: 96px;
    }

    .related-services-item :deep(h3) {
        font-size: 1rem;
        line-height: 1.4;
        margin-block: 0.7rem !important;
    }

    .related-services-item :deep(.service-card__desc) {
        min-height: 0;
        font-size: 0.9rem;
        line-height: 1.75;
    }
}
</style>
