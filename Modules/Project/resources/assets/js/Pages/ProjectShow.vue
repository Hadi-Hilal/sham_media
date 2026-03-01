<template>
    <SeoHead
        :title="`${projectTitle} | ${seo.website_name}`"
        :description="getProjectDescription(project)"
        :image="project.image_link || (projectSlides.length ? projectSlides[0] : null)"
        :url="getProjectUrl(project)"
        type="article"
        :keywords="getProjectTags(project.keywords).join(', ')"
    />
    <app-layout>
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3 breadcrumb-title ui-breadcrumb-title">{{ projectTitle }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center flex-wrap">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">{{ trans("Home") }}</Link>
                                </li>
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('projects.index')">
                                        {{ trans("Our Projects") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ projectTitle }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- ***** Project Area Start ***** -->
        <section id="project" class="section blog-area ptb_100">
            <div class="container">
                <div class="row">
                    <div class="col-12 col-lg-8">
                        <!-- Single Project Details -->
                        <article class="single-blog-details">
                            <!-- Project Thumb -->
                            <div v-if="projectSlides.length" class="blog-thumb">
                                <div class="swiper project-slides-swiper">
                                    <div class="swiper-wrapper">
                                        <div v-for="(slide, index) in projectSlides" :key="index" class="swiper-slide">
                                            <img :src="slide" :alt="projectTitle" class="img-fluid">
                                        </div>
                                    </div>
                                    <div class="project-slides-pagination"></div>
                                </div>
                            </div>
                            <div v-else-if="project.image_link" class="blog-thumb">
                                <img :src="project.image_link" :alt="projectTitle" class="img-fluid">
                            </div>
                            <!-- Project Content -->
                            <div class="blog-content digimax-blog p-3">
                                <!-- Meta Info -->
                                <div class="meta-info d-flex flex-wrap align-items-center py-2">
                                    <ul class="d-flex flex-wrap align-items-center mb-0">
                                        <li v-if="project.service" class="mr-3">
                                            <i class="fas fa-tag mr-1"></i>
                                            <Link :href="route('services.show', project.service.slug)">
                                                {{ getServiceTitle(project.service) }}
                                            </Link>
                                        </li>
                                        <li v-if="project.created_at_formatted" class="mr-3">
                                            <i class="far fa-calendar mr-1"></i>
                                            <a href="#">{{ project.created_at_formatted }}</a>
                                        </li>
                                        <li v-if="project.client">
                                            <i class="fas fa-user mr-1"></i>
                                            <a href="#">{{ getClientName(project.client) }}</a>
                                        </li>
                                    </ul>
                                </div>
                                <!-- Project Details -->
                                <div class="blog-details">
                                    <h3 class="blog-title py-3">{{ projectTitle }}</h3>
                                    <div class="blog-content-text" v-html="project.content"></div>
                                </div>
                                <!-- Project Tags -->
                                <div v-if="project.keywords" class="blog-tags mt-3 pt-3 border-top">
                                    <span class="font-weight-bold mr-2">{{ trans('Tags') }}:</span>
                                    <template v-if="typeof project.keywords === 'object'">
                                        <span
                                            v-for="(tag, index) in getProjectTags(project.keywords)"
                                            :key="index"
                                            class="badge badge-secondary mr-2 mb-2"
                                        >
                                            {{ tag }}
                                        </span>
                                    </template>
                                </div>
                            </div>
                        </article>
                    </div>

                    <div class="col-12 col-lg-4">
                        <aside class="sidebar mb-5 mb-lg-0">
                            <div class="single-widget">
                                <div class="widget catagory-widget">
                                    <h5 class="text-uppercase d-block py-3">{{ trans('Project Details') }}</h5>
                                    <div class="widget-content">
                                        <ul class="widget-items">
                                            <li v-if="project.service">
                                                <span>{{ trans('Service Category') }}</span>
                                                <span class="mx-3">
                                                    <Link :href="route('services.show', project.service.slug)">
                                                        {{ getServiceTitle(project.service) }}
                                                    </Link>
                                                </span>
                                            </li>
                                            <li v-if="project.delivery_date">
                                                <span>{{ trans('Delivery Date') }}</span>
                                                <span class="mx-3">{{ project.delivery_date }}</span>
                                            </li>
                                            <li v-if="project.client">
                                                <span>{{ trans('Client') }}</span>
                                                <span class="mx-3">
                                                    <a v-if="project.client.link" :href="project.client.link" target="_blank" rel="noopener">
                                                        <span class="project-client">
                                                            <img
                                                                v-if="project.client.image_link"
                                                                :src="project.client.image_link"
                                                                :alt="getClientName(project.client)"
                                                            >
                                                            {{ getClientName(project.client) }}
                                                        </span>
                                                    </a>
                                                    <span v-else class="project-client">
                                                        <img
                                                            v-if="project.client.image_link"
                                                            :src="project.client.image_link"
                                                            :alt="getClientName(project.client)"
                                                        >
                                                        {{ getClientName(project.client) }}
                                                    </span>
                                                </span>
                                            </li>
                                            <li v-if="project.location">
                                                <span>{{ trans('Location') }}</span>
                                                <span class="mx-3">{{ project.location }}</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </section>

        <!-- ***** Related Projects Area Start ***** -->
        <section v-if="relatedProjects.length" id="related-projects" class="section blog-area ptb_100 bg-gray">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-7">
                        <div class="section-heading text-center">
                            <h2>{{ trans('Related Projects') }}</h2>
                            <p class="d-none d-sm-block mt-4">
                                {{ trans('Discover more of our recent work crafted for clients across industries.') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div
                        v-for="item in relatedProjects"
                        :key="item.id"
                        class="col-12 col-md-6 col-lg-4 mb-4"
                    >
                        <RelatedItem
                            :item="item"
                            route-name="projects.show"
                            :show-meta="true"
                        />
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Related Projects Area End ***** -->
    </app-layout>
</template>

<script setup>
import {computed, onMounted} from 'vue'
import {usePage, Link} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'
import SeoHead from '@/Components/SeoHead.vue'
import RelatedItem from '@/Components/RelatedItem.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key;
const seo = computed(() => page.props.seo)
const locale = computed(() => page.props.locale || 'en')
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)
const project = computed(() => page.props.project || {})
const relatedProjects = computed(() => page.props.relatedProjects || [])

const translateField = (value) => {
    if (!value) return ''
    if (typeof value === 'string') return value
    const loc = locale.value
    if (typeof value === 'object' && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || ''
    }
    return ''
}

const projectTitle = computed(() => translateField(project.value?.title) || trans('Project'))
const projectSlides = computed(() => project.value?.slides_links || [])

const getProjectDescription = (projectItem) => {
    if (!projectItem) return ''
    const desc = translateField(projectItem?.description) || translateField(projectItem?.content) || ''
    // Strip HTML and limit to 160 characters
    const plainText = desc.replace(/<[^>]*>/g, '').trim()
    return plainText.length > 160 ? plainText.substring(0, 157) + '...' : plainText
}

const getProjectUrl = (projectItem) => {
    if (!projectItem || !projectItem.slug) return ''
    try {
        return route('projects.show', projectItem.slug)
    } catch (e) {
        return ''
    }
}

const getServiceTitle = (service) => {
    return translateField(service?.title) || service?.title || ''
}

const getClientName = (client) => {
    return translateField(client?.name) || client?.name || ''
}

const getProjectTags = (keywords) => {
    if (!keywords) return []
    if (typeof keywords === 'string') {
        return keywords.split(',').map(tag => tag.trim()).filter(tag => tag)
    }
    if (typeof keywords === 'object') {
        const locale = page.props.locale || 'en'
        const tags = keywords[locale] || keywords['en'] || keywords[Object.keys(keywords)[0]] || ''
        if (typeof tags === 'string') {
            return tags.split(',').map(tag => tag.trim()).filter(tag => tag)
        }
    }
    return []
}


onMounted(() => {
    if (typeof window !== 'undefined' && window.Swiper) {
        const slider = document.querySelector('.project-slides-swiper');
        if (slider && !slider.swiper) {
            // eslint-disable-next-line no-new
            new window.Swiper(slider, {
                slidesPerView: 1,
                loop: projectSlides.value.length > 1,
                pagination: {
                    el: '.project-slides-pagination',
                    clickable: true,
                },
                autoplay: projectSlides.value.length > 1 ? { delay: 5000 } : false,
            });
        }
    }
})
</script>

<style scoped>

.widget-items > li {
    margin-bottom: 10px;
}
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

.digimax-blog .meta-info,
.digimax-blog .meta-info li,
.digimax-blog .meta-info a {
    font-size: 0.9rem;
    line-height: 1.5;
}

.blog-details .blog-title {
    font-size: clamp(1.3rem, 1.12rem + 0.85vw, 1.85rem);
    line-height: 1.3;
}

.blog-content-text :deep(p),
.blog-content-text :deep(li) {
    font-size: 1rem;
    line-height: 1.9;
}

.blog-content-text :deep(h2),
.blog-content-text :deep(h3) {
    margin-top: 1.2em;
    margin-bottom: 0.55em;
    line-height: 1.3;
}

.blog-thumb {
    overflow: hidden;
}

.blog-thumb img {
    width: 100%;
    height: 350px;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.single-blog:hover .blog-thumb img {
    transform: scale(1.05);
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

.blog-btn:hover {
    text-decoration: none;
    border-bottom: none;
}

.blog-btn:hover::before {
    display: none;
}

.project-client {
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.project-client img {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    object-fit: cover;
}

.bg-gray {
    background-color: var(--theme-color-surface-soft, #f5f7fa);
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

    .blog-title {
        font-size: 1.25rem;
        line-height: 1.4;
    }

    .blog-title :deep(a) {
        word-wrap: break-word;
        overflow-wrap: break-word;
    }

    .meta-info {
        font-size: 13px;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .section {
        padding: 60px 0;
    }
}

@media (max-width: 575px) {
    .breadcrumb-title {
        font-size: 28px;
    }

    .blog-content {
        padding: 0.875rem;
    }

    .blog-title {
        font-size: 1.1rem;
        margin-top: 0.75rem !important;
        margin-bottom: 0.75rem !important;
    }

    .section {
        padding: 50px 0;
    }
}
.swiper-horizontal>.swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal, .swiper-pagination-custom, .swiper-pagination-fraction {
    bottom: 0;
    left: 0;
    width: 100%;
    position: relative;
    text-align: center;
    margin: 16px 0px;
}

.swiper-pagination-bullet-active {
    background: #CC3333 !important;
}
.widget-content{
    margin: 15px 0;
}
</style>
