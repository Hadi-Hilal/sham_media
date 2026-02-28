<template>
    <SeoHead
        :title="`${trans('Blogs')} | ${seo.website_name}`"
        :description="`${trans('Browse our latest blog posts and articles')} - ${seo.website_desc || ''}`"
        type="website"
    />
    <app-layout>
        <!-- ***** Breadcrumb Area Start ***** -->
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <!-- Breamcrumb Content -->
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3 breadcrumb-title">{{ trans("Blogs") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center flex-wrap">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">
                                        {{ trans("Home") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans("Blogs") }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Breadcrumb Area End ***** -->

        <!-- ***** Blog Area Start ***** -->
        <section id="blog" class="section blog-area ptb_100">
            <div class="container">
                <div v-if="categories.length" class="row mb-4 mb-md-5">
                    <div class="col-12">
                        <div class="category-tabs-wrapper">
                            <ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center category-tabs">
                            <li class="nav-item">
                                <Link
                                    :href="route('blogs.index')"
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
                </div>
                <div class="row">
                    <template v-if="blogs.data && blogs.data.length > 0">
                        <div
                            v-for="(blog, index) in blogs.data"
                            :key="blog.id"
                            :class="['col-12', 'col-md-6', 'col-lg-4', index % 3 !== 2 ? 'res-margin' : '']"
                        >
                            <!-- Single Blog -->
                            <div class="single-blog">
                                <!-- Blog Thumb -->
                                <div class="blog-thumb">
                                    <Link :href="getBlogUrl(blog)">
                                        <img :src="blog.image_link" :alt="getBlogTitle(blog)">
                                    </Link>
                                </div>
                                <!-- Blog Content -->
                                <div class="blog-content">
                                    <!-- Meta Info -->
                                    <ul class="meta-info d-flex justify-content-between">
                                        <li>
                                            {{ trans("By") }} <a href="#">{{ trans("Admin") }}</a>
                                        </li>
                                        <li>
                                            <a href="#">{{ blog.created_at_formatted || formatDate(blog.created_at) }}</a>
                                        </li>
                                    </ul>
                                    <!-- Blog Title -->
                                    <h3 class="blog-title my-3">
                                        <Link :href="getBlogUrl(blog)">{{ truncate(getBlogTitle(blog), 50) }}</Link>
                                    </h3>
                                    <p>{{ truncate(getBlogDescription(blog), 75) }}</p>
                                    <Link :href="getBlogUrl(blog)" class="blog-btn mt-3" :aria-label="trans('Read More') + ': ' + getBlogTitle(blog)" :title="trans('Read More') + ': ' + getBlogTitle(blog)">
                                        {{ trans("Read More") }}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <div class="col-12">
                            <div class="text-center py-5">
                                <h3 class="text-muted">
                                    {{ trans("No blogs found") }}
                                    <i class="fa fa-times text-danger"></i>
                                </h3>
                            </div>
                        </div>
                    </template>
                </div>
                <div v-if="blogs.last_page > 1" class="row mt-4">
                    <div class="col-12">
                        <!-- Pagination -->
                        <ul class="pagination justify-content-center flex-wrap">
                            <li :class="['px-1', !pagination.prev ? 'disabled' : '']">
                                <Link
                                    v-if="pagination.prev"
                                    :href="pagination.prev"
                                    aria-label="Previous"
                                    class="pagination-link"
                                >
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-right' : 'fas fa-arrow-left'"></i>
                                </Link>
                                <a v-else aria-label="Previous" class="pagination-link">
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-right' : 'fas fa-arrow-left'"></i>
                                </a>
                            </li>
                            <li
                                v-for="link in pagination.pages"
                                :key="link.label"
                                :class="['px-1', link.active ? 'active' : '']"
                            >
                                <Link :href="link.url" class="pagination-link" :aria-label="trans('Go to page') + ' ' + link.label" :title="trans('Go to page') + ' ' + link.label">{{ link.label }}</Link>
                            </li>
                            <li :class="['px-1', !pagination.next ? 'disabled' : '']">
                                <Link
                                    v-if="pagination.next"
                                    :href="pagination.next"
                                    aria-label="Next"
                                    class="pagination-link"
                                >
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-left' : 'fas fa-arrow-right'"></i>
                                </Link>
                                <a v-else aria-label="Next" class="pagination-link">
                                    <i :class="locale === 'ar' ? 'fas fa-arrow-left' : 'fas fa-arrow-right'"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Blog Area End ***** -->
    </app-layout>
</template>

<script setup>
import {computed} from 'vue'
import {usePage, Link} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'
import SeoHead from '@/Components/SeoHead.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const seo = computed(() => page.props.seo)
const locale = computed(() => page.props.locale || 'en')
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)
const blogs = computed(() => page.props.blogs || { data: [], links: [], last_page: 1 })
const categories = computed(() => page.props.categories || [])
const filters = computed(() => page.props.filters || {})
const activeCategorySlug = computed(() => filters.value.category || '')

const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    if (Number.isNaN(date.getTime())) return dateString
    return date.toLocaleDateString()
}

const truncate = (text, length = 100) => {
    if (!text) return ''
    return text.length > length ? `${text.slice(0, length)}...` : text
}

const getBlogTitle = (blog) => {
    if (!blog || !blog.title) return ''
    if (typeof blog.title === 'string') return blog.title
    if (typeof blog.title === 'object') {
        return blog.title[locale.value] || blog.title['en'] || blog.title[Object.keys(blog.title)[0]] || ''
    }
    return ''
}

const getBlogDescription = (blog) => {
    if (!blog || !blog.description) return ''
    if (typeof blog.description === 'string') return blog.description
    if (typeof blog.description === 'object') {
        return blog.description[locale.value] || blog.description['en'] || blog.description[Object.keys(blog.description)[0]] || ''
    }
    return ''
}

const getBlogUrl = (blog) => {
    if (!blog || !blog.slug) return '#'
    try {
        return route('blogs.show', blog.slug)
    } catch (e) {
        return '#'
    }
}

const getCategoryName = (category) => {
    if (!category || !category.name) return ''
    if (typeof category.name === 'string') return category.name
    if (typeof category.name === 'object') {
        return category.name[locale.value] || category.name['en'] || category.name[Object.keys(category.name)[0]] || ''
    }
    return ''
}

const getCategoryUrl = (category) => {
    if (!category || !category.slug) {
        return route('blogs.index')
    }
    try {
        return route('blogs.index', { category: category.slug })
    } catch (e) {
        return route('blogs.index')
    }
}

const pagination = computed(() => {
    const links = blogs.value?.links || []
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
.single-blog {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.single-blog:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.blog-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
}

.blog-thumb {
    overflow: hidden;
}

.blog-thumb img {
    width: 100%;
    height: 200px;

    object-fit: cover;
    transition: transform 0.3s ease;

}

.single-blog:hover .blog-thumb img {
    transform: scale(1.05);
}

.res-margin {
    margin-bottom: 30px;
}

/* Breadcrumb Mobile Styles */
.breadcrumb-title {
    word-wrap: break-word;
    overflow-wrap: break-word;
    hyphens: auto;
    padding: 0 15px;
}

.breadcrumb {
    flex-wrap: wrap;
    padding: 0 15px;
}

.breadcrumb-item {
    white-space: nowrap;
}

/* Category Tabs Mobile Styles */
.category-tabs-wrapper {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding: 0 10px;
    scrollbar-width: thin;
    scrollbar-color: rgba(204, 51, 51, 0.3) transparent;
}

.category-tabs-wrapper::-webkit-scrollbar {
    height: 6px;
}

.category-tabs-wrapper::-webkit-scrollbar-track {
    background: transparent;
}

.category-tabs-wrapper::-webkit-scrollbar-thumb {
    background-color: rgba(204, 51, 51, 0.3);
    border-radius: 3px;
}

.category-tabs-wrapper::-webkit-scrollbar-thumb:hover {
    background-color: rgba(204, 51, 51, 0.5);
}

.category-tabs {
    padding: 0;
    min-width: min-content;
}

.nav-pills :deep(.nav-link) {
    border: 1px solid rgba(204, 51, 51, 0.25);
    color: #0f172a;
    background: #fff;
    border-radius: 999px;
    padding: 8px 18px;
    font-weight: 600;
    transition: all 0.25s ease;
    white-space: nowrap;
    font-size: 14px;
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

.blog-btn:hover {
    text-decoration: none;
    border-bottom: none;
}

.blog-btn:hover::before {
    display: none;
}

/* Pagination Mobile Styles */
.pagination {
    margin: 0;
    padding: 10px 0;
}

.pagination-link {
    padding: 8px 12px;
    display: inline-block;
    min-width: 40px;
    text-align: center;
}

/* Mobile Responsive Styles */
@media (max-width: 991px) {
    .res-margin {
        margin-bottom: 30px;
    }

    .breadcrumb-title {
        font-size: 42px;
        line-height: 1.2;
    }

    .blog-content {
        padding: 1.25rem;
    }
}

@media (max-width: 767px) {
    .res-margin {
        margin-bottom: 25px;
    }

    .breadcrumb-title {
        font-size: 32px;
        line-height: 1.2;
        margin-bottom: 1rem !important;
    }

    .breadcrumb {
        font-size: 14px;
    }

    .breadcrumb-item {
        padding: 0.25rem 0.5rem;
    }

    .category-tabs-wrapper {
        padding: 0 8px;
    }

    .category-tabs {
        gap: 0.5rem !important;
    }

    .nav-pills :deep(.nav-link) {
        padding: 6px 14px;
        font-size: 13px;
    }

    .blog-content {
        padding: 1rem;
    }

    .blog-title {
        font-size: 1.25rem;
        line-height: 1.4;
    }

    .blog-title :deep(a) {
        word-wrap: break-word;
        overflow-wrap: break-word;
    }

    .blog-thumb img {
        height: 200px;
    }

    .meta-info {
        font-size: 13px;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .pagination {
        gap: 0.25rem;
        flex-wrap: wrap;
    }

    .pagination-link {
        padding: 6px 10px;
        font-size: 14px;
        min-width: 36px;
    }

    .section {
        padding: 60px 0;
    }

    .container {
        padding-left: 20px;
        padding-right: 20px;
    }
}

@media (max-width: 575px) {
    .breadcrumb-title {
        font-size: 28px;
    }

    .category-tabs-wrapper {
        padding: 0 5px;
    }

    .category-tabs {
        justify-content: flex-start !important;
        flex-wrap: nowrap;
        gap: 0.5rem;
    }

    .nav-pills :deep(.nav-link) {
        padding: 5px 12px;
        font-size: 12px;
        white-space: nowrap;
    }

    .blog-content {
        padding: 0.875rem;
    }

    .blog-title {
        font-size: 1.1rem;
        margin-top: 0.75rem !important;
        margin-bottom: 0.75rem !important;
    }

    .blog-thumb img {
        height: 180px;
    }

    .pagination {
        flex-wrap: wrap;
        gap: 0.25rem;
        justify-content: center;
    }

    .pagination-link {
        padding: 5px 8px;
        font-size: 13px;
        min-width: 32px;
    }

    .section {
        padding: 50px 0;
    }

    .container {
        padding-left: 15px;
        padding-right: 15px;
    }
}
</style>
