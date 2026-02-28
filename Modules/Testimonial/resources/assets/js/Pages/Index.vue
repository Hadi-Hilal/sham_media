<template>
    <Head>
        <title>{{ trans("Testimonials") }} | {{ seo.website_name }}</title>
    </Head>
    <app-layout>
        <!-- ***** Breadcrumb Area Start ***** -->
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <!-- Breamcrumb Content -->
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3 breadcrumb-title">{{ trans("Testimonials") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center flex-wrap">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">
                                        {{ trans("Home") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans("Testimonials") }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Breadcrumb Area End ***** -->

        <!-- ***** Testimonials Area Start ***** -->
        <section id="testimonials" class="section blog-area ptb_100">
            <div class="container">
                <div class="row">
                    <template v-if="testimonials.data && testimonials.data.length > 0">
                        <div
                            v-for="(testimonial, index) in testimonials.data"
                            :key="testimonial.id"
                            :class="['col-12', 'col-md-6', 'col-lg-4', index % 3 !== 2 ? 'res-margin' : '']"
                        >
                            <!-- Single Testimonial -->
                            <div class="single-blog testimonial-card">
                                <!-- Testimonial Content -->
                                <div class="blog-content">
                                    <div class="testimonial-card__quote">
                                        "{{ translateField(testimonial.quote) }}"
                                    </div>
                                    <div class="testimonial-card__rating">
                                        <i
                                            v-for="star in 5"
                                            :key="star"
                                            :class="[
                                                'fa-star',
                                                star <= getRating(testimonial.rating) ? 'fa-solid' : 'fa-regular',
                                                'testimonial-card__star',
                                            ]"
                                        ></i>
                                    </div>
                                    <div class="testimonial-card__author">
                                        <div>
                                            <h4 class="testimonial-card__name">
                                                {{ translateField(testimonial.name) }}
                                            </h4>
                                            <span class="testimonial-card__position">{{ translateField(testimonial.position) }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <div class="col-12">
                            <div class="text-center py-5">
                                <h3 class="text-muted">
                                    {{ trans("No testimonials found") }}
                                    <i class="fa fa-times text-danger"></i>
                                </h3>
                            </div>
                        </div>
                    </template>
                </div>
                <div v-if="testimonials.last_page > 1" class="row mt-4">
                    <div class="col-12">
                        <!-- Pagination -->
                        <ul class="pagination justify-content-center flex-wrap pagination-mobile">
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
        <!-- ***** Testimonials Area End ***** -->
    </app-layout>
</template>

<script setup>
import {computed} from 'vue'
import {usePage, Link, Head} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const seo = computed(() => page.props.seo)
const locale = computed(() => page.props.locale || 'en')
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)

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
    }
    return ''
}

const getRating = (rating) => {
    const value = Number(rating || 0)
    if (Number.isNaN(value)) {
        return 0
    }
    return Math.max(0, Math.min(5, value))
}

const pagination = computed(() => {
    const links = testimonials.value?.links || []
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
.single-blog.testimonial-card {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.single-blog.testimonial-card:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.blog-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    gap: 16px;
}

.testimonial-card__quote {
    font-size: 16px;
    line-height: 1.7;
    color: #555555;
    font-style: italic;
    flex: 1;
}

.testimonial-card__author {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: auto;
}

.testimonial-card__author img {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid rgba(204, 51, 51, 0.25);
}

.testimonial-card__name {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #1b1b1b;
}

.testimonial-card__position {
    display: block;
    font-size: 14px;
    color: #777777;
    margin-top: 4px;
}

.testimonial-card__rating {
    color: #f5a623;
    display: flex;
    gap: 4px;
}

.testimonial-card__star {
    font-size: 14px;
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

    .blog-content {
        padding: 1rem;
    }

    .testimonial-card__quote {
        font-size: 15px;
    }

    .testimonial-card__name {
        font-size: 16px;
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

    .blog-content {
        padding: 0.875rem;
    }

    .testimonial-card__quote {
        font-size: 14px;
    }

    .testimonial-card__name {
        font-size: 15px;
    }

    .testimonial-card__position {
        font-size: 13px;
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
