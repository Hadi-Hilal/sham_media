<template>
    <Head>
        <title>{{ product.title }} | {{ seo.website_name }}</title>
    </Head>
    <app-layout>
        <!-- Breadcrumb area start -->
        <div class="breadcrumb__area breadcrumb-space overflow-hidden banner-home-bg" :style="breadcrumbStyle">
            <div class="banner-home__middel-shape inner-top-shape"></div>
            <div class="container">
                <div class="banner-all-shape-wrapper">
                    <div class="banner-home__banner-shape-1 first-shape">
                        <img class="upDown-top" :src="asset_path + 'site/imgs/banner-1/banner-shape-1.svg'"
                             alt="img not found">
                    </div>
                    <div class="banner-home__banner-shape-2 second-shape">
                        <img class="upDown-bottom" :src="asset_path + 'site/imgs/banner-1/banner-shape-2.svg'"
                             alt="img not found">
                    </div>
                    <div class="right-shape">
                        <img class="zooming" :src="asset_path + 'site/imgs/inner-img/inner-right-shape.svg'"
                             alt="img not found">
                    </div>
                </div>
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb__content text-center">
                            <div class="breadcrumb__title-wrapper mb-15 mb-sm-10 mb-xs-5">
                                <h1 class="breadcrumb__title wow fadeIn animated" data-wow-delay=".1s">{{
                                        product.title
                                    }}</h1>
                            </div>
                            <div class="breadcrumb__menu wow fadeIn animated" data-wow-delay=".5s">
                                <nav>
                                    <ul>
                                        <li><span><Link :href="route('home')">{{ trans("Home") }}</Link></span></li>
                                        <li><span><Link :href="route('shop.index')">{{ trans("Shop") }}</Link></span>
                                        </li>
                                        <li class="active"><span>{{ product.title }}</span></li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Breadcrumb area end -->

        <!-- Shop details start -->
        <section class="product-filter-area filter-area-3">
            <div class="container">
                <div class="row flex align-items-center">
                    <div class="col-xl-6 col-lg-6">
                        <div class="rr-product-details-thumb-wrapper">
                            <figure class="rr-product-media">
                                <img :src="product.image_link" class="img-fluid" :alt="product.title">
                            </figure>
                            <a :href="product.image_link" class="popup-image wow fadeIn animated" data-wow-delay=".5s">
                                <div class="rr-product-search">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z"
                                            stroke="#FF3D00" stroke-width="1.5" stroke-linecap="round"
                                            stroke-linejoin="round"/>
                                        <path d="M19.0004 18.9999L14.6504 14.6499" stroke="#FF3D00" stroke-width="1.5"
                                              stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </div>
                            </a>
                        </div>
                    </div>
                    <div class="col-xl-6 col-lg-6">
                        <div class="rr-shop-details__right-warp">
                            <h3 class="rr-shop-details__price d-flex align-items-center">{{ product.title }}</h3>

                            <div class="price">
                                <div class="woocs_price_code">

                                    <span class="woocommerce-new-price fw-bold">   $ {{ product.price }}</span>
                                </div>
                            </div>

                            <div class="woocommerce-product-details__short-description">
                                <p>{{ product.description }}</p>
                            </div>


                            <div class="rr-shop-details__product-info">
                                <ul>
                                    <li>
                                        {{ trans("Category") }} :
                                        <span>{{
                                                product.category ? product.category.name : trans("Uncategorized")
                                            }}</span>
                                    </li>
                                </ul>

                                <div
                                    class="blog__details-bottom d-flex flex-column flex-md-row justify-content-md-between">
                                    <div
                                        class="blog__details-bottom-tags_wapper d-flex align-items-center mb-sm-30 mb-xs-30">
                                        <span>{{ trans("Keywords") }}:</span>
                                        <div class="blog__details-bottom-tags">
                                            <template v-if="product.keywords">
                                                <template v-for="(keyword, index) in getKeywords(product.keywords)"
                                                          :key="index">
                                                <span>
                                                    {{ keyword.trim() }}
                                                </span>
                                                </template>
                                            </template>
                                        </div>
                                    </div>

                                    <div class="share-social-media_wrapper">
                                        <span>{{ trans("Share") }}:</span>
                                        <div class="share-social-media">
                                            <a :href="getShareUrl('twitter')" target="_blank" rel="noopener" :aria-label="trans('Share on Twitter')" :title="trans('Share on Twitter')">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="13"
                                                     viewBox="0 0 17 13" fill="none" aria-hidden="true">
                                                    <path
                                                        d="M16.8235 0.00728525C16.0912 0.496661 15.2804 0.870955 14.4224 1.11575C13.9618 0.614052 13.3497 0.25846 12.6689 0.0970684C11.9881 -0.064323 11.2714 -0.023726 10.6157 0.213369C9.96004 0.450463 9.39704 0.872616 9.00287 1.42273C8.60869 1.97285 8.40236 2.62438 8.41177 3.28922V4.01371C7.0679 4.04672 5.73627 3.76435 4.53548 3.19174C3.33469 2.61913 2.30201 1.77405 1.52941 0.731774C1.52941 0.731774 -1.52941 7.25217 5.35294 10.1501C3.77805 11.1629 1.90194 11.6708 0 11.5991C6.88235 15.2216 15.2941 11.5991 15.2941 3.26749C15.2934 3.06568 15.2729 2.86438 15.2329 2.66616C16.0134 1.93696 16.5642 1.01629 16.8235 0.00728525Z"
                                                        fill="white"/>
                                                </svg>
                                            </a>
                                            <a :href="getShareUrl('facebook')" target="_blank" rel="noopener" :aria-label="trans('Share on Facebook')" :title="trans('Share on Facebook')">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="17"
                                                     viewBox="0 0 10 17" fill="none" aria-hidden="true">
                                                    <path
                                                        d="M9.35 0H6.8C5.67283 0 4.59183 0.447767 3.7948 1.2448C2.99777 2.04183 2.55 3.12283 2.55 4.25V6.8H0V10.2H2.55V17H5.95V10.2H8.5L9.35 6.8H5.95V4.25C5.95 4.02457 6.03955 3.80837 6.19896 3.64896C6.35837 3.48955 6.57457 3.4 6.8 3.4H9.35V0Z"
                                                        fill="white"/>
                                                </svg>
                                            </a>
                                            <a :href="getShareUrl('linkedin')" target="_blank" rel="noopener" :aria-label="trans('Share on LinkedIn')" :title="trans('Share on LinkedIn')">
                                                <svg width="16" height="15" viewBox="0 0 16 15" fill="none"
                                                     xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                                    <path
                                                        d="M11.0513 4.73682C12.3075 4.73682 13.5124 5.23587 14.4007 6.1242C15.289 7.01252 15.7881 8.21735 15.7881 9.47363V14.9999H12.6302V9.47363C12.6302 9.05487 12.4638 8.65326 12.1677 8.35715C11.8716 8.06104 11.47 7.89469 11.0513 7.89469C10.6325 7.89469 10.2309 8.06104 9.93479 8.35715C9.63868 8.65326 9.47233 9.05487 9.47233 9.47363V14.9999H6.31445V9.47363C6.31445 8.21735 6.81351 7.01252 7.70183 6.1242C8.59016 5.23587 9.79498 4.73682 11.0513 4.73682Z"
                                                        fill="white"/>
                                                    <path d="M3.15787 5.52612H0V14.9997H3.15787V5.52612Z" fill="white"/>
                                                    <path
                                                        d="M1.57894 3.15787C2.45096 3.15787 3.15787 2.45096 3.15787 1.57894C3.15787 0.706914 2.45096 0 1.57894 0C0.706914 0 0 0.706914 0 1.57894C0 2.45096 0.706914 3.15787 1.57894 3.15787Z"
                                                        fill="white"/>
                                                </svg>
                                            </a>
                                            <a :href="getShareUrl('pinterest')" target="_blank" rel="noopener" :aria-label="trans('Share on Pinterest')" :title="trans('Share on Pinterest')">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
                                                     viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                                    <path
                                                        d="M9.00757 0C4.03279 0 0 4.02609 0 8.99262C0 12.8043 2.37242 16.0608 5.7231 17.3707C5.64105 16.6605 5.57519 15.5647 5.75232 14.7878C5.91537 14.0843 6.80489 10.317 6.80489 10.317C6.80489 10.317 6.53832 9.77695 6.53832 8.98488C6.53832 7.73402 7.2648 6.80168 8.16911 6.80168C8.93996 6.80168 9.31112 7.3793 9.31112 8.06766C9.31112 8.83723 8.82199 9.99211 8.56211 11.0654C8.3473 11.9609 9.01426 12.6935 9.89639 12.6935C11.498 12.6935 12.7287 11.006 12.7287 8.57812C12.7287 6.4241 11.1796 4.92188 8.96285 4.92188C6.39816 4.92188 4.89273 6.83895 4.89273 8.82246C4.89273 9.59203 5.18959 10.4214 5.5597 10.8731C5.63471 10.961 5.64245 11.0426 5.61992 11.1312C5.55301 11.4124 5.39771 12.0266 5.36743 12.1528C5.33045 12.3156 5.23361 12.3521 5.06317 12.2713C3.9363 11.7457 3.23165 10.1099 3.23165 8.7852C3.23165 5.9502 5.29242 3.34547 9.1847 3.34547C12.3061 3.34547 14.737 5.56629 14.737 8.54156C14.737 11.5168 12.7801 14.1374 10.0665 14.1374C9.15442 14.1374 8.29412 13.6635 8.00571 13.101C8.00571 13.101 7.55356 14.8177 7.44228 15.2399C7.24261 16.0242 6.69326 17.0016 6.3228 17.601C7.16866 17.859 8.05889 18 8.99278 18C13.9676 18 18.0004 13.9739 18.0004 9.00738C18.0148 4.02609 13.9824 0 9.00757 0Z"
                                                        fill="white"/>
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="paragraph">
                        <div v-html="product.content"></div>
                    </div>
                </div>
            </div>
        </section>
        <!-- Shop details end -->

        <!-- Related products start -->
        <section v-if="relatedProducts && relatedProducts.length > 0" class="best-deal__area pb-80">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="best-deal__title-wrapper mb-50">
                            <h3 class="best-deal__title-wrapper-title fw-sbold">{{ trans("Related products") }}</h3>
                        </div>
                    </div>
                </div>
                <div class="row mb-minus-30">
                    <div v-for="relatedProduct in relatedProducts" :key="relatedProduct.id"
                         class="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                        <div class="rr-fea-product__item rr-pro-img mb-30">
                            <div class="rr-fea-product__thumb fix p-relative">
                                <Link :href="route('shop.show', relatedProduct.slug)">
                                    <img :src="relatedProduct.image_link" :alt="relatedProduct.title">
                                </Link>

                                <div class="rr-fea-product__icon-box icon-box-3 rr-product-action">
                                    <div class="product-action-btn">
                                        <Link :href="route('shop.show', relatedProduct.slug)" class="icon-btn"
                                              :aria-label="trans('Quick View') + ': ' + relatedProduct.title" :title="trans('Quick View') + ': ' + relatedProduct.title">
                                            <svg width="24" height="18" viewBox="0 0 24 18" fill="none"
                                                 xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                                <path
                                                    d="M1 9C1 9 5 1 12 1C19 1 23 9 23 9C23 9 19 17 12 17C5 17 1 9 1 9Z"
                                                    stroke="#001D08" stroke-width="1.5" stroke-linecap="round"
                                                    stroke-linejoin="round"/>
                                                <path
                                                    d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z"
                                                    stroke="#001D08" stroke-width="1.5" stroke-linecap="round"
                                                    stroke-linejoin="round"/>
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                                <div v-if="relatedProduct.featured" class="product-action-btn-5">
                                    <h5>{{ trans("Featured") }}</h5>
                                </div>
                            </div>

                            <div class="rr-fea-product__content">

                                <h4 class="rr-fea-product__title-sm">
                                    <Link :href="route('shop.show', relatedProduct.slug)">{{
                                            relatedProduct.title
                                        }}
                                    </Link>
                                </h4>
                                <p>{{ relatedProduct.description }}</p>
                                <div v-if="relatedProduct.price && relatedProduct.price > 0"
                                     class="rr-product-content-price">
                                    <span class="product-item-3-price">
                                        <span class="price">
                                            <span class="woocs_price_code d-flex gap-6">
                                                <span class="woocommerce-price-amount amount body-color fw-bold">
                                                    {{ relatedProduct.price }}
                                                </span>
                                            </span>
                                        </span>
                                    </span>
                                </div>
                                <div class="rr-fea-product__link-box">
                                    <a :href="'https://wa.me/' + settings.sales_whatsapp" target="_blank" rel="noopener"
                                       class="cart-button icon-btn button rr-btn-cart" :aria-label="trans('Contact Sales about') + ': ' + relatedProduct.title" :title="trans('Contact Sales about') + ': ' + relatedProduct.title">
                                        <span></span>{{ trans("Contact Sales") }}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- Related products end -->
    </app-layout>
</template>

<script setup>
import {computed, ref} from 'vue'
import {usePage, Link, Head} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key

const seo = computed(() => page.props.seo)
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)
const product = computed(() => page.props.product)
const relatedProducts = computed(() => page.props.relatedProducts)
const locale = computed(() => page.props.locale || 'en')
const asset_path = computed(() => page.props.asset_path || '')

const getShareUrl = (platform) => {
    const url = encodeURIComponent(window.location.href)
    const title = encodeURIComponent(product.value.title)
    const text = encodeURIComponent(product.value.description || product.value.title)

    switch (platform) {
        case 'twitter':
            return `https://twitter.com/intent/tweet?url=${url}&text=${title}`
        case 'facebook':
            return `https://www.facebook.com/sharer/sharer.php?u=${url}`
        case 'linkedin':
            return `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`
        case 'pinterest':
            return `https://pinterest.com/pin/create/button/?url=${url}&description=${title}`
        default:
            return '#'
    }
}
const getKeywords = (keywords) => {
    if (!keywords) return []
    if (typeof keywords === 'string') {
        return keywords.split(',').slice(0, 3)
    }
    return []
}


</script>

<script>
export default {
    components: {
        AppLayout
    }
}
</script>

