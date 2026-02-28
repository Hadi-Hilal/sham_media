<template>
    <section
        v-if="faqsToShow.length"
        class="section blog-area ptb_100"
    >
        <div class="container">
            <div class="row">
                <div class="col-12">
                    <!-- Section Heading -->
                    <div class="section-heading text-center mb-5">
                        <h2 class="text-uppercase mb-3">{{ trans('Frequently Asked Questions') }}</h2>
                        <p class="text-muted">{{ trans('Find answers to common questions') }}</p>
                    </div>
                </div>
            </div>
            <div class="row justify-content-center">
                <div class="col-lg-10">
                    <div class="accordion faq-accordion" id="faqAccordion">
                        <div
                            v-for="faq in faqsToShow"
                            :key="faq.id"
                            class="accordion-item faq-item"
                        >
                            <h3 class="accordion-header" :id="`faq-heading-${faq.id}`">
                                <button
                                    class="accordion-button"
                                    type="button"
                                    @click="toggleFaq(faq.id)"
                                    :class="{ collapsed: !isFaqOpen(faq.id) }"
                                    :aria-expanded="isFaqOpen(faq.id)"
                                    :aria-controls="`faq-collapse-${faq.id}`"
                                >
                                    <span class="faq-question">
                                        {{ translatedQuestion(faq) }}
                                    </span>
                                </button>
                            </h3>
                            <div
                                :id="`faq-collapse-${faq.id}`"
                                class="accordion-collapse collapse"
                                :class="{ show: isFaqOpen(faq.id) }"
                                :aria-labelledby="`faq-heading-${faq.id}`"
                                data-bs-parent="#faqAccordion"
                            >
                                <div class="accordion-body">
                                    <p class="faq-answer" v-html="translatedAnswer(faq)"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import {computed, ref} from 'vue'
import {usePage} from '@inertiajs/vue3'

const props = defineProps({
    faqs: {
        type: Array,
        default: () => [],
    },
})

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const locale = computed(() => page.props.locale || 'en')

const faqsToShow = computed(() => props.faqs || [])

const openFaqId = ref(null)

const toggleFaq = (id) => {
    openFaqId.value = openFaqId.value === id ? null : id
}

const isFaqOpen = (id) => openFaqId.value === id

const translatedQuestion = (faq) => {
    if (!faq || !faq.question) return ''
    const loc = locale.value
    if (typeof faq.question === 'string') return faq.question
    return faq.question[loc] || Object.values(faq.question)[0] || ''
}

const translatedAnswer = (faq) => {
    if (!faq || !faq.answer) return ''
    const loc = locale.value
    if (typeof faq.answer === 'string') return faq.answer
    return faq.answer[loc] || Object.values(faq.answer)[0] || ''
}
</script>

<style scoped>
.faq-accordion .faq-item {
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 15px;
    border: 1px solid var(--theme-color-border, #e5e7eb);
    background-color: var(--theme-color-surface, #ffffff);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    transition: box-shadow 0.3s ease;
}

.faq-accordion .faq-item:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.faq-accordion .accordion-button {
    font-weight: 600;
    font-size: 16px;
    padding: 20px 24px;
    color: var(--theme-color-text-strong, #2b2b2b);
    background-color: var(--theme-color-surface, #ffffff);
    border: none;
    box-shadow: none;
    text-align: left;
}

.faq-accordion .accordion-button:not(.collapsed) {
    color: var(--theme-color-primary, #cc3333);
    background-color: var(--theme-color-surface, #ffffff);
    box-shadow: none;
}

.faq-accordion .accordion-button:not(.collapsed)::after {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23cc3333'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");
}

.faq-accordion .accordion-button:focus {
    border-color: var(--theme-color-primary, #cc3333);
    box-shadow: 0 0 0 0.25rem rgba(204, 51, 51, 0.25);
}

.faq-accordion .accordion-button.collapsed::after {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%232b2b2b'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");
}

.faq-question {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex: 1;
}

.faq-answer {
    margin-bottom: 0;
    font-size: 15px;
    line-height: 1.8;
    color: var(--theme-color-text-muted, #646464);
}

.faq-answer :deep(p) {
    margin-bottom: 10px;
}

.faq-answer :deep(p:last-child) {
    margin-bottom: 0;
}

.accordion-body {
    padding: 20px 24px;
    background-color: var(--theme-color-surface, #ffffff);
}
</style>







