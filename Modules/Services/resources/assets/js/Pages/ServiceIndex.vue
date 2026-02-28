<template>
    <SeoHead
        :title="`${trans('Our Services')} | ${seo.website_name}`"
        :description="`${trans('Explore our comprehensive range of digital services')} - ${seo.website_desc || ''}`"
        type="website"
    />
    <app-layout>
        <div
            class="section breadcrumb-area overlay-dark d-flex align-items-center"
            :style="breadcrumbStyle"
        >
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center"><h2 class="text-white text-uppercase mb-3">
                            {{ trans("Our Services") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">        <Link :href="route('home')" class="text-uppercase text-white">{{
                                                        trans("Home")
                                                    }}</Link></li>
                                <li class="breadcrumb-item text-white active">{{ trans("Our Services") }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <!-- services area start -->
        <section id="service" class="section service-area ptb_100">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-7">
                        <div class="section-heading text-center">
                            <h2>{{ trans('Our Services') }}</h2>
                            <p class="d-none d-sm-block mt-4">
                                {{ trans('Explore our services tailored to your business goals and growth') }}
                            </p>
                            <p class="d-block d-sm-none mt-4">
                                {{ trans('Explore our services tailored to your business goals and growth') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div v-if="categories.length" class="row mb-5">
                    <div class="col-12">
                        <ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center">
                            <li class="nav-item">
                                <Link
                                    :href="route('services.index')"
                                    class="nav-link"
                                    :class="{ active: !activeCategorySlug }"
                                >
                                    {{ trans('All') }}
                                </Link>
                            </li>
                            <li
                                v-for="category in categories"
                                :key="category.id || category.slug"
                                class="nav-item"
                            >
                                <Link
                                    :href="getCategoryUrl(category)"
                                    class="nav-link"
                                    :class="{ active: activeCategorySlug === category.slug }"
                                >
                                    {{ getCategoryName(category) }}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="row mb-minus-30 services-grid">
                    <template v-if="services.data && services.data.length > 0">
                        <div v-for="service in services.data" :key="service.id" class="col-12 col-md-6 col-lg-4 mb-30">
                            <ServiceCard :service="service" :highlight="searchQuery"/>
                        </div>
                    </template>
                    <template v-else>
                        <div class="col-12">
                            <div class="text-center py-5">
                                <h3 class="text-muted">{{ trans("No services found") }}
                                    <i class="fas fa-times text-danger"></i>
                                </h3>
                            </div>
                        </div>
                    </template>
                </div>

                <div v-if="services.last_page > 1" class="row">
                    <div class="col-12">
                        <ul class="pagination justify-content-center">
                            <li :class="[{ disabled: !pagination.prev }, 'px-1']">
                                <Link v-if="pagination.prev" :href="pagination.prev" aria-label="Previous">
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-right' : 'fas fa-arrow-left'"></i>
                                </Link>
                                <a v-else aria-label="Previous">
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-right' : 'fas fa-arrow-left'"></i>
                                </a>
                            </li>
                            <li
                                v-for="link in pagination.pages"
                                :key="link.label"
                                :class="['px-1', link.active ? 'active' : '']"
                            >
                                <Link :href="link.url" :aria-label="trans('Go to page') + ' ' + link.label" :title="trans('Go to page') + ' ' + link.label">{{ link.label }}</Link>
                            </li>
                            <li :class="[{ disabled: !pagination.next }, 'px-1']">
                                <Link v-if="pagination.next" :href="pagination.next" aria-label="Next">
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-left' : 'fas fa-arrow-right'"></i>
                                </Link>
                                <a v-else aria-label="Next">
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-left' : 'fas fa-arrow-right'"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
        <!-- services area end -->

    </app-layout>
</template>

<script setup>
import {computed} from 'vue'
import {usePage, Link} from '@inertiajs/vue3'
import SeoHead from '@/Components/SeoHead.vue'
import AppLayout from '@/Layouts/App.vue'
import ServiceCard from '@/Components/ServiceCard.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key;
const seo = computed(() => page.props.seo)
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)
const categories = computed(() => page.props.categories || [])
const filters = computed(() => page.props.filters || {})
const searchQuery = computed(() => String(filters.value.search || '').trim())
// Do NOT mutate page.props.services; return a derived, immutable copy instead
const services = computed(() => {
    const source = page.props.services || {data: [], links: [], last_page: 1}
    const data = Array.isArray(source.data)
        ? source.data.filter(service => service && service.id)
        : []
    // Return a shallow copy with filtered data to avoid reactive feedback loops
    return {
        ...source,
        data,
    }
})

const locale = computed(() => page.props.locale || 'en')
const activeCategorySlug = computed(() => filters.value.category || '')

const translateField = (value) => {
    if (!value) return ''
    if (typeof value === 'string') return value
    const loc = locale.value
    if (typeof value === 'object' && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || ''
    }
    return ''
}

const getCategoryName = (category) => translateField(category?.title) || category?.title || ''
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

const pagination = computed(() => {
    const links = services.value?.links || []
    const pages = links
        .slice(1, -1)
        .filter((link) => link.url && /^[0-9]+$/.test(link.label))
    return {
        prev: links[0]?.url || null,
        next: links[links.length - 1]?.url || null,
        pages,
    }
})


</script>

<style scoped>


.breadcrumb__area .container {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    align-items: center;
}

.nav-pills :deep(.nav-link) {
    border: 1px solid rgba(204, 51, 51, 0.25);
    color: #0f172a;
    background: #fff;
    border-radius: 999px;
    padding: 8px 18px;
    font-weight: 600;
    transition: all 0.25s ease;
    margin: 5px ;
}

.nav-pills :deep(.nav-link:hover) {
    border-color: #cc3333;
    color: #cc3333;
    box-shadow: 0 8px 20px rgba(204, 51, 51, 0.15);
}

.nav-pills :deep(.nav-link.active) {
    background: #cc3333;
    border-color: #cc3333;
    color: #fff;
    box-shadow: 0 12px 24px rgba(204, 51, 51, 0.25);
}

.services-grid {
    row-gap: 24px;
}

.section-heading {
    margin-bottom: 18px;
}

:deep(.service-card) {
    border-radius: 24px;
    overflow: hidden;
    background: #fff;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

:deep(.service-card:hover) {
    transform: translateY(-6px);
    box-shadow: 0 20px 45px rgba(204, 51, 51, 0.18);
}

:deep(.service-card .readmore) {
    color: #cc3333;
    font-weight: 600;
}

:deep(.service-card .readmore i) {
    color: #cc3333;
}
</style>
