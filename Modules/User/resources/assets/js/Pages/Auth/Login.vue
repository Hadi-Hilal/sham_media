<template>
    <Head>
        <title>{{trans("Login")}} | {{seo.website_name}}</title>
    </Head>

    <app-layout>
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3">{{ trans("Login") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">{{ trans("Home") }}</Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans("Login") }}</li>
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
                                <h2>{{ trans("Sign In to Your Account") }}</h2>
                                <p class="mt-3">{{ trans("Enter your credentials to access your account") }}</p>
                            </div>
                            <form @submit.prevent="form.post(route('login'))">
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
                                <div class="form-group text-left">
                                    <div class="">
                                        <input id="remember" v-model="form.remember" class="mx-1" type="checkbox">
                                        <label class="" for="remember">{{ trans("Remember Me") }}</label>
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    class="btn btn-bordered btn-block mt-3"
                                    :disabled="form.processing"
                                    :class="{ 'opacity-50': form.processing }"
                                    :aria-label="trans('Sign In')"
                                    :title="trans('Sign In')"
                                >
                                    <span v-if="form.processing">
                                        <i class="fas fa-spinner fa-spin mr-2" aria-hidden="true"></i>{{ trans("Signing In...") }}
                                    </span>
                                    <span v-else>
                                        <i class="fas fa-sign-in-alt mr-2" aria-hidden="true"></i>{{ trans("Sign In") }}
                                    </span>
                                </button>
                                <div class="mt-3">
                                    <Link :href="route('password.request')" class="service-btn">
                                        {{ trans("Forgot Password") }}
                                    </Link>
                                    <span class="mx-2">|</span>
                                    <Link :href="route('register')" class="service-btn">
                                        {{ trans("I Don't Have Account!") }}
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
            password: '',
            remember: false,
        });

        return {form, seo, trans, breadcrumbStyle};
    }
}

</script>

