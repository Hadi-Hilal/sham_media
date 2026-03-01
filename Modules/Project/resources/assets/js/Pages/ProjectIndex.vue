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
                            <h2 class="text-white text-uppercase mb-3 ui-breadcrumb-title">{{ trans("Our Projects") }}</h2>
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
                        <ul class="nav nav-pills clients-tabs ui-pill-nav flex-wrap gap-2 justify-content-center">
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
                <div class="row project-grid">
                    <template v-if="projects.data && projects.data.length">
                        <div
                            v-for="project in projects.data"
                            :key="project.id"
                            class="col-12 col-md-6 col-lg-4 project-grid__col"
                        >
                            <!-- Single Case Studies -->
                            <div class="single-case-studies">
                                <!-- Case Studies Thumb -->
                                <Link :href="route('projects.show', project.slug)" class="project-card__thumb">
                                    <img :src="project.image_link" :alt="translateField(project.title)">
                                </Link>
                                <div class="project-card__body">
                                    <h3 class="project-card__title mb-2">
                                        <Link :href="route('projects.show', project.slug)">
                                            {{ truncate(translateField(project.title), 55) }}
                                        </Link>
                                    </h3>
                                    <p v-if="translateField(project.description)" class="project-card__desc mb-0">
                                        {{ truncate(translateField(project.description), 95) }}
                                    </p>
                                </div>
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
                        <ul class="pagination ui-pagination justify-content-center">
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
.project-grid {
    --bs-gutter-x: 1rem;
    --bs-gutter-y: 1.9rem;
}

.project-grid__col {
    margin-bottom: 1.9rem;
}

@media (max-width: 767.98px) {
    .project-grid {
        --bs-gutter-y: 1.35rem;
    }

    .project-grid__col {
        margin-bottom: 1.35rem;
    }
}

.breadcrumb-content h2 {
    margin-bottom: 0.5rem;
}

.single-case-studies {
    height: 100%;
    background: #fff;
    border: 1px solid rgba(204, 51, 51, 0.12);
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 12px 26px rgba(15, 23, 42, 0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.single-case-studies:hover {
    transform: translateY(-4px);
    border-color: rgba(204, 51, 51, 0.28);
    box-shadow: 0 18px 32px rgba(15, 23, 42, 0.12);
}

.project-card__thumb {
    display: block;
}

.project-card__thumb img {
    width: 100%;
    height: 225px;
    object-fit: cover;
    display: block;
    filter: none !important;
    -webkit-filter: none !important;
    opacity: 1 !important;
    transform: none !important;
}

.single-case-studies:hover .project-card__thumb img,
.single-case-studies:active .project-card__thumb img,
.single-case-studies:focus-within .project-card__thumb img {
    filter: none !important;
    -webkit-filter: none !important;
    opacity: 1 !important;
    transform: none !important;
}

.project-card__body {
    padding: 14px 14px 16px;
}

.project-card__title {
    font-size: 1.06rem;
    line-height: 1.4;
    margin: 0;
    min-height: calc(1.4em * 2);
}

.project-card__title a {
    color: #111827;
    text-decoration: none;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.project-card__title a:hover {
    color: #cc3333;
}

.project-card__desc {
    font-size: 0.92rem;
    line-height: 1.75;
    color: #5b6678;
    min-height: calc(1.75em * 3);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

@media (max-width: 767.98px) {
    .project-card__thumb img {
        height: 205px;
    }

    .project-card__body {
        padding: 12px 12px 14px;
    }

    .project-card__title {
        font-size: 0.98rem;
        min-height: calc(1.4em * 2);
    }

    .project-card__desc {
        font-size: 0.88rem;
        line-height: 1.7;
        min-height: calc(1.7em * 3);
    }
}

</style>
