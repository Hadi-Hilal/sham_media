<template>
    <Head>
        <title>{{ trans('Rate Us') }} | {{ seo.website_name }}</title>
    </Head>
    <app-layout>
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3">{{ trans('Rate Us') }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">
                                        {{ trans('Home') }}
                                    </Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans('Rate Us') }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="my-5 ptb-50 ">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-12">
                        <div class="rate-us-card">
                            <h3 class="rate-us-title wow fadeInLeft animated" data-wow-delay=".3s">
                                {{ trans('Share your experience') }}
                            </h3>
                            <p class="rate-us-subtitle wow fadeInLeft animated" data-wow-delay=".5s">
                                {{ trans('Your feedback helps us improve our services.') }}
                            </p>

                            <div v-if="successMessage" class="alert alert-success mb-4">
                                {{ successMessage }}
                            </div>

                            <div v-if="errors.form" class="alert alert-danger mb-4">
                                {{ errors.form }}
                            </div>

                            <form @submit.prevent="submitForm" class="contact-us__form">
                                <div class="row">
                                    <div class="col-12 mb-3">
                                        <div class="contact-us__input">
                                            <label class="form-label">
                                                {{ trans('Rating') }} <span class="text-danger">*</span>
                                            </label>
                                            <div class="rating-input">
                                                <button
                                                    v-for="star in 5"
                                                    :key="star"
                                                    type="button"
                                                    class="rating-star"
                                                    :class="{ active: star <= form.rating }"
                                                    :aria-pressed="star <= form.rating"
                                                    :aria-label="trans('Rate') + ' ' + star + ' ' + trans('out of 5 stars')"
                                                    :title="trans('Rate') + ' ' + star + ' ' + trans('out of 5 stars')"
                                                    @click="setRating(star)"
                                                >
                                                    <i class="fas fa-star" aria-hidden="true"></i>
                                                </button>
                                                <span class="rating-value" v-if="form.rating">{{ form.rating }}/5</span>
                                            </div>
                                            <div v-if="errors.rating" class="text-danger mt-1 small">{{ errors.rating }}</div>
                                        </div>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <div class="contact-us__input">
                                            <label class="form-label">
                                                {{ trans('Name') }} <span class="text-danger">*</span>
                                            </label>
                                            <input
                                                v-model.trim="form.name"
                                                type="text"
                                                :placeholder="trans('Name')"
                                                :class="{ error: errors.name }"
                                                required
                                            />
                                            <div v-if="errors.name" class="text-danger mt-1 small">{{ errors.name }}</div>
                                        </div>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <div class="contact-us__input">
                                            <label class="form-label">{{ trans('Email') }}</label>
                                            <input
                                                v-model.trim="form.email"
                                                type="email"
                                                :placeholder="trans('Email')"
                                                :class="{ error: errors.email }"
                                            />
                                            <div v-if="errors.email" class="text-danger mt-1 small">{{ errors.email }}</div>
                                        </div>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <div class="contact-us__input">
                                            <label class="form-label">{{ trans('Position / Company') }}</label>
                                            <input
                                                v-model.trim="form.position"
                                                type="text"
                                                :placeholder="trans('Position / Company')"
                                                :class="{ error: errors.position }"
                                            />
                                            <div v-if="errors.position" class="text-danger mt-1 small">{{ errors.position }}</div>
                                        </div>
                                    </div>
                                    <div class="col-12 mb-3">
                                        <div class="contact-us__textarea">
                                            <label class="form-label">
                                                {{ trans('Your Testimonial') }} <span class="text-danger">*</span>
                                            </label>
                                            <textarea
                                                v-model.trim="form.quote"
                                                rows="4"
                                                :placeholder="trans('Your Testimonial')"
                                                :class="{ error: errors.quote }"
                                                required
                                            ></textarea>
                                            <div v-if="errors.quote" class="text-danger mt-1 small">{{ errors.quote }}</div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    class="btn btn-primary radius-100 mt-30"
                                    :disabled="isSubmitting"
                                    :class="{ 'opacity-50': isSubmitting }"
                                >
                                    <span v-if="isSubmitting">
                                        <i class="fas fa-spinner fa-spin me-2"></i>{{ trans('Submitting...') }}
                                    </span>
                                    <span v-else>
                                        <i class="fas fa-paper-plane me-2"></i>{{ trans('Submit') }}
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </app-layout>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { usePage, Link, Head } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key
const seo = computed(() => page.props.seo)
const settings = computed(() => page.props.settings || {})
const storage_path = computed(() => page.props.storage_path || '')
const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)

const form = reactive({
    name: '',
    email: '',
    position: '',
    quote: '',
    rating: 0,
})

const errors = reactive({})
const isSubmitting = ref(false)
const successMessage = ref('')
const setRating = (value) => {
    form.rating = value
}

const validateForm = () => {
    const nextErrors = {}

    if (!form.name || form.name.length < 2) {
        nextErrors.name = trans('Please enter your name.')
    }

    if (form.email) {
        const emailPattern = /^\S+@\S+\.\S+$/
        if (!emailPattern.test(form.email)) {
            nextErrors.email = trans('Please enter a valid email.')
        }
    }

    if (!form.rating || form.rating < 1) {
        nextErrors.rating = trans('Please select a rating.')
    }

    if (!form.quote || form.quote.length < 5) {
        nextErrors.quote = trans('Please share a short testimonial.')
    }



    return nextErrors
}

const resetForm = () => {
    form.name = ''
    form.email = ''
    form.position = ''

    form.quote = ''
    form.rating = 0


}

const submitForm = async () => {
    successMessage.value = ''
    Object.keys(errors).forEach((key) => {
        delete errors[key]
    })

    const nextErrors = validateForm()
    if (Object.keys(nextErrors).length) {
        Object.assign(errors, nextErrors)
        return
    }

    isSubmitting.value = true
    try {
        const payload = new FormData()
        payload.append('name', form.name)
        if (form.email) payload.append('email', form.email)
        if (form.position) payload.append('position', form.position)

        payload.append('quote', form.quote)
        payload.append('rating', String(form.rating))


        const response = await fetch('/api/testimonials/submit', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
            },
            body: payload,
        })

        if (response.status === 422) {
            const data = await response.json()
            if (data?.errors) {
                Object.entries(data.errors).forEach(([key, messages]) => {
                    errors[key] = Array.isArray(messages) ? messages[0] : messages
                })
            }
            return
        }

        if (!response.ok) {
            errors.form = trans('Something went wrong. Please try again.')
            return
        }

        const data = await response.json()
        successMessage.value = data.message || trans('Thank you! Your testimonial is pending approval.')
        resetForm()
    } catch (error) {
        errors.form = trans('Something went wrong. Please try again.')
    } finally {
        isSubmitting.value = false
    }
}
</script>

<style scoped>
.rate-us-card {
    background: #ffffff;
    border-radius: 16px;
    padding: 40px;
    box-shadow: 0 12px 30px rgba(17, 17, 17, 0.08);
}

.rate-us-title {
    color: var(--rr-heading-primary);
    font-family: var(--rr-ff-heading);
    font-weight: var(--rr-fw-sbold);
    margin-bottom: 10px;
}

.rate-us-subtitle {
    color: #646464;
    font-size: 18px;
    line-height: 1.6;
    margin-bottom: 32px;
}

.contact-us__form .form-label {
    font-weight: 600;
    color: var(--rr-heading-primary);
    margin-bottom: 8px;
}

.contact-us__form {
    margin-top: 12px;
}

.contact-us__form .contact-us__input input,
.contact-us__form .contact-us__textarea textarea {
    width: 100%;
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 12px 14px;
    font-size: 15px;
    color: #111111;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.contact-us__form .contact-us__input input:focus,
.contact-us__form .contact-us__textarea textarea:focus {
    outline: none;
    border-color: var(--rr-theme-primary);
    box-shadow: 0 0 0 3px rgba(204, 51, 51, 0.15);
}

.contact-us__form .contact-us__input input.error,
.contact-us__form .contact-us__textarea textarea.error {
    border-color: #dc3545;
}

.contact-us__form .contact-us__textarea textarea {
    min-height: 140px;
    resize: vertical;
}

.rating-input {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin: 6px 0 10px;
}

.rating-star {
    background: transparent;
    border: none;
    color: #d4d4d4;
    font-size: 22px;
    padding: 0;
    cursor: pointer;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.rating-star.active {
    color: var(--rr-theme-primary);
}

.rating-value {
    font-weight: 600;
    color: #333333;
}

.rate-us-card .rr-btn {
    background-color: var(--rr-theme-primary);
    color: #ffffff;
    border: none;
    border-radius: 6px;
    padding: 12px 28px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background-color 0.2s ease;
}

.rate-us-card .rr-btn:hover {
    background-color: var(--rr-theme-primary);
    color: #ffffff;
}

.rate-us-card .rr-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

@media (max-width: 768px) {
    .rate-us-card {
        padding: 28px 22px;
    }

    .rate-us-subtitle {
        font-size: 16px;
    }
}
</style>
