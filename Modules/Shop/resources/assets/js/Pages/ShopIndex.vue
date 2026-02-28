<template>
    <Head>
        <title>{{ trans("Shop") }} | {{ seo.website_name }}</title>
    </Head>
    <app-layout>
        <!-- Breadcrumb area start -->
        <div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" :style="breadcrumbStyle">
            <div class="banner-home__middel-shape inner-top-shape"></div>
            <div class="container">
                <div class="banner-all-shape-wrapper">
                    <div class="banner-home__banner-shape-1 first-shape">
                        <img class="upDown-top" :src="asset_path + 'site/imgs/banner-1/banner-shape-1.svg'" alt="img not found">
                    </div>
                    <div class="banner-home__banner-shape-2 second-shape">
                        <img class="upDown-bottom" :src="asset_path + 'site/imgs/banner-1/banner-shape-2.svg'" alt="img not found">
                    </div>
                    <div class="right-shape">
                        <img class="zooming" :src="asset_path + 'site/imgs/inner-img/inner-right-shape.svg'" alt="img not found">
                    </div>
                </div>
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb__content text-center">
                            <div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5">
                                <h1 class="breadcrumb__title wow fadeIn animated" data-wow-delay=".1s">{{ trans("Shop") }}</h1>
                            </div>
                            <div class="breadcrumb__menu wow fadeIn animated" data-wow-delay=".5s">
                                <nav>
                                    <ul>
                                        <li><span><Link :href="route('home')" >{{ trans("Home") }}</Link></span></li>
                                        <li class="active"><span>{{ trans("Shop") }}</span></li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Breadcrumb area end -->

        <!-- Category Filter Bar -->
        <section class="category-filter-bar pt-25 pb-25" style="background: #f8f9fa;">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="category-filter-wrapper d-flex flex-wrap align-items-center justify-content-center gap-10">
                            <Link :href="route('shop.index')"
                                  :class="['category-filter-btn', { active: !filters.category }]">
                                {{ trans("All Categories") }}
                            </Link>
                            <Link v-for="category in categories"
                                  :key="category.id"
                                  :href="route('shop.index', { category: category.slug })"
                                  :class="['category-filter-btn', { active: filters.category === category.slug }]">
                                {{ category.name }}
                                <span class="badge-primary">({{ category.products_count }})</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Product area start -->
        <section class="prodact-area product-bg">
            <div class="rr-fea-product__area sub-inner-area p-relative fix grey-bg-2 pb-120 pt-60 rr-pro-tab1 rr-el-section">
                <div class="container custom-container-3">
                    <div class="row">
                        <div class="col-xl-12">
                            <div class="rr-fea-product__tab mb-35">
                                <nav>
                                    <div class="nav nav-tab nav-inner align-items-center justify-content-between" id="nav-tab" role="tablist">
                                        <div class="text">
                                            <h6>{{ trans("There are :count products.", { count: products.total }) }}</h6>
                                        </div>
                                        <div class="right-text mt-md-30 mt-xs-30">
                                            <div class="nice-select-select sorting-type">
                                                <span>{{ trans("Sort by") }}: </span>
                                                <select
                                                    ref="sortSelect"
                                                    v-model="sortValue"
                                                    @change="handleSortChange(sortValue)"
                                                    class="lan-5"
                                                    id="shop-sort-select"
                                                    :aria-label="trans('Sort products by')">
                                                    <option value="default">{{ trans("Default") }}</option>
                                                    <option value="popular">{{ trans("Most popular") }}</option>
                                                    <option value="date">{{ trans("Date") }}</option>
                                                    <option value="trending">{{ trans("Trending") }}</option>
                                                    <option value="featured">{{ trans("Featured") }}</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="tab-content" id="nav-tabContent">
                            <div class="tab-pane fade active show" id="nav-2" role="tabpanel" aria-labelledby="nav-2-tab" tabindex="0">
                                <div class="rr-fea-product__wrapper">
                                    <div class="row">
                                        <template v-if="products.data && products.data.length > 0">
                                            <div v-for="product in products.data" :key="product.id" class="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                                <div class="rr-fea-product__item rr-pro-img mb-30">
                                                    <div class="rr-fea-product__thumb fix p-relative">
                                                        <Link :href="route('shop.show', product.slug)">
                                                            <img :src="product.image_link" :alt="product.title">
                                                        </Link>

                                                        <div class="rr-fea-product__icon-box icon-box-3 rr-product-action">
                                                            <div class="product-action-btn">
                                                                <Link :href="route('shop.show', product.slug)" class="icon-btn" :aria-label="trans('Quick View') + ': ' + product.title" :title="trans('Quick View') + ': ' + product.title">
                                                                    <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                                                        <path d="M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z" stroke="#333333" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                                        <path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" stroke="#333333" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                                    </svg>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                        <div v-if="product.featured" class="product-action-btn-5">
                                                            <h5>{{ trans("Featured") }}</h5>
                                                        </div>
                                                    </div>

                                                    <div class="rr-fea-product__content">
                                                        <div class="rr-fea-product__star">
                                                            <i v-for="i in 5" :key="i" class="fa-solid fa-star"></i>
                                                        </div>
                                                        <h4 class="rr-fea-product__title-sm">
                                                            <Link :href="route('shop.show', product.slug)">{{ product.title }}</Link>
                                                        </h4>
                                                        <p>{{product.description.substring(0, 90)}}</p>
                                                        <div  class="rr-product-content-price">
                                                            <span class="product-item-3-price">
                                                                <span class="price">
                                                                    <span class="woocs_price_code d-flex gap-6">
                                                                        <span class="woocommerce-price-amount amount body-color fw-bold">
                                                                          $  {{ product.price }}
                                                                        </span>
                                                                    </span>
                                                                </span>
                                                            </span>
                                                        </div>
                                                        <div class="rr-fea-product__link-box">
                                                            <a :href="'https://wa.me/' + settings.sales_whatsapp" target="_blank" rel="noopener" class="cart-button icon-btn button rr-btn-cart" :aria-label="trans('Contact Sales about') + ': ' + product.title" :title="trans('Contact Sales about') + ': ' + product.title">
                                                                <span></span>{{ trans("Contact Sales") }}
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </template>
                                        <template v-else>
                                            <div class="col-12">
                                                <div class="text-center py-5">
                                                    <h4>{{ trans("No products found") }}</h4>
                                                    <p>{{ trans("Try adjusting your filters or search criteria.") }}</p>
                                                </div>
                                            </div>
                                        </template>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Pagination -->
                    <div v-if="products.links && products.links.length > 3" class="row mt-50">
                        <div class="col-12">
                            <div class="pagination-wrapper text-center">
                                <div class="pagination">
                                    <template v-for="(link, index) in products.links" :key="index">
                                        <Link v-if="link.url"
                                              :href="link.url"
                                              :class="['page-link', { active: link.active }]"
                                              v-html="link.label">
                                        </Link>
                                        <span v-else
                                              :class="['page-link', { disabled: true }]"
                                              v-html="link.label">
                                        </span>
                                    </template>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- Product area end -->
    </app-layout>
</template>

<script setup>
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import { usePage, Link, router, Head } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'

const page = usePage()
const trans = (key, params = {}) => {
    let translation = page.props.translations[key] || key
    if (params && Object.keys(params).length > 0) {
        Object.keys(params).forEach(param => {
            translation = translation.replace(`:${param}`, params[param])
        })
    }
    return translation
}

const seo = computed(() => page.props.seo)
const products = computed(() => page.props.products)
const categories = computed(() => page.props.categories)
const settings = computed(() => page.props.settings || {})
const asset_path = computed(() => page.props.asset_path || '')
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)

const filters = computed(() => ({
    category: new URLSearchParams(window.location.search).get('category') || null,
    sort: new URLSearchParams(window.location.search).get('sort') || 'default'
}))

const sortValue = ref(filters.value.sort)
const sortSelect = ref(null)

// Watch for URL changes to update sort value
watch(() => page.url, () => {
    const params = new URLSearchParams(window.location.search)
    const newSort = params.get('sort') || 'default'
    if (sortValue.value !== newSort) {
        sortValue.value = newSort
    }
}, { immediate: true })

const handleSortChange = (selectedValue) => {
    // Get the value from parameter or from sortValue ref
    const value = selectedValue || sortValue.value

    // Get current URL and parse query parameters
    const url = new URL(window.location.href)
    const currentSort = url.searchParams.get('sort') || 'default'

    // Prevent if value hasn't changed
    if (value === currentSort) {
        return
    }

    // Update sort parameter - preserve existing params
    const params = new URLSearchParams(url.search)
    if (value === 'default') {
        params.delete('sort')
    } else {
        params.set('sort', value)
    }

    // Build query object for Inertia
    const query = {}
    params.forEach((val, key) => {
        query[key] = val
    })

    // Use current pathname (more reliable than route helper in script setup)
    const routePath = url.pathname

    // Navigate with Inertia
    try {
        router.get(routePath, query, {
            preserveState: false,
            preserveScroll: true,
            only: ['products']
        })
    } catch (error) {
        // Error handling
    }
}

// Re-initialize nice-select after navigation and bind change handler
onMounted(() => {
    nextTick(() => {
        initializeSortSelect()
    })
})

// Watch for Inertia navigation to re-initialize nice-select
watch(() => products.value, () => {
    nextTick(() => {
        initializeSortSelect()
    })
})

const initializeSortSelect = () => {
    if (typeof window !== 'undefined' && window.jQuery) {
        const $ = window.jQuery
        const $select = $('#shop-sort-select')
        if ($select.length) {
            // Remove existing nice-select wrapper if any
            $select.next('.nice-select').remove()

            // Re-initialize nice-select if available
            if (typeof $select.niceSelect === 'function') {
                $select.niceSelect()
            }

            // Bind change event - nice-select triggers change on the original select
            $select.off('change.sortHandler').on('change.sortHandler', function() {
                const value = $(this).val()

                // Always update sortValue and call handleSortChange
                sortValue.value = value

                handleSortChange(value)
            })

            // Fallback: listen to clicks on nice-select options (nice-select uses .list and .option)
            const $niceSelect = $select.next('.nice-select')
            if ($niceSelect.length) {
                // Use a small delay to ensure nice-select has updated the select value
                $niceSelect.find('.option, .list .option').off('click.sortHandler').on('click.sortHandler', function() {
                    setTimeout(() => {
                        const value = $select.val()
                        if (value) {
                            sortValue.value = value
                            handleSortChange(value)
                        }
                    }, 50) // Increased delay to ensure nice-select has updated
                })
            }
        }
    }
}
</script>

<style scoped>
.category-filter-bar {
    border-bottom: 1px solid #e0e0e0;
}
.category-filter-wrapper {
    gap: 10px;
}
.category-filter-btn {
    padding: 8px 16px;
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 5px;
    text-decoration: none;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 5px;
}
.category-filter-btn:hover,
.category-filter-btn.active {
    background: #333333;
    color: #fff;
    border-color: #333333;
}
.category-filter-btn .badge {
    background: rgba(255,255,255,0.2);
    padding: 2px 8px;
    border-radius: 10px;
    font-size: 12px;
}
.pagination {
    display: flex;
    justify-content: center;
    gap: 5px;
}
.page-link {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    text-decoration: none;
    color: #CCCCCC;
}
.page-link.active {
    background: #333333;
    color: #fff;
    border-color: #333333;
}
.page-link.disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.rr-fea-product__thumb .product-action-btn-5 {
    width: 80px;
    background: #CC3333;
}
</style>

