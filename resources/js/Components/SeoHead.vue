<template>
    <Head>
        <!-- Title -->
        <title>{{ metaTitle }}</title>

        <!-- Basic Meta Tags -->
        <meta name="description" :content="metaDescription">
        <meta name="robots" :content="robots">
        <meta v-if="keywords" name="keywords" :content="keywords">

        <!-- Canonical URL -->
        <link rel="canonical" :href="canonicalUrl">

        <!-- Open Graph Tags -->
        <meta property="og:title" :content="ogTitle">
        <meta property="og:description" :content="ogDescription">
        <meta property="og:image" :content="ogImage">
        <meta property="og:url" :content="ogUrl">
        <meta property="og:type" :content="ogType">
        <meta property="og:site_name" :content="siteName">
        <meta property="og:locale" :content="ogLocale">

        <!-- Twitter Card Tags -->
        <meta name="twitter:card" :content="twitterCard">
        <meta name="twitter:title" :content="twitterTitle">
        <meta name="twitter:description" :content="twitterDescription">
        <meta name="twitter:image" :content="twitterImage">
        <meta v-if="twitterSite" name="twitter:site" :content="twitterSite">
        <meta v-if="twitterCreator" name="twitter:creator" :content="twitterCreator">

        <!-- Article Meta (for blog posts) -->
        <template v-if="articleData">
            <meta v-if="articleData.publishedTime" property="article:published_time" :content="articleData.publishedTime">
            <meta v-if="articleData.modifiedTime" property="article:modified_time" :content="articleData.modifiedTime">
            <meta v-if="articleData.author" property="article:author" :content="articleData.author">
            <meta v-if="articleData.section" property="article:section" :content="articleData.section">
            <template v-if="articleData.tags">
                <meta v-for="tag in articleTags" :key="tag" property="article:tag" :content="tag">
            </template>
        </template>

        <!-- Structured Data (JSON-LD) - Added via onMounted hook -->
    </Head>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { usePage, Head } from '@inertiajs/vue3'

const props = defineProps({
    title: {
        type: String,
        default: null
    },
    description: {
        type: String,
        default: null
    },
    image: {
        type: String,
        default: null
    },
    url: {
        type: String,
        default: null
    },
    type: {
        type: String,
        default: 'website' // website, article, product, etc.
    },
    keywords: {
        type: String,
        default: null
    },
    robots: {
        type: String,
        default: 'index, follow'
    },
    articleData: {
        type: Object,
        default: null // { publishedTime, modifiedTime, author, section, tags }
    },
    structuredDataSchema: {
        type: Object,
        default: null // Custom JSON-LD schema
    }
})

const page = usePage()
const seo = computed(() => page.props.seo || {})
const settings = computed(() => page.props.settings || {})
const locale = computed(() => page.props.locale || 'en')
const storagePath = computed(() => page.props.storage_path || '')
const assetPath = computed(() => page.props.asset_path || '')

// Get meta from page props (passed from backend)
const pageMeta = computed(() => page.props.meta || {})

// Title
const metaTitle = computed(() => {
    if (props.title) return props.title
    return pageMeta.value.title || seo.value.website_name || 'Sham Media'
})

// Description
const metaDescription = computed(() => {
    if (props.description) return props.description
    return pageMeta.value.description || seo.value.website_desc || ''
})

// Canonical URL
const canonicalUrl = computed(() => {
    if (props.url) return props.url
    return pageMeta.value.canonical || (typeof window !== 'undefined' ? window.location.href : '')
})

// Site Name
const siteName = computed(() => seo.value.website_name || 'Sham Media')

// Open Graph
const ogTitle = computed(() => {
    if (props.title) return props.title
    return pageMeta.value.og?.title || pageMeta.value.title || metaTitle.value
})

const ogDescription = computed(() => {
    if (props.description) return props.description
    return pageMeta.value.og?.description || pageMeta.value.description || metaDescription.value
})

const ogImage = computed(() => {
    let image = props.image || pageMeta.value.og?.image || pageMeta.value.image || settings.value.meta_img
    if (!image) return ''
    
    // Ensure absolute URL
    if (image.startsWith('http://') || image.startsWith('https://')) {
        return image
    }
    if (image.startsWith('/')) {
        return assetPath.value.replace(/\/$/, '') + image
    }
    return storagePath.value + image
})

const ogUrl = computed(() => {
    if (props.url) return props.url
    return canonicalUrl.value
})

const ogType = computed(() => props.type || 'website')

const ogLocale = computed(() => {
    const localeMap = {
        'en': 'en_US',
        'ar': 'ar_SA'
    }
    return localeMap[locale.value] || 'en_US'
})

// Twitter Card
const twitterCard = computed(() => {
    // Use summary_large_image if we have an image, otherwise summary
    return ogImage.value ? 'summary_large_image' : 'summary'
})

const twitterTitle = computed(() => {
    if (props.title) return props.title
    return pageMeta.value.twitter?.title || pageMeta.value.title || metaTitle.value
})

const twitterDescription = computed(() => {
    if (props.description) return props.description
    return pageMeta.value.twitter?.description || pageMeta.value.description || metaDescription.value
})

const twitterImage = computed(() => ogImage.value)

const twitterSite = computed(() => settings.value.twitter_handle || null)
const twitterCreator = computed(() => settings.value.twitter_creator || null)

// Article Tags
const articleTags = computed(() => {
    if (!props.articleData?.tags) return []
    if (Array.isArray(props.articleData.tags)) {
        return props.articleData.tags
    }
    if (typeof props.articleData.tags === 'string') {
        return props.articleData.tags.split(',').map(t => t.trim()).filter(t => t)
    }
    return []
})

// Structured Data
const structuredData = computed(() => {
    // Use custom schema if provided
    if (props.structuredDataSchema) {
        return JSON.stringify(props.structuredDataSchema)
    }

    // Generate schema based on type
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
    const currentUrl = canonicalUrl.value

    if (props.type === 'article' && props.articleData) {
        // Article schema
        return JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            'headline': metaTitle.value,
            'description': metaDescription.value,
            'image': ogImage.value ? [ogImage.value] : undefined,
            'datePublished': props.articleData.publishedTime || undefined,
            'dateModified': props.articleData.modifiedTime || props.articleData.publishedTime || undefined,
            'author': {
                '@type': 'Person',
                'name': props.articleData.author || siteName.value
            },
            'publisher': {
                '@type': 'Organization',
                'name': siteName.value,
                'logo': {
                    '@type': 'ImageObject',
                    'url': assetPath.value + 'images/logo.png'
                }
            },
            'mainEntityOfPage': {
                '@type': 'WebPage',
                '@id': currentUrl
            }
        })
    }

    if (props.type === 'product' || props.type === 'service') {
        // Product/Service schema
        return JSON.stringify({
            '@context': 'https://schema.org',
            '@type': props.type === 'service' ? 'Service' : 'Product',
            'name': metaTitle.value,
            'description': metaDescription.value,
            'image': ogImage.value ? [ogImage.value] : undefined,
            'url': currentUrl
        })
    }

    // Default: WebPage schema
    return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': metaTitle.value,
        'description': metaDescription.value,
        'url': currentUrl,
        'inLanguage': locale.value,
        'isPartOf': {
            '@type': 'WebSite',
            'name': siteName.value,
            'url': baseUrl
        }
    })
})

// Add structured data to page
let structuredDataScript = null

onMounted(() => {
    if (typeof document !== 'undefined' && structuredData.value) {
        // Remove existing structured data script if any
        const existing = document.querySelector('script[data-seo-structured-data]')
        if (existing) {
            existing.remove()
        }

        // Create and append new structured data script
        structuredDataScript = document.createElement('script')
        structuredDataScript.type = 'application/ld+json'
        structuredDataScript.setAttribute('data-seo-structured-data', 'true')
        structuredDataScript.textContent = structuredData.value
        document.head.appendChild(structuredDataScript)
    }
})

onUnmounted(() => {
    if (structuredDataScript && structuredDataScript.parentNode) {
        structuredDataScript.parentNode.removeChild(structuredDataScript)
    }
})
</script>
