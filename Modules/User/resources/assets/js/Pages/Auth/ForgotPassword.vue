<template>
    <Head>
        <title>{{trans("Forgot Password")}} | {{seo.website_name}}</title>
    </Head>

    <app-layout>
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3">{{ trans("Forgot Password") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">{{ trans("Home") }}</Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans("Forgot Password") }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="contact-area ptb_100">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-lg-8">
                        <div class="contact-box text-center">
                            <div class="section-heading text-center mb-4">
                                <h2>{{ trans("Reset Your Password") }}</h2>
                                <p class="mt-3">
                                    {{ trans("Enter your email address and we'll send you a link to reset your password") }}
                                </p>
                            </div>
                            <form @submit.prevent="form.post(route('password.email'))">
                                <div class="form-group text-left">
                                    <label for="email">{{ trans('Email') }} <span class="text-danger">*</span></label>
                                    <input
                                        id="email"
                                        v-model="form.email"
                                        autofocus
                                        name="email"
                                        type="email"
                                        class="form-control"
                                        :placeholder="trans('Email')"
                                        :class="{ 'is-invalid': errors.email }"
                                        :disabled="form.processing"
                                        required
                                    >
                                    <div v-if="errors.email" class="invalid-feedback d-block">
                                        {{ errors.email }}
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    class="btn btn-bordered btn-block mt-3"
                                    :disabled="form.processing"
                                    :class="{ 'opacity-50': form.processing }"
                                >
                                    <span v-if="form.processing">
                                        <i class="fas fa-spinner fa-spin mr-2"></i>{{ trans("Sending...") }}
                                    </span>
                                    <span v-else>
                                        <i class="fas fa-envelope mr-2"></i>{{ trans("Send Email Verification") }}
                                    </span>
                                </button>
                                <div class="mt-3">
                                    <Link :href="route('login')" class="service-btn">
                                        {{ trans("Back to Login") }}
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </app-layout>
</template>


<script>
import {computed} from 'vue';
import {usePage, Link, useForm, Head} from '@inertiajs/vue3';
import AppLayout from '@/Layouts/App.vue';

export default {
    components: {
        AppLayout, Link, Head
    },
    props: {
        errors: Object
    },
    setup() {
        const page = usePage();

        const seo = computed(() => page.props.seo)
        const settings = computed(() => page.props.settings || {})
        const storage_path = computed(() => page.props.storage_path || '')
        const breadcrumbStyle = computed(() => settings.value.breadcrumb_img ? { backgroundImage: `url('${storage_path.value}${settings.value.breadcrumb_img}')` } : null)
        const trans = (key) => {
            try {
                return page.props.translations?.[key] || key;
            } catch (e) {
                return key;
            }
        };

        const form = useForm({
            email: '',
        });

        return {form, seo, trans, breadcrumbStyle};
    }
}

</script>

