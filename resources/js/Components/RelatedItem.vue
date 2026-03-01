<template>
    <div class="related-item-card service-card__panel p-4">
        <span class="icon-bg-2 service-card__icon">
            <img
                v-if="item.image_link"
                :src="item.image_link"
                :alt="getItemTitle(item)"
                class="service-card__icon-img wavy-circle"
                loading="lazy"
            >
            <i v-else class="flaticon-monitoring color-2"></i>
        </span>
        <Link :href="route(routeName, item.slug)">
            <h3 class="my-3">{{ getItemTitle(item) }}</h3>
        </Link>
        <p v-if="getItemDescription(item)" class="service-card__desc">{{ truncate(getItemDescription(item), 120) }}</p>
        <div v-if="showMeta && (item.delivery_date || item.location || item.client)" class="related-item__meta mt-2">
            <div v-if="item.client" class="project-client-meta mb-2">
                <img v-if="item.client.image_link" :src="item.client.image_link"
                     :alt="item.client.name">
                <span>{{ item.client.name }}</span>
            </div>

            <div v-if="item.delivery_date" class="mb-1">
                <span class="label me-1">{{ trans('Delivery Date') }}:</span>
                <span>{{ item.delivery_date }}</span>
            </div>
            <div v-if="item.location">
                <span class="label me-1">{{ trans('Location') }}:</span>
                <span>{{ item.location }}</span>
            </div>
        </div>
        <Link :href="route(routeName, item.slug)" class="service-btn service-card__btn mt-3">
            {{ trans("Learn More") }}
        </Link>
    </div>
</template>

<script setup>
import {computed} from 'vue'
import {usePage, Link} from '@inertiajs/vue3'

const props = defineProps({
    item: {
        type: Object,
        required: true,
    },
    routeName: {
        type: String,
        required: true,
    },
    showMeta: {
        type: Boolean,
        default: false,
    },
})

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const locale = computed(() => page.props.locale || 'en')

const getItemTitle = (item) => {
    if (!item || !item.title) {
        return ''
    }
    if (typeof item.title === 'string') {
        return item.title
    }
    if (typeof item.title === 'object') {
        return item.title[locale.value] ||
            item.title['en'] ||
            item.title[Object.keys(item.title)[0]] ||
            ''
    }
    return ''
}

const getItemDescription = (item) => {
    if (!item || !item.description) {
        return ''
    }
    if (typeof item.description === 'string') {
        return item.description
    }
    if (typeof item.description === 'object') {
        return item.description[locale.value] ||
            item.description['en'] ||
            item.description[Object.keys(item.description)[0]] ||
            ''
    }
    return ''
}

const truncate = (text, length = 120) => {
    if (!text) return ''
    return text.length > length ? `${text.slice(0, length)}...` : text
}
</script>

<style scoped>

.wavy-circle {
      aspect-ratio: 1;

      clip-path: shape(from 87.45% 45.02%,curve to 92.48% 56.45% with 90.99% 50.00%,curve to 92.05% 69.35% with 93.97% 62.91%,curve to 82.42% 77.15% with 90.14% 75.80%,curve to 71.01% 83.22% with 74.69% 78.49%,curve to 61.91% 91.53% with 67.33% 87.95%,curve to 49.74% 96.95% with 56.49% 95.12%,curve to 38.70% 91.46% with 42.99% 98.79%,curve to 25.99% 85.79% with 34.41% 84.13%,curve to 15.38% 80.54% with 17.56% 87.44%,curve to 14.30% 66.90% with 13.20% 73.65%,curve to 13.33% 55.08% with 15.41% 60.16%,curve to 11.20% 44.30% with 11.25% 50.00%,curve to 11.95% 32.32% with 11.14% 38.59%,curve to 16.84% 21.25% with 12.75% 26.06%,curve to 27.31% 15.38% with 20.92% 16.44%,curve to 38.83% 11.12% with 33.70% 14.32%,curve to 50.39% 5.23% with 43.95% 7.93%,curve to 62.85% 5.60% with 56.83% 2.53%,curve to 72.70% 14.03% with 68.88% 8.67%,curve to 79.11% 24.51% with 76.53% 19.39%,curve to 82.80% 34.84% with 81.69% 29.63%,curve to 87.45% 45.02% with 83.91% 40.04%);

}
.related-item-card {
    height: 100%;
    border: 1px solid rgba(204, 51, 51, 0.12);
    border-radius: 24px;
    background: #fff;
    box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.related-item-card:hover {
    transform: translateY(-6px);
    border-color: rgba(204, 51, 51, 0.4);
    box-shadow: 0 22px 45px rgba(15, 23, 42, 0.12);
}

.service-card__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.service-card__icon-img {
    width: 200px;
    height: 120px;
    object-fit: contain;
}

.service-card__desc {
    color: #64748b;
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 0;
}

.service-card__btn {
    display: inline-block;
    padding: 10px 24px;
    background: #cc3333;
    color: #fff;
    border-radius: 999px;
    font-weight: 600;
    font-size: 14px;
    text-decoration: none;
    transition: all 0.25s ease;
    border: none;
}

.service-card__btn:hover {
    background: #b32d2d;
    color: #fff;
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(204, 51, 51, 0.3);
}

.related-item__meta {
    display: flex;
    flex-direction: column;
    gap: 4px;
    color: #6c757d;
    font-size: 14px;
}

.project-client-meta {
    display: flex;
    align-items: center;
    gap: 6px;
}

.project-client-meta img {
    width: 20px;
    height: 20px;
    object-fit: contain;
    border-radius: 50%;
    background: #f5f5f5;
}

.related-item__meta .label {
    font-weight: 600;
    color: #2b2b2b;
    margin-right: 6px;
}

@media (max-width: 767.98px) {
    .related-item-card {
        border-radius: 14px;
        padding: 14px !important;
    }

    .service-card__icon-img {
        width: 120px;
        height: 82px;
    }

    .related-item-card h3 {
        font-size: 0.98rem;
        line-height: 1.45;
        margin-block: 0.7rem !important;
    }

    .service-card__desc {
        font-size: 0.9rem;
        line-height: 1.72;
        min-height: 0;
    }

    .related-item__meta {
        font-size: 0.83rem;
        line-height: 1.6;
    }

    .service-card__btn {
        width: 100%;
        text-align: center;
        justify-content: center;
        padding: 9px 12px;
        font-size: 0.87rem;
    }
}
</style>
