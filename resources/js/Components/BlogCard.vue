<template>
    <div class="blog-card">
        <div class="latest-blog__item-media">
            <Link :href="getBlogUrl(blog)">
                <img :src="blog.image_link" :alt="getBlogTitle(blog)" class="img-fluid">
            </Link>
        </div>
        <div class="latest-blog__item-text news">
            <div class="latest-blog__item-text-meta d-flex">
                <div class="latest-blog__item-text-meta-calender">
                    <h4>{{ getBlogDay(blog) }}</h4>
                    <p>{{ getBlogMonth(blog) }}</p>
                </div>
                <span v-if="getBlogCategory(blog)">
                    <Link :href="getCategoryUrl(blog)">
                        <i class="fa-regular fa-tag"></i> {{ getBlogCategory(blog) }}
                    </Link>
                </span>
            </div>

            <div class="latest-blog__item-text-bottom">
                <Link :href="getBlogUrl(blog)">
                    <h4>{{ truncate(getBlogTitle(blog), 55) }}</h4>
                </Link>
                <Link :href="getBlogUrl(blog)" class="readmore d-flex align-items-center">
                    {{ trans("Read More") }} <i :class="arrowIcon"></i>
                </Link>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePage, Link } from '@inertiajs/vue3'

const props = defineProps({
    blog: {
        type: Object,
        required: true
    }
})

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const locale = computed(() => page.props.locale || 'en')

const arrowIcon = computed(() => {
    return locale.value === 'ar'
        ? 'fa-solid fa-arrow-left'
        : 'fa-solid fa-arrow-right'
})

// Helper function to format date
const formatDate = (dateString, type) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    if (type === 'day') {
        return date.getDate().toString().padStart(2, '0')
    } else if (type === 'month') {
        return months[date.getMonth()]
    }
    return ''
}

// Helper function to get blog day
const getBlogDay = (blog) => {
    if (blog.created_at_day) {
        return blog.created_at_day
    }
    if (blog.created_at) {
        return formatDate(blog.created_at, 'day')
    }
    return ''
}

// Helper function to get blog month
const getBlogMonth = (blog) => {
    if (blog.created_at_month) {
        return blog.created_at_month
    }
    if (blog.created_at) {
        return formatDate(blog.created_at, 'month')
    }
    return ''
}
const truncate = (text, length) => {
    if (!text) return ''
    return text.length > length ? text.substring(0, length) + '...' : text
}
// Helper function to safely get blog URL
const getBlogUrl = (blog) => {
    if (!blog || !blog.slug) {
        return '#'
    }
    try {
        return route('blogs.show', blog.slug)
    } catch (e) {
        return '#'
    }
}

// Helper function to get blog title (handles translatable)
const getBlogTitle = (blog) => {
    if (!blog || !blog.title) {
        return ''
    }
    if (typeof blog.title === 'string') {
        return blog.title
    }
    if (typeof blog.title === 'object') {
        return blog.title[locale.value] || blog.title['en'] || blog.title[Object.keys(blog.title)[0]] || ''
    }
    return ''
}

// Helper function to get blog category (handles translatable)
const getBlogCategory = (blog) => {
    if (!blog || !blog.category) {
        return ''
    }
    const category = blog.category
    if (typeof category.name === 'string') {
        return category.name
    }
    if (typeof category.name === 'object') {
        return category.name[locale.value] || category.name['en'] || category.name[Object.keys(category.name)[0]] || ''
    }
    return ''
}

// Helper function to get category URL
const getCategoryUrl = (blog) => {
    if (!blog || !blog.category || !blog.category.slug) {
        return '#'
    }
    try {
        return route('blogs.index', { category: blog.category.slug })
    } catch (e) {
        return '#'
    }
}
</script>

<style scoped>
.blog-card {
    height: 100%;
}

.latest-blog__item-media img {
    width: 100%;
    height: 325px;
    object-fit: cover;
}
</style>
