<template>
    <SeoHead
        :title="`${getBlogTitle(blog)} | ${seo.website_name}`"
        :description="getBlogDescription(blog)"
        :image="blog?.image_link"
        :url="blog?.slug ? route('blogs.show', blog.slug) : ''"
        type="article"
        :article-data="{
            publishedTime: blog?.created_at,
            modifiedTime: blog?.updated_at,
            author: trans('Admin'),
            section: blog?.category ? getCategoryName(blog.category) : null,
            tags: blog?.keywords ? getKeywords(blog.keywords) : []
        }"
    />
    <app-layout>
        <!-- ***** Breadcrumb Area Start ***** -->
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <!-- Breamcrumb Content -->
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3 ui-breadcrumb-title">{{ getBlogTitle(blog) }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">
                                        {{ trans("Home") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('blogs.index')">
                                        {{ trans("Blogs") }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ getBlogTitle(blog) }}</li>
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
                <div class="row">
                    <div class="col-12 col-lg-8">
                        <!-- Single Blog Details -->
                        <article class="single-blog-details">
                            <!-- Blog Thumb -->
                            <div class="blog-thumb">
                                <Link :href="getBlogUrl(blog)">
                                    <img :src="blog.image_link" :alt="getBlogTitle(blog)">
                                </Link>
                            </div>
                            <!-- Blog Content -->
                            <div class="blog-content digimax-blog p-3">
                                <!-- Meta Info -->
                                <div class="meta-info d-flex flex-wrap align-items-center py-2">
                                    <ul>
                                        <li class="d-inline-block p-2">
                                            {{ trans("By") }} <a href="#">{{ trans("Admin") }}</a>
                                        </li>
                                        <li class="d-none d-md-inline-block p-2">
                                            <a href="#">{{ blog.created_at_formatted || formatDate(blog.created_at) }}</a>
                                        </li>
                                        <li v-if="blog.category" class="d-inline-block p-2">
                                            <a href="#">{{ getCategoryName(blog.category) }}</a>
                                        </li>
                                    </ul>
                                    <!-- Blog Share -->
                                    <div class="blog-share ml-auto d-none d-sm-block">
                                        <!-- Social Icons -->
                                        <div class="social-icons d-flex justify-content-center">
                                            <a class="bg-white facebook" :href="getShareUrl('facebook')" target="_blank" rel="noopener" :aria-label="trans('Share on Facebook')" :title="trans('Share on Facebook')">
                                                <i class="fab fa-facebook-f"></i>
                                                <i class="fab fa-facebook-f"></i>
                                            </a>
                                            <a class="bg-white twitter" :href="getShareUrl('twitter')" target="_blank" rel="noopener" :aria-label="trans('Share on Twitter')" :title="trans('Share on Twitter')">
                                                <i class="fab fa-twitter"></i>
                                                <i class="fab fa-twitter"></i>
                                            </a>
                                            <a class="bg-white linkedin" :href="getShareUrl('linkedin')" target="_blank" rel="noopener" :aria-label="trans('Share on LinkedIn')" :title="trans('Share on LinkedIn')">
                                                <i class="fab fa-linkedin-in"></i>
                                                <i class="fab fa-linkedin-in"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <!-- Blog Details -->
                                <div class="blog-details">
                                    <h3 class="blog-title py-3">
                                        <Link :href="getBlogUrl(blog)">{{ getBlogTitle(blog) }}</Link>
                                    </h3>
                                    <div class="blog-content-text" v-html="blog.content"></div>
                                </div>
                                <!-- Blog Tags -->
                                <div v-if="blog.keywords" class="blog-tags mt-3 pt-3 border-top">
                                    <span class="font-weight-bold">{{ trans("Keywords") }}: </span>
                                    <Link
                                        v-for="(keyword, index) in getKeywords(blog.keywords)"
                                        :key="index"
                                        :href="route('blogs.index', { search: keyword.trim() })"
                                        class="d-inline-block mt-2 mr-1 px-2 py-1"
                                    >
                                        {{ keyword.trim() }}
                                    </Link>
                                </div>
                            </div>
                        </article>
                    </div>
                    <div class="col-12 col-lg-4">
                        <aside class="sidebar mt-5 mt-lg-0">
                            <!-- Single Widget -->
                            <div class="single-widget">
                                <!-- Search Widget -->
                                <div class="widget-content search-widget">
                                    <form @submit.prevent="handleSearch">
                                        <input v-model="searchQuery" type="text" :placeholder="trans('Enter your keywords')" :aria-label="trans('Search blogs')">
                                    </form>
                                </div>
                            </div>
                            <!-- Single Widget -->
                            <div class="single-widget">
                                <!-- Category Widget -->
                                <div class="widget catagory-widget">
                                    <h5 class="text-uppercase d-block py-3">{{ trans("Categories") }}</h5>
                                    <!-- Category Widget Content -->
                                    <div class="widget-content">
                                        <!-- Category Widget Items -->
                                        <ul class="widget-items">
                                            <li v-for="category in categories" :key="category.id">
                                                <Link
                                                    :href="route('blogs.index', { category: category.slug })"
                                                    class="d-flex py-3"
                                                >
                                                    <span>{{ getCategoryName(category) }}</span>
                                                    <span class="ml-auto">({{ category.blogs_count || 0 }})</span>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <!-- Single Widget -->
                            <div class="single-widget">
                                <!-- Post Widget -->
                                <div class="widget post-widget">
                                    <h5 class="text-uppercase d-block py-3">{{ trans("Popular Posts") }}</h5>
                                    <!-- Post Widget Content -->
                                    <div class="widget-content">
                                        <!-- Post Widget Items -->
                                        <ul class="widget-items">
                                            <li v-for="recentPost in recentPosts" :key="recentPost.id">
                                                <Link :href="getBlogUrl(recentPost)" class="single-post media py-3">
                                                    <!-- Post Thumb -->
                                                    <div class="post-thumb avatar-lg h-100 d-flex align-self-center">
                                                        <img :src="recentPost.image_link" :alt="getBlogTitle(recentPost)">
                                                    </div>
                                                    <div class="post-content media-body ml-3 py-2">
                                                        <p class="post-date mb-2">{{ formatDate(recentPost.created_at) }}</p>
                                                        <h6>{{ truncate(getBlogTitle(recentPost), 40) }}</h6>
                                                    </div>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <!-- Single Widget -->
                        </aside>
                    </div>
                </div>
                <!-- Related Blogs -->
                <div v-if="relatedBlogs && relatedBlogs.length > 0" class="row mt-5">
                    <div class="col-12">
                        <h4 class="mb-4">{{ trans("Related Blogs") }}</h4>
                        <div class="row">
                            <div
                                v-for="relatedBlog in relatedBlogs"
                                :key="relatedBlog.id"
                                class="col-12 col-md-6 col-lg-4 mb-4"
                            >
                                <div class="single-blog">
                                    <!-- Blog Thumb -->
                                    <div class="blog-thumb">
                                        <Link :href="getBlogUrl(relatedBlog)">
                                            <img style="height: 200px" :src="relatedBlog.image_link" :alt="getBlogTitle(relatedBlog)">
                                        </Link>
                                    </div>
                                    <!-- Blog Content -->
                                    <div class="blog-content">
                                        <!-- Meta Info -->
                                        <ul class="meta-info d-flex justify-content-between">
                                            <li>{{ trans("By") }} <a href="#">{{ trans("Admin") }}</a></li>
                                            <li>
                                                <a href="#">{{ formatDate(relatedBlog.created_at) }}</a>
                                            </li>
                                        </ul>
                                        <!-- Blog Title -->
                                        <h3 class="blog-title my-3">
                                            <Link :href="getBlogUrl(relatedBlog)">{{  truncate(getBlogTitle(relatedBlog), 60 ) }}</Link>
                                        </h3>
                                        <p>{{ truncate(getBlogDescription(relatedBlog), 75) }}</p>
                                        <Link :href="getBlogUrl(relatedBlog)" class="blog-btn mt-3" :aria-label="trans('Read More') + ': ' + getBlogTitle(relatedBlog)" :title="trans('Read More') + ': ' + getBlogTitle(relatedBlog)">
                                            {{ trans("Read More") }}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- ***** Blog Area End ***** -->
    </app-layout>
</template>

<script setup>
import {computed, ref} from 'vue'
import {usePage, Link, router} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'
import SeoHead from '@/Components/SeoHead.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const seo = computed(() => page.props.seo)
const locale = computed(() => page.props.locale || 'en')
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)
const blog = computed(() => page.props.blog || {})
const relatedBlogs = computed(() => page.props.relatedBlogs || [])
const categories = computed(() => page.props.categories || [])
const recentPosts = computed(() => page.props.recentPosts || [])

const searchQuery = ref('')

const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    if (Number.isNaN(date.getTime())) return dateString

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const day = date.getDate().toString().padStart(2, '0')
    const month = months[date.getMonth()]
    const year = date.getFullYear()

    return `${day} ${month}, ${year}`
}

const truncate = (text, length) => {
    if (!text) return ''
    return text.length > length ? `${text.slice(0, length)}...` : text
}

const getBlogTitle = (item) => {
    if (!item || !item.title) return ''
    if (typeof item.title === 'string') return item.title
    if (typeof item.title === 'object') {
        return item.title[locale.value] || item.title.en || item.title[Object.keys(item.title)[0]] || ''
    }
    return ''
}

const getBlogDescription = (item) => {
    if (!item || !item.description) return ''
    if (typeof item.description === 'string') return item.description
    if (typeof item.description === 'object') {
        return item.description[locale.value] || item.description.en || item.description[Object.keys(item.description)[0]] || ''
    }
    return ''
}

const getBlogUrl = (blogItem) => {
    if (!blogItem || !blogItem.slug) return '#'
    try {
        return route('blogs.show', blogItem.slug)
    } catch (e) {
        return '#'
    }
}

const getCategoryName = (category) => {
    if (!category || !category.name) return ''
    if (typeof category.name === 'string') return category.name
    if (typeof category.name === 'object') {
        return category.name[locale.value] || category.name.en || category.name[Object.keys(category.name)[0]] || ''
    }
    return ''
}

const getKeywords = (keywords) => {
    if (!keywords) return []
    if (typeof keywords === 'string') {
        return keywords.split(',').map(k => k.trim()).filter(k => k.length > 0)
    }
    return []
}

const getShareUrl = (platform) => {
    if (typeof window === 'undefined') return '#'
    const url = encodeURIComponent(window.location.href)
    const title = encodeURIComponent(getBlogTitle(blog.value))

    switch (platform) {
        case 'twitter':
            return `https://twitter.com/intent/tweet?url=${url}&text=${title}`
        case 'facebook':
            return `https://www.facebook.com/sharer/sharer.php?u=${url}`
        case 'linkedin':
            return `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`
        default:
            return '#'
    }
}

const handleSearch = () => {
    if (searchQuery.value) {
        router.get(route('blogs.index'), {search: searchQuery.value})
    }
}
</script>

<style scoped>
.single-widget {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
    padding: 20px;
    margin-bottom: 30px;
}

.single-widget:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.single-blog {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
}

.single-blog:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.digimax-blog .meta-info,
.digimax-blog .meta-info li,
.digimax-blog .meta-info a {
    font-size: 0.9rem;
    line-height: 1.55;
}

.blog-details .blog-title {
    font-size: clamp(1.28rem, 1.1rem + 0.82vw, 1.8rem);
    line-height: 1.3;
}

.blog-content-text :deep(p),
.blog-content-text :deep(li) {
    font-size: 1rem;
    line-height: 1.9;
}

.blog-content-text :deep(h2),
.blog-content-text :deep(h3) {
    line-height: 1.3;
    margin-top: 1.15em;
    margin-bottom: 0.55em;
}

.widget-items h6 {
    font-size: 0.95rem;
    line-height: 1.45;
}
</style>
