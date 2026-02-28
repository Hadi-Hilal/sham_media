<template>
    <SeoHead
        :title="`${trans('Projects')} | ${seo.website_name}`"
        :description="`${trans('Browse our portfolio of projects and case studies')} - ${seo.website_desc || ''}`"
        type="website"
    />
    <app-layout>
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3">{{ trans("Our Projects") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">
                                        {{ trans("Home") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans("Our Projects") }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- ***** Projects Area Start ***** -->
        <section id="projects" class="section case-studies ptb_100">
            <div class="container">
                <div v-if="serviceFilters.length" class="row mb-5">
                    <div class="col-12">
                        <ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center">
                            <li class="nav-item">
                                <button
                                    type="button"
                                    class="nav-link"
                                    :class="{ active: activeServiceFilter === 'all' }"
                                    @click="handleFilterChange('all')"
                                    :aria-label="trans('Show all projects')"
                                    :title="trans('Show all projects')"
                                >
                                    {{ trans('All') }}
                                </button>
                            </li>
                            <li
                                v-for="filter in serviceFilters"
                                :key="filter.slug"
                                class="nav-item"
                            >
                                <button
                                    type="button"
                                    class="nav-link"
                                    :class="{ active: activeServiceFilter === filter.slug }"
                                    @click="handleFilterChange(filter.slug)"
                                    :aria-label="trans('Filter projects by') + ': ' + filter.title"
                                    :title="trans('Filter projects by') + ': ' + filter.title"
                                >
                                    {{ filter.title }}
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="row">
                    <template v-if="projects.data && projects.data.length">
                        <div
                            v-for="(project, index) in projects.data"
                            :key="project.id"
                            :class="['col-12', 'col-md-6', 'col-lg-4', index % 3 !== 2 ? 'res-margin' : '']"
                        >
                            <!-- Single Case Studies -->
                            <div class="single-case-studies">
                                <!-- Case Studies Thumb -->
                                <Link :href="route('projects.show', project.slug)">
                                    <img :src="project.image_link" :alt="translateField(project.title)">
                                </Link>
                                <!-- Case Studies Overlay -->
                                <Link :href="route('projects.show', project.slug)" class="case-studies-overlay">
                                    <!-- Overlay Text -->
                                    <span class="overlay-text text-center p-3">
                                        <h3 class="text-white mb-3">{{ truncate(translateField(project.title), 50) }}</h3>
                                        <p class="text-white">{{ truncate(translateField(project.description), 75) }}</p>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <div class="col-12">
                            <div class="text-center py-5">
                                <h3 class="text-muted">
                                    {{ trans("No projects found") }}
                                    <i class="fa fa-times text-danger"></i>
                                </h3>
                            </div>
                        </div>
                    </template>
                </div>

                <div v-if="projects.last_page > 1" class="row">
                    <div class="col-12">
                        <!-- Pagination -->
                        <ul class="pagination justify-content-center">
                            <li :class="['px-1', !pagination.prev ? 'disabled' : '']">
                                <Link
                                    v-if="pagination.prev"
                                    :href="pagination.prev"
                                    aria-label="Previous"
                                >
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
                            <li :class="['px-1', !pagination.next ? 'disabled' : '']">
                                <Link
                                    v-if="pagination.next"
                                    :href="pagination.next"
                                    aria-label="Next"
                                >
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
        <!-- ***** Projects Area End ***** -->

    </app-layout>
</template>

<script setup>
import {computed} from 'vue'
import {usePage, Link, router} from '@inertiajs/vue3'
import SeoHead from '@/Components/SeoHead.vue'
import AppLayout from '@/Layouts/App.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key;
const seo = computed(() => page.props.seo)
const locale = computed(() => page.props.locale || 'en')
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)
const projects = computed(() => page.props.projects || { data: [], links: [], last_page: 1 })
const services = computed(() => page.props.services || [])

// Get active filter from URL query parameter
const activeServiceFilter = computed(() => {
    const urlParams = new URLSearchParams(window.location.search)
    return urlParams.get('service') || 'all'
})

// Use services from backend instead of computing from projects
const serviceFilters = computed(() => {
    return services.value.map(service => ({
        slug: service.slug,
        id: service.id,
        title: translateField(service.title) || service.title || service.slug
    }))
})

// Filter handler - navigate with query parameter
const handleFilterChange = (filterValue) => {
    const url = new URL(window.location.href)
    const params = new URLSearchParams(url.search)
    
    if (filterValue === 'all') {
        params.delete('service')
    } else {
        params.set('service', filterValue)
    }
    
    // Build query object for Inertia
    const query = {}
    params.forEach((val, key) => {
        query[key] = val
    })
    
    // Use current pathname
    const routePath = url.pathname
    
    router.get(routePath, query, {
        preserveState: true,
        preserveScroll: true,
        replace: true
    })
}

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
        if (value['en']) {
            return value['en']
        }
        return value[Object.keys(value)[0]] || ''
    }
    return ''
}

const truncate = (text, length = 100) => {
    if (!text) return ''
    return text.length > length ? `${text.slice(0, length)}...` : text
}


const pagination = computed(() => {
    const links = projects.value?.links || []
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
.res-margin {
    margin-bottom: 30px;
}

@media (max-width: 991px) {
    .res-margin {
        margin-bottom: 30px;
    }
}

@media (max-width: 767px) {
    .res-margin {
        margin-bottom: 30px;
    }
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

</style>
