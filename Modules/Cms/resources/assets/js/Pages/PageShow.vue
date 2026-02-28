<template>
    <SeoHead
        :title="`${getPageTitle()} | ${seo.website_name}`"
        :description="getPageDescription()"
        :image="custom_page?.image_link"
        :url="getPageUrl()"
        type="article"
    />
    <app-layout>
        <!-- ***** Breadcrumb Area Start ***** -->
        <section
            class="section breadcrumb-area overlay-dark d-flex align-items-center"
            :style="breadcrumbStyle"
        >
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <!-- Breamcrumb Content -->
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3">{{ getPageTitle() }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">
                                        {{ trans("Home") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ getPageTitle() }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Breadcrumb Area End ***** -->

        <!-- ***** Page Content Area Start ***** -->
        <section class="section page-content-area ptb_50">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="page-content" v-html="getPageContent()"></div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Page Content Area End ***** -->
    </app-layout>
</template>

<script setup>
import { computed } from 'vue'
import { usePage, Link } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'
import SeoHead from '@/Components/SeoHead.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const seo = computed(() => page.props.seo)
const custom_page = computed(() => page.props.custom_page)
const locale = computed(() => page.props.locale || 'en')
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)

const getPageTitle = () => {
    if (!custom_page.value || !custom_page.value.title) return ''
    if (typeof custom_page.value.title === 'string') return custom_page.value.title
    if (typeof custom_page.value.title === 'object') {
        return custom_page.value.title[locale.value] || custom_page.value.title['en'] || custom_page.value.title[Object.keys(custom_page.value.title)[0]] || ''
    }
    return ''
}

const getPageContent = () => {
    if (!custom_page.value || !custom_page.value.content) return ''
    if (typeof custom_page.value.content === 'string') return custom_page.value.content
    if (typeof custom_page.value.content === 'object') {
        return custom_page.value.content[locale.value] || custom_page.value.content['en'] || custom_page.value.content[Object.keys(custom_page.value.content)[0]] || ''
    }
    return ''
}

const getPageDescription = () => {
    if (!custom_page.value || !custom_page.value.description) return ''
    if (typeof custom_page.value.description === 'string') return custom_page.value.description
    if (typeof custom_page.value.description === 'object') {
        return custom_page.value.description[locale.value] || custom_page.value.description['en'] || custom_page.value.description[Object.keys(custom_page.value.description)[0]] || ''
    }
    return ''
}

const getPageUrl = () => {
    if (!custom_page.value || !custom_page.value.slug) return ''
    try {
        return route('page.view', custom_page.value.slug)
    } catch (e) {
        return ''
    }
}
</script>

<style scoped>
.page-content {
    background: #fff;
    padding: 40px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.page-content :deep(h1),
.page-content :deep(h2),
.page-content :deep(h3),
.page-content :deep(h4),
.page-content :deep(h5),
.page-content :deep(h6) {
    color: var(--theme-color-text-strong, #2b2b2b);
    margin-bottom: 20px;
    font-weight: 600;
}

.page-content :deep(p) {
    color: var(--theme-color-text-muted, #646464);
    line-height: 1.8;
    margin-bottom: 15px;
}

.page-content :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    margin: 20px 0;
}

.page-content :deep(a) {
    color: var(--theme-color-primary, #cc3333);
    text-decoration: none;
    transition: color 0.3s ease;
}

.page-content :deep(a:hover) {
    color: var(--theme-color-primary-hover, #e04444);
}

.page-content :deep(ul),
.page-content :deep(ol) {
    margin-bottom: 20px;
    padding-left: 30px;
}

.page-content :deep(li) {
    margin-bottom: 10px;
    color: var(--theme-color-text-muted, #646464);
    line-height: 1.8;
}
</style>
