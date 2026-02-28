<template>
    <Head>
        <title>{{ trans('Our Clients') }} | {{ seo.website_name }}</title>
    </Head>
    <app-layout>
        <!-- Banner / breadcrumb -->
        <div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" :style="breadcrumbStyle">
            <div class="container">
                <div class="row align-items-center justify-content-center m-auto">
                    <div class="col-12">
                        <div class="breadcrumb__content text-center">
                            <div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5">
                                <h1 class="breadcrumb__title wow fadeIn animated" data-wow-delay=".1s">
                                    {{ trans('Our Clients') }}
                                </h1>
                            </div>
                            <div class="breadcrumb__menu wow fadeIn animated d-none d-md-block" data-wow-delay=".5s">
                                <nav>
                                    <ul>
                                        <li>
                                            <span>
                                                <Link :href="route('home')">
                                                    {{ trans('Home') }}
                                                </Link>
                                            </span>
                                        </li>
                                        <li class="active">
                                            <span>{{ trans('Our Clients') }}</span>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Clients grid -->
        <section
            v-if="clients && clients.length"
            class="clients-grid overflow-hidden section-space"
        >
            <div class="container">
                <div class="row mb-30">
                    <div class="col-12 d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <h3 class="clients-grid__headline mb-0">
                            {{ trans('A glimpse of the partners who trust us') }}
                        </h3>
                        <span class="clients-grid__tag">
                            {{ trans('More than 1500+ active clients across Syria') }}
                        </span>
                    </div>
                </div>

                <div v-if="clientCategories.length" class="row mb-40">
                    <div class="col-12">
                        <ul class="nav nav-pills clients-tabs flex-wrap gap-2">
                            <li class="nav-item">
                                <button
                                    type="button"
                                    class="nav-link"
                                    :class="{ active: !activeCategoryId }"
                                    @click="setActiveCategory(null)"
                                    :aria-label="trans('Show all clients')"
                                    :title="trans('Show all clients')"
                                >
                                    {{ trans('All') }}
                                </button>
                            </li>
                            <li
                                v-for="category in clientCategories"
                                :key="category.id"
                                class="nav-item"
                            >
                                <button
                                    type="button"
                                    class="nav-link"
                                    :class="{ active: isActiveCategory(category.id) }"
                                    @click="setActiveCategory(category.id)"
                                    :aria-label="trans('Filter clients by') + ': ' + translatedCategoryName(category)"
                                    :title="trans('Filter clients by') + ': ' + translatedCategoryName(category)"
                                >
                                    {{ translatedCategoryName(category) }}
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                <div class="row g-4">
                    <div
                        v-for="(client, index) in filteredClients"
                        :key="client.id || index"
                        class="col-6 col-sm-4 col-md-3 "
                    >
                        <div
                            class="client-card service-card-data wow fadeInUp animated"
                            :data-wow-delay="0.1 + index * 0.05 + 's'"
                        >
                            <div class="service-card-inner">
                                <div class="service-card-front">
                                    <div
                                        v-if="client.image"
                                        class="client-card__logo-wrapper"
                                    >
                                        <img
                                            :src="storagePath + client.image"
                                            :alt="translatedClientName(client)"
                                            class="client-card__logo"
                                            loading="lazy"
                                        >
                                    </div>
                                </div>
                                <div class="service-card-back">
                                    <div class="client-card__back-content text-center">
                                        <h4 class="client-card__name text-white mb-2">
                                            {{ translatedClientName(client) }}
                                               <span
                                            v-if="client.link"
                                            class="client-card__meta single mt-1"
                                        >
                                            <a
                                                :href="client.link"
                                                target="_blank"
                                                rel="noopener"
                                                :aria-label="trans('Visit') + ' ' + translatedClientName(client) + ' ' + trans('website')"
                                                :title="trans('Visit') + ' ' + translatedClientName(client) + ' ' + trans('website')"
                                            >
                                                <i class="fa-solid fa-arrow-up-right-from-square me-1" aria-hidden="true"></i>

                                            </a>
                                        </span>
                                        </h4>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="latest-cta2__area section-space bg-cover p-relative overflow-hidden banner-home-bg page-banner"
             :data-background="asset_path + 'images/about-us/about_banner.jpg'"
             style="background-image: url('/images/about-us/about_banner.jpg'); height: 250px" >
             <div class="banner-overlay"></div>
        <div class="container overflow-hidden position-relative z-index-1">
            <div class="row">
                <div class="col-xl-12">
                    <div class="latest-cta2__content text-center">
                        <h2 class="latest-cta2__content-title">{{trans('Become our next success story')}}💪🏻</h2>
                        <Link  :href="route('contact-us')" class="rr-btn" :aria-label="trans('Contact Us')" :title="trans('Contact Us')">{{trans('Contact Us')}}</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </app-layout>
</template>

<script setup>
import {computed, ref} from 'vue'
import {Head, Link, usePage} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const seo = computed(() => page.props.seo || {})
const locale = computed(() => page.props.locale)
const settings = computed(() => page.props.settings || {})
const clients = computed(() => page.props.clients || [])
const clientCategories = computed(() => page.props.client_categories || [])
const storagePath = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storagePath.value}${settings.value.breadcrumb_img}')` } : null)

const asset_path = computed(() => page.props.asset_path || [])

const activeCategoryId = ref(null)

const setActiveCategory = (categoryId) => {
    activeCategoryId.value = categoryId
}

const isActiveCategory = (categoryId) => String(activeCategoryId.value) === String(categoryId)

const filteredClients = computed(() => {
    if (!activeCategoryId.value) {
        return clients.value
    }

    return clients.value.filter((client) => String(client.client_category_id) === String(activeCategoryId.value))
})

const translatedClientName = (client) => {
    const value = client?.name

    if (!value) {
        return ''
    }

    if (typeof value === 'string') {
        return value
    }

    // Spatie translatable: JSON stored as object
    const loc = locale.value
    if (typeof value === 'object' && value !== null) {
        if (value[loc]) {
            return value[loc]
        }
    }

    return ''
}

const translatedCategoryName = (category) => {
    const value = category?.name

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
    }

    return ''
}
</script>



