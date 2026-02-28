<template>
    <div class="service-card pb-2" :class="cardClass">
        <div v-if="variant === 'slider'">
            <div class="services__item__thumb-border">
                <div class="services__item__thumb">
                    <Link
                        v-if="hasLink"
                        :href="getServiceUrl(service)"
                    >
                        <img
                            :src="service.image_link"
                            :alt="getServiceTitle(service)"
                        >
                    </Link>
                    <img
                        v-else
                        :src="service.image_link"
                        :alt="getServiceTitle(service)"
                    >
                </div>
            </div>
            <div class="services__item__text ">
                <h2 class="services__item__title">
                    <Link
                        v-if="hasLink"
                        :href="getServiceUrl(service)"
                    >
                        <span v-html="highlightedTitle"></span>
                    </Link>
                    <span v-else v-html="highlightedTitle"></span>
                </h2>
                <span v-if="service.items_count">
                    {{ service.items_count }} {{ trans('Items') }}
                </span>
            </div>
        </div>

        <template v-else>
            <div class="single-service service-card__panel p-4">
                <span class="icon-bg-2 service-card__icon">
                    <img
                        v-if="service.image_link"
                        :src="service.image_link"
                        :alt="getServiceTitle(service)"
                        class="service-card__icon-img"
                        loading="lazy"
                    >
                    <i v-else class="flaticon-monitoring color-2"></i>
                </span>
                <Link v-if="hasLink" :href="getServiceUrl(service)">
                    <h3 class="my-3"><span v-html="highlightedTitle"></span></h3>
                </Link>
                <h3 v-else class="my-3"><span v-html="highlightedTitle"></span></h3>
                <p class="service-card__desc" v-html="highlightedDesc"></p>
                <Link v-if="hasLink" :href="getServiceUrl(service)" class="service-btn service-card__btn mt-3"
                      :aria-label="trans('Learn More about') + ' ' + getServiceTitle(service)"
                      :title="trans('Learn More about') + ' ' + getServiceTitle(service)">
                    {{ trans("Learn More") }}
                </Link>
            </div>
        </template>
    </div>
</template>

<script setup>
import {computed} from 'vue'
import {usePage, Link} from '@inertiajs/vue3'

const props = defineProps({
    service: {
        type: Object,
        required: true
    },
    highlight: {
        type: String,
        default: ''
    },
    variant: {
        type: String,
        default: 'grid', // 'grid' or 'slider'
        validator: (value) => ['grid', 'slider'].includes(value)
    }
})

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const locale = computed(() => page.props.locale || 'en')

const cardClass = computed(() => {
    if (props.variant === 'slider') {
        return 'services-1__item'
    }
    return ''
})
const hasLink = computed(() => {
    return Boolean(props.service?.custom_url || props.service?.slug)
})
const truncate = (text, length) => {
    if (!text) return ''
    return text.length > length ? text.substring(0, length) + '...' : text
}

const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const escapeHtml = (value) =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')

const highlightText = (value) => {
    const text = value == null ? '' : String(value)
    const query = String(props.highlight || '').trim()
    if (!text) return ''
    if (!query) return escapeHtml(text)

    const markerStart = '[[[H]]]'
    const markerEnd = '[[[/H]]]'
    const pattern = new RegExp(`(${escapeRegExp(query)})`, 'gi')
    const marked = text.replace(pattern, `${markerStart}$1${markerEnd}`)
    const escaped = escapeHtml(marked)
    return escaped
        .replaceAll(escapeHtml(markerStart), '<mark class="search-highlight">')
        .replaceAll(escapeHtml(markerEnd), '</mark>')
}
// Helper function to safely get service URL
const getServiceUrl = (service) => {
    if (!service || !service.slug) {
        return service?.custom_url || '#'
    }
    try {
        if (service.custom_url) {
            return service.custom_url
        }
        return route('services.show', service.slug)
    } catch (e) {
        return service.custom_url || '#'
    }
}

// Helper function to get service title (handles translatable)
const getServiceTitle = (service) => {
    if (!service || !service.title) {
        return ''
    }
    if (typeof service.title === 'string') {
        return service.title
    }
    if (typeof service.title === 'object') {
        return service.title[locale.value] || service.title['en'] || service.title[Object.keys(service.title)[0]] || ''
    }
    return ''
}

const getServiceDesc = (service) => {
    if (!service || !service.description) {
        return ''
    }
    if (typeof service.description === 'string') {
        return service.description
    }
    if (typeof service.description === 'object') {
        return service.description[locale.value] || service.description['en'] || service.description[Object.keys(service.description)[0]] || ''
    }
    return ''
}

const highlightedTitle = computed(() => highlightText(getServiceTitle(props.service)))
const highlightedDesc = computed(() => highlightText(truncate(getServiceDesc(props.service), 120)))

</script>

<style scoped>
.service-card {
    height: 100%;
}

/* Grid variant styles (for services index page) */


.service-card__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 125px;
    height: 125px;
}

.service-card__icon-img {
    width: 125px;
    height: 125px;
    aspect-ratio: 1;
  clip-path: shape(from 23.42% 84.12%,curve to 17.32% 78.88% with 19.35% 82.64%,curve to 13.05% 71.69% with 15.28% 75.12%,curve to 7.06% 64.98% with 10.81% 68.26%,curve to 4.07% 57.10% with 3.30% 61.71%,curve to 6.90% 48.46% with 4.84% 52.50%,curve to 11.86% 41.26% with 8.97% 44.42%,curve to 11.87% 32.42% with 14.76% 38.10%,curve to 11.55% 23.06% with 8.99% 26.74%,curve to 18.70% 17.97% with 14.11% 19.37%,curve to 27.83% 16.49% with 23.29% 16.56%,curve to 34.64% 11.55% with 32.36% 16.42%,curve to 41.05% 4.98% with 36.92% 6.68%,curve to 49.65% 3.19% with 45.18% 3.27%,curve to 57.28% 8.27% with 54.12% 3.12%,curve to 64.70% 12.98% with 60.44% 13.42%,curve to 71.96% 15.14% with 68.95% 12.54%,curve to 78.02% 20.20% with 74.97% 17.74%,curve to 85.23% 24.76% with 81.07% 22.66%,curve to 92.28% 30.42% with 89.40% 26.85%,curve to 97.11% 38.27% with 95.16% 33.98%,curve to 95.43% 47.12% with 99.06% 42.56%,curve to 94.59% 56.39% with 91.80% 51.67%,curve to 93.05% 64.22% with 97.38% 61.11%,curve to 86.33% 70.56% with 88.73% 67.33%,curve to 82.83% 78.28% with 83.94% 73.78%,curve to 77.61% 84.36% with 81.73% 82.77%,curve to 69.52% 86.97% with 73.50% 85.95%,curve to 61.83% 89.22% with 65.54% 87.98%,curve to 54.20% 89.31% with 58.12% 90.45%,curve to 46.48% 88.93% with 50.29% 88.17%,curve to 38.81% 89.05% with 42.66% 89.70%,curve to 31.23% 87.01% with 34.96% 88.40%,curve to 23.42% 84.12% with 27.50% 85.61%);

}

:deep(.search-highlight) {
    background: rgba(204, 51, 51, 0.2);
    color: inherit;
    padding: 0 2px;
    border-radius: 4px;
}


.service-card__panel {
    border: 1px solid rgba(204, 51, 51, 0.12);
    border-radius: 24px;
    text-align: center;
    background: #fff;
    box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    height: 100%;
}

.service-card__panel:hover {
    transform: translateY(-6px);
    border-color: rgba(204, 51, 51, 0.4);
    box-shadow: 0 22px 45px rgba(15, 23, 42, 0.12);
}

.service-card__desc {
    color: #5b6b7a;
    margin-bottom: 0;
    min-height: 3.2em;
}

.service-card__btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 999px;
    border: 1px solid rgba(204, 51, 51, 0.35);
    color: #cc3333;
    font-weight: 600;
    transition: all 0.25s ease;
}

.service-card__btn:hover {
    background: #cc3333;
    color: #fff;
    border-color: #cc3333;
    box-shadow: 0 10px 20px rgba(204, 51, 51, 0.2);
}

</style>
