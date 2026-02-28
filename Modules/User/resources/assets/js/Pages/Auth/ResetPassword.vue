<template>
    <Head>
        <title>{{trans("Reset Password")}} | {{seo.website_name}}</title>
    </Head>

    <app-layout>
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3">{{ trans("Reset Password") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">{{ trans("Home") }}</Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans("Reset Password") }}</li>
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
                                <h2>{{ trans("Set New Password") }}</h2>
                                <p class="mt-3">{{ trans("Enter your email and new password to reset your account") }}</p>
                            </div>
                            <form @submit.prevent="form.post(route('password.update'))">
                                <input :value="form.token" name="token" type="hidden">
                                <div class="row">
                                    <div class="col-12">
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
                                    </div>
                                    <div class="col-sm-6">
                                        <div class="form-group text-left">
                                            <label for="password">{{ trans('Password') }} <span class="text-danger">*</span></label>
                                            <input
                                                id="password"
                                                v-model="form.password"
                                                name="password"
                                                type="password"
                                                class="form-control"
                                                :placeholder="trans('Password')"
                                                :class="{ 'is-invalid': errors.password }"
                                                :disabled="form.processing"
                                                required
                                            >
                                            <div v-if="errors.password" class="invalid-feedback d-block">
                                                {{ errors.password }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-sm-6">
                                        <div class="form-group text-left">
                                            <label for="password_confirmation">
                                                {{ trans('Confirm Password') }} <span class="text-danger">*</span>
                                            </label>
                                            <input
                                                id="password_confirmation"
                                                v-model="form.password_confirmation"
                                                name="password_confirmation"
                                                type="password"
                                                class="form-control"
                                                :placeholder="trans('Confirm Password')"
                                                :class="{ 'is-invalid': errors.password_confirmation }"
                                                :disabled="form.processing"
                                                required
                                            >
                                            <div v-if="errors.password_confirmation" class="invalid-feedback d-block">
                                                {{ errors.password_confirmation }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <button
                                            type="submit"
                                            class="btn btn-bordered btn-block mt-3"
                                            :disabled="form.processing"
                                            :class="{ 'opacity-50': form.processing }"
                                        >
                                            <span v-if="form.processing">
                                                <i class="fas fa-spinner fa-spin mr-2"></i>{{ trans("Resetting...") }}
                                            </span>
                                            <span v-else>
                                                <i class="fas fa-key mr-2"></i>{{ trans("Reset Password") }}
                                            </span>
                                        </button>
                                    </div>
                                    <div class="col-12 mt-3 text-center">
                                        <Link :href="route('login')" class="service-btn">
                                            {{ trans("Back to Login") }}
                                        </Link>
                                    </div>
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
        const params = new URLSearchParams(window.location.search);
        const form = useForm({
            email: '',
            password: '',
            remember: false,
            token: params.get('token') || ''
        });

        return {form, seo, trans, breadcrumbStyle};
    }
}

</script>

