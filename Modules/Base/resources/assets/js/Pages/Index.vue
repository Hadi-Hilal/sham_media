<!-- resources/js/Pages/Index.vue -->
<template>
    <SeoHead
        :title="`${trans('Home')} | ${seo.website_name}`"
        :description="seo.website_desc || seo.about_us || ''"
        :image="settings.hero_img ? storage_path + settings.hero_img : null"
        type="website"
    />
    <app-layout>
        <!-- Welcome Area -->
        <section id="home" class="section welcome-area bg-overlay overflow-hidden d-flex align-items-center"
                 :style="heroBackground">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-12 col-md-7">
                        <div class="welcome-intro">
                            <h1 class="text-white">{{seo.main_title}}</h1>
                            <p class="text-white my-4">
                               {{seo.about_us}}
                            </p>
                            <div class="button-group">
                                <Link :href="route('services.index')" class="btn btn-bordered-white">
                                  <i class="bi bi-eye mx-1"></i>  {{ trans('Explore Our Services') }}
                                </Link>
                                <Link :href="route('contact-us')" class="btn btn-bordered-white d-none d-sm-inline-block">
                                  <i class="bi bi-chat-square-dots mx-1"></i>  {{ trans('Contact Us') }}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 col-md-5">
                        <div class="welcome-thumb-wrapper mt-5 mt-md-0">
                            <span class="welcome-thumb-1">
                                <img class="welcome-animation d-block ml-auto"
                                    :src="(asset_path + 'images/home/thumb_1.webp').replace(/([^:]\/)\/+/g, '$1')" 
                                    :alt="trans('Welcome image')"
                                    loading="lazy"
                                    decoding="async">
                            </span>
                            <span class="welcome-thumb-5">
                                <img class="welcome-animation d-block" 
                                     :src="(asset_path + 'images/home/thumb_5.webp').replace(/([^:]\/)\/+/g, '$1')"
                                     :alt="trans('Welcome image')"
                                     loading="lazy"
                                     decoding="async">
                            </span>
                            <span class="welcome-thumb-6">
                                <img class="welcome-animation d-block" 
                                     :src="(asset_path + 'images/home/thumb_6.webp').replace(/([^:]\/)\/+/g, '$1')"
                                     :alt="trans('Welcome image')"
                                     loading="lazy"
                                     decoding="async">
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="shape shape-bottom">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none"
                     fill="var(--theme-color-inverse)">
                    <path class="shape-fill"
                          d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"></path>
                </svg>
            </div>
        </section>

        <!-- Clients Carousel -->
        <section class="section promo-area ptb_100">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-8">
                        <div class="section-heading text-center mb-4">
                            <h2>{{ trans('Our Clients') }}</h2>
                            <p class="mt-3">
                                {{ trans('A glimpse of the partners who trust us') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div v-if="clientsWithMinLength.length" class="row">
                    <div class="col-12">
                        <div class="swiper clients-swiper">
                            <div class="swiper-wrapper">
                                <div
                                    v-for="(client, index) in clientsWithMinLength"
                                    :key="client.id ? `${client.id}-${client._repeatKey || 0}` : index"
                                    class="swiper-slide text-center p-3"
                                >
                                    <a v-if="client.link" :href="client.link" target="_blank" rel="noopener">
                                        <img
                                            v-if="client.image"
                                            :src="storage_path + client.image"
                                            :alt="translatedClientName(client)"
                                            class="img-fluid mx-auto d-block"
                                            loading="lazy"
                                        >
                                        <span v-else class="d-block">{{ translatedClientName(client) }}</span>
                                    </a>
                                    <template v-else>
                                        <img
                                            v-if="client.image"
                                            :src="storage_path + client.image"
                                            :alt="translatedClientName(client)"
                                            class="img-fluid mx-auto d-block"
                                            loading="lazy"
                                        >
                                        <span v-else class="d-block">{{ translatedClientName(client) }}</span>
                                    </template>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-else class="row">
                    <div class="col-12">
                        <div class="text-center text-muted">
                            {{ trans('No clients available at the moment.') }}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Content Area -->
        <section class="section content-area bg-grey ptb_150">
            <div class="shape shape-top">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none"
                     fill="var(--theme-color-inverse)">
                    <path class="shape-fill"
                          d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
                c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
                c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"></path>
                </svg>
            </div>
            <div class="container">
                <div class="row justify-content-between">
                    <div class="col-12 col-lg-6">
                        <div class="content-inner text-center">
                            <div class="section-heading text-center mb-3">
                                <h2>{{ trans('We build digital products that scale.') }}</h2>
                                <p class="d-none d-sm-block mt-4">
                                    {{ trans('From clean code to scalable systems, we turn ideas into fast, secure, and future-ready software that grows with your business.') }}
                                </p>
                                <p class="d-block d-sm-none mt-4">
                                    {{ trans('From clean code to scalable systems, we turn ideas into fast, secure, and future-ready software that grows with your business.') }}
                                </p>
                            </div>
                            <ul class="content-list text-left">
                                <li class="single-content-list media py-2">
                                    <div class="content-icon pr-4">
                                        <span class="color-1"><i class="fas fa-angle-double-right"></i></span>
                                    </div>
                                    <div class="content-text media-body">
                                        <span><b>{{ trans('Web & System Development') }}</b><br>{{ trans('Custom websites and systems built for performance, security, and real-world usage - not just good looks.') }}</span>
                                    </div>
                                </li>
                                <li class="single-content-list media py-2">
                                    <div class="content-icon pr-4">
                                        <span class="color-1"><i class="fas fa-angle-double-right"></i></span>
                                    </div>
                                    <div class="content-text media-body">
                                        <span><b>{{ trans('Mobile & Application Development') }}</b><br>{{ trans('Smart, user-friendly applications designed to scale, perform, and keep users coming back.') }}</span>
                                    </div>
                                </li>
                            </ul>
                                <Link :href="route('services.index')" class="btn btn-bordered mt-4" :aria-label="trans('Learn More about our services')" :title="trans('Learn More about our services')">{{ trans('Learn More') }}</Link>
                        </div>
                    </div>
                    <div class="col-12 col-lg-6">
                        <div class="service-thumb mx-auto pt-4 pt-lg-0">
                            <img :src="asset_path + 'images/home/coding.png'" :alt="trans('Digital growth illustration')">
                        </div>
                    </div>
                </div>
            </div>
            <div class="shape shape-bottom">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none"
                     fill="var(--theme-color-inverse)">
                    <path class="shape-fill"
                          d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"></path>
                </svg>
            </div>
        </section>

        <!-- Content Area 2 -->
        <section class="section content-area ptb_150">
            <div class="container">
                <div class="row justify-content-between">
                    <div class="col-12 col-lg-6">
                        <div class="profile-circle-wrapper circle-animation d-none d-sm-block">
                            <div class="profile-inner">
                                <div class="profile-circle circle-lg">
                                    <span class="profile-icon icon-1">
                                        <img class="icon-1-img"
                                             :src="asset_path + 'images/home/profile_icon_1.svg'"/>
                                    </span>
                                    <span class="profile-icon icon-2">
                                        <img class="icon-2-img"
                                               :src="asset_path + 'images/home/profile_icon_2.svg'"/>
                                    </span>
                                    <span class="profile-icon icon-3">
                                        <img class="icon-3-img"
                                              :src="asset_path + 'images/home/profile_icon_1.svg'"/>
                                    </span>
                                    <span class="profile-icon icon-4">
                                        <img class="icon-4-img"
                                              :src="asset_path + 'images/home/profile_icon_2.svg'"/>
                                    </span>
                                </div>
                                <div class="profile-circle circle-md">
                                    <span class="profile-icon icon-5">
                                        <img class="icon-5-img"
                                              :src="asset_path + 'images/home/profile_icon_3.svg'"/>
                                    </span>
                                    <span class="profile-icon icon-6">
                                        <img class="icon-6-img"
                                              :src="asset_path + 'images/home/profile_icon_3.svg'"/>
                                    </span>
                                    <span class="profile-icon icon-7">
                                        <img class="icon-7-img"
                                               :src="asset_path + 'images/home/profile_icon_3.svg'"/>
                                    </span>
                                </div>
                                <div class="profile-circle circle-sm">
                                    <span class="profile-icon icon-8">
                                        <img class="icon-8-img"
                                               :src="asset_path + 'images/home/profile_icon_4.svg'"/>
                                    </span>
                                    <span class="profile-icon icon-9">
                                        <img class="icon-9-img"
                                               :src="asset_path + 'images/home/profile_icon_4.svg'"/>
                                    </span>
                                </div>
                            </div>
                            <img class="folder-img"   :src="asset_path + 'images/home/folders.webp'"/>
                        </div>
                    </div>
                    <div class="col-12 col-lg-6">
                        <div class="content-inner text-center pt-sm-4 pt-lg-0 mt-sm-5 mt-lg-0">
                            <div class="section-heading text-center mb-3">
                                <h2>{{ trans('We help brands grow smarter and faster.') }}</h2>
                                <p class="d-none d-sm-block mt-4">
                                    {{ trans('Through strategic marketing, scroll-stopping content, and data-driven social media, we turn attention into real business growth.') }}
                                </p>
                                <p class="d-block d-sm-none mt-4">
                                    {{ trans('Through strategic marketing, scroll-stopping content, and data-driven social media, we turn attention into real business growth.') }}
                                </p>
                            </div>
                            <ul class="content-list text-left">
                                <li class="single-content-list media py-2">
                                    <div class="content-icon pr-4">
                                        <span class="color-2"><i class="fas fa-angle-double-right"></i></span>
                                    </div>
                                    <div class="content-text media-body">
                                        <span><b>{{ trans('Online Presence') }}</b><br>{{ trans('We build a strong, consistent digital presence that makes your brand instantly recognizable and impossible to ignore across all platforms.') }}</span>
                                    </div>
                                </li>
                                <li class="single-content-list media py-2">
                                    <div class="content-icon pr-4">
                                        <span class="color-2"><i class="fas fa-angle-double-right"></i></span>
                                    </div>
                                    <div class="content-text media-body">
                                        <span><b>{{ trans('Marketing Strategy') }}</b><br>{{ trans('No random posts. No guesswork. We craft clear marketing strategies based on your goals, your audience, and what actually converts.') }}</span>
                                    </div>
                                </li>
                                <li class="single-content-list media py-2">
                                    <div class="content-icon pr-4">
                                        <span class="color-2"><i class="fas fa-angle-double-right"></i></span>
                                    </div>
                                    <div class="content-text media-body">
                                        <span><b>{{ trans('Promote Local Sales') }}</b><br>{{ trans('We help local businesses win locally - targeted campaigns that drive foot traffic, leads, and real sales in your area.') }}</span>
                                    </div>
                                </li>
                            </ul>
                                <Link :href="route('services.index')" class="btn btn-bordered mt-4" :aria-label="trans('Learn More about our services')" :title="trans('Learn More about our services')">{{ trans('Learn More') }}</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Service Area -->
        <section id="service" class="section service-area bg-grey ptb_150">
            <div class="shape shape-top">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none"
                     fill="var(--theme-color-inverse)">
                    <path class="shape-fill"
                          d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
                c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
                c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"></path>
                </svg>
            </div>
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-7">
                        <div class="section-heading text-center">
                            <h2>{{ trans('We provide the best digital services') }}</h2>
                            <p class="d-none d-sm-block mt-4">
                                {{ trans('End-to-end digital services built to deliver results - strategy, design, and development that move your business forward.') }}
                            </p>
                            <p class="d-block d-sm-none mt-4">
                                {{ trans('End-to-end digital services built around your goals.') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="row" v-if="serviceCategoryCards.length">
                    <div
                        v-for="category in serviceCategoryCards"
                        :key="category.id || category.slug"
                        class="col-12 col-md-6 col-lg-4"
                    >
                        <ServiceCard :service="category" />
                    </div>
                </div>
                <div class="row" v-else>
                    <div class="col-12 text-center text-muted">
                        {{ trans('No service categories available at the moment.') }}
                    </div>
                </div>
            </div>
            <div class="shape shape-bottom">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none"
                     fill="var(--theme-color-inverse)">
                    <path class="shape-fill"
                          d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
        c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
        c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"></path>
                </svg>
            </div>
        </section>

        <!-- Portfolio Area -->
        <section id="portfolio" class="portfolio-area overflow-hidden ptb_100" v-if="portfolioProjects.length">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-7">
                        <div class="section-heading text-center">
                            <h2>{{ trans('Our Recent Works') }}</h2>
                            <p class="d-none d-sm-block mt-4">
                                {{ trans('A selection of projects where thoughtful strategy met clean execution and measurable results.') }}
                            </p>
                            <p class="d-block d-sm-none mt-4">
                                {{ trans('Projects where strategy meets execution.') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="row justify-content-center text-center">
                    <div class="col-12">
                        <ul class="nav nav-pills clients-tabs flex-wrap gap-2 justify-content-center mb-4 mb-md-5">
                            <li class="nav-item">
                                <button
                                    type="button"
                                    class="nav-link"
                                    :class="{ active: activeProjectFilter === 'all' }"
                                    @click="activeProjectFilter = 'all'"
                                    :aria-label="trans('Show all projects')"
                                    :title="trans('Show all projects')"
                                >
                                    {{ trans('All') }}
                                </button>
                            </li>
                            <li
                                v-for="service in projectServices"
                                :key="service.id || service.slug"
                                class="nav-item"
                            >
                                <button
                                    type="button"
                                    class="nav-link"
                                    :class="{ active: activeProjectFilter === (service.slug || service.id) }"
                                    @click="activeProjectFilter = service.slug || service.id"
                                    :aria-label="trans('Filter projects by') + ': ' + getServiceTitle(service)"
                                    :title="trans('Filter projects by') + ': ' + getServiceTitle(service)"
                                >
                                    {{ getServiceTitle(service) }}
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="row items portfolio-items">
                    <div
                        v-for="project in filteredPortfolioProjects"
                        :key="project.id || project.slug"
                        class="col-12 col-sm-6 col-lg-4 portfolio-item"
                        :data-groups="getProjectGroups(project)"
                    >
                        <div class="single-case-studies">
                            <Link :href="getProjectUrl(project)">
                                <img :src="project.image_link" :alt="getProjectTitle(project)">
                            </Link>
                            <Link :href="getProjectUrl(project)" class="case-studies-overlay">
                                <span class="overlay-text text-center p-3">
                                    <h3 class="text-white mb-3">{{ getProjectTitle(project) }}</h3>
                                    <p class="text-white">{{ truncate(getProjectDesc(project), 90) }}</p>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div class="row justify-content-center">
                    <Link :href="route('projects.index')" class="btn btn-bordered mt-4 w-25" :aria-label="trans('View more projects')" :title="trans('View more projects')">{{ trans('View More') }}</Link>
                </div>
            </div>
        </section>

        <!-- Review Area -->
        <section id="review" class="section review-area bg-overlay ptb_100" v-if="testimonialList.length">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-10 col-lg-7">
                        <div class="section-heading text-center">
                            <h2 class="text-white">{{ trans('What our clients say') }}</h2>
                            <p class="text-white d-none d-sm-block mt-4">
                                {{ trans('Real feedback from teams we helped grow through design, development, and marketing.') }}
                            </p>
                            <p class="text-white d-block d-sm-none mt-4">
                                {{ trans('Real feedback from teams we support.') }}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="client-reviews owl-carousel">
                        <div v-for="testimonial in testimonialList" :key="testimonial.id" class="single-review p-5">
                            <div class="review-content">
                                <div class="review-text">
                                    <p>{{ getTestimonialQuote(testimonial) }}</p>
                                </div>
                                <div class="quot-icon">
                                    <img class="avatar-sm" :src="themePath + 'img/quote.png'" :alt="trans('Quote icon')">
                                </div>
                            </div>
                            <div class="reviewer media mt-3">
                                <div class="reviewer-thumb">

                                </div>
                                <div class="reviewer-meta media-body align-self-center ml-4">
                                    <h5 class="reviewer-name color-primary mb-2">{{ getTestimonialName(testimonial) }}</h5>
                                    <h6 class="text-secondary fw-6">{{ getTestimonialPosition(testimonial) }}</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Area -->
        <section id="contact" class="contact-area ptb_100">
            <div class="container">
                <div class="row justify-content-between align-items-center">
                    <div class="col-12 col-lg-5">
                        <div class="section-heading text-center mb-3">
                            <h2>{{ trans("Contact Us") }}</h2>
                            <p class="d-none d-sm-block mt-4">
                                {{ trans('Tell us about your project or ask a quick question - we reply fast and with clarity.') }}
                            </p>
                            <p class="d-block d-sm-none mt-4">
                                {{ trans("Tell us about your project and we'll reply fast.") }}
                            </p>
                        </div>
                        <div class="contact-us">
                            <ul>
                                <li
                                    v-if="contactPhone"
                                    class="contact-info color-1 bg-hover active hover-bottom text-center p-5 m-3"
                                >
                                    <span><i class="fas fa-mobile-alt fa-3x"></i></span>
                                    <a class="d-block my-2" :href="`tel:${contactPhone}`">
                                        <h3>{{ contactPhone }}</h3>
                                    </a>
                                    <p>{{ trans('Call us for any inquiries') }}</p>
                                </li>
                                <li
                                    v-if="contactEmail"
                                    class="contact-info color-3 bg-hover active hover-bottom text-center p-5 m-3"
                                >
                                    <span><i class="fas fa-envelope-open-text fa-3x"></i></span>
                                    <a class="d-block my-2" :href="`mailto:${contactEmail}`">
                                        <h3>{{ contactEmail }}</h3>
                                    </a>
                                    <p>{{ trans('Send us an email anytime') }}</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-12 col-lg-6 pt-4 pt-lg-0">
                        <div class="contact-box text-center">
                            <p class="mb-2">{{trans("Fill out the form below and we'll get back to you as soon as possible")}}</p>
                            <form id="contact-form" method="POST" action="#">
                                <div class="row">
                                    <div class="col-12">
                                        <div class="form-group">
                                            <input type="text" class="form-control" name="name" :placeholder="trans('Name')"
                                                   required="required">
                                        </div>
                                        <div class="form-group">
                                            <input type="text" class="form-control" name="company"
                                                   :placeholder="trans('Company Name')" required="required">
                                        </div>
                                        <div class="form-group">
                                            <input type="email" class="form-control" name="email" :placeholder="trans('Email')"
                                                   required="required">
                                        </div>
                                        <div class="form-group">
                                            <input type="text" class="form-control" name="subject" :placeholder="trans('Phone')"
                                                   required="required">
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <div class="form-group">
                                            <textarea class="form-control" name="message" :placeholder="trans('Message')"
                                                      required="required"></textarea>
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <button type="submit" class="btn btn-bordered active btn-block mt-3" :aria-label="trans('Send Message')" :title="trans('Send Message')">
                                            <span class="text-white pr-3"><i class="fas fa-paper-plane" aria-hidden="true"></i></span>
                                            {{ trans('Send Message') }}
                                        </button>
                                    </div>
                                </div>
                            </form>
                            <p class="form-message"></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Area -->
<!--        <section class="section cta-area bg-overlay ptb_100">-->
<!--            <div class="container">-->
<!--                <div class="row justify-content-center">-->
<!--                    <div class="col-12 col-lg-10">-->
<!--                        <div class="section-heading text-center m-0">-->
<!--                            <h2 class="text-white">{{ trans('Looking for the best digital agency & marketing solution?') }}</h2>-->
<!--                            <p class="text-white d-none d-sm-block mt-4">-->
<!--                                {{ trans('Get a tailored plan for web, marketing, and growth - built around your goals.') }}-->
<!--                            </p>-->
<!--                            <p class="text-white d-block d-sm-none mt-4">-->
<!--                                {{ trans('Get a tailored plan for your goals.') }}-->
<!--                            </p>-->
<!--                            <Link :href="route('contact-us')" class="btn btn-bordered-white mt-4">{{ trans('Contact Us') }}</Link>-->
<!--                        </div>-->
<!--                    </div>-->
<!--                </div>-->
<!--            </div>-->
<!--        </section>-->
    </app-layout>
</template>

<script setup>
import {computed, onMounted, nextTick, ref} from 'vue'
import {usePage, Link} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'
import ServiceCard from '@/Components/ServiceCard.vue'
import SeoHead from '@/Components/SeoHead.vue'

const page = usePage()
const trans = (key) => page.props.translations[key] || key;
const seo = computed(() => page.props.seo)
const settings = computed(() => page.props.settings)
const asset_path = computed(() => page.props.asset_path || '')
const themePath = computed(() => `${asset_path.value}site/`)
const storage_path = computed(() => page.props.storage_path || '')

const heroBackground = computed(() => {
    const heroImg = settings.value?.hero_img
    if (heroImg) {
        // Ensure proper URL encoding and use scroll instead of fixed for better cross-browser compatibility
        const imageUrl = `${storage_path.value}${heroImg}`.replace(/([^:]\/)\/+/g, "$1")
        return {
            backgroundImage: `url('${imageUrl}')`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
            backgroundAttachment: 'scroll' // Changed from 'fixed' for better Firefox compatibility
        }
    }
    return {}
})
const locale = computed(() => page.props.locale)
const posts = computed(() => page.props.posts || [])
const services = computed(() => page.props.services || [])
const serviceCategories = computed(() => page.props.serviceCategories || [])
const slides = computed(() => page.props.slides || [])
const clients = computed(() => page.props.clients || [])
const faqs = computed(() => page.props.faqs || [])
const testimonials = computed(() => page.props.testimonials || [])
const projects = computed(() => page.props.projects || [])

const portfolioProjects = computed(() => projects.value.slice(0, 6))
const testimonialList = computed(() => testimonials.value.slice(0, 3))
const contactPhone = computed(() =>
    settings.value?.phone ||
    settings.value?.mobile ||
    settings.value?.contact_phone ||
    settings.value?.phone1 ||
    ''
)
const contactEmail = computed(() =>
    settings.value?.email ||
    settings.value?.contact_email ||
    settings.value?.mail ||
    ''
)

const truncate = (text, length = 120) => {
    if (!text) return ''
    return text.length > length ? `${text.slice(0, length)}...` : text
}

const translateField = (value) => {
    if (!value) {
        return ''
    }

    // If it's already a string, just return it.
    if (typeof value === 'string') {
        return value
    }

    // If it's an object/array of translations, pick the current locale if available.
    const loc = locale.value
    if (typeof value === 'object' && value !== null) {
        return value[loc] || value.en || value[Object.keys(value)[0]] || ''
    }

    return ''
}

const getCategoryName = (category) => translateField(category?.title) || category?.title || ''
const getCategoryUrl = (category) => {
    if (!category || !category.slug) {
        return route('services.index')
    }
    try {
        return route('services.index', {category: category.slug})
    } catch (e) {
        return route('services.index')
    }
}

const serviceCategoryCards = computed(() => {
    return (serviceCategories.value || []).map((category) => ({
        id: category.id,
        title: category.title,
        slug: category.slug,
        description: translateField(category?.description) || category?.description || '',
        image_link: category?.image_link || '',
        custom_url: getCategoryUrl(category),
    }))
})

const getProjectTitle = (project) => translateField(project?.title) || project?.title || ''
const getServiceTitle = (service) => translateField(service?.title) || service?.title || ''
const getProjectDesc = (project) => translateField(project?.description) || project?.description || ''
const getProjectUrl = (project) => {
    if (!project || !project.slug) {
        return route('projects.index')
    }
    try {
        return route('projects.show', project.slug)
    } catch (e) {
        return route('projects.index')
    }
}

const getTestimonialName = (testimonial) => translateField(testimonial?.name) || testimonial?.name || ''
const getTestimonialPosition = (testimonial) => translateField(testimonial?.position) || testimonial?.position || ''
const getTestimonialQuote = (testimonial) => translateField(testimonial?.quote) || testimonial?.quote || ''
// Clients slider helpers
const translatedClientName = (client) => translateField(client.name)

// Ensure at least 10 items in slider by repeating clients array if needed
const clientsWithMinLength = computed(() => {
    const raw = clients.value || []
    if (!raw.length) return []

    const min = 10
    const result = []
    let repeatKey = 0

    while (result.length < min) {
        for (const c of raw) {
            result.push({
                ...c,
                _repeatKey: repeatKey,
            })
            if (result.length >= min) break
        }
        repeatKey++
        if (repeatKey > 10) break // safety guard
    }

    return result
})

const projectServices = computed(() => {
    const items = new Map()

    for (const project of portfolioProjects.value) {
        const service = project?.service
        const key = service?.slug || service?.id
        if (key && !items.has(key)) {
            items.set(key, service)
        }
    }

    return Array.from(items.values())
})

const activeProjectFilter = ref('all')

const filteredPortfolioProjects = computed(() => {
    if (activeProjectFilter.value === 'all') {
        return portfolioProjects.value
    }
    const selected = String(activeProjectFilter.value)
    return portfolioProjects.value.filter((project) => {
        const key = project?.service?.slug || project?.service?.id
        return key && String(key) === selected
    })
})

const getProjectGroups = (project) => {
    const groups = ['all']
    const serviceKey = project?.service?.slug || project?.service?.id
    if (serviceKey) {
        groups.push(serviceKey)
    }
    return JSON.stringify(groups)
}

onMounted(() => {
    nextTick(() => {
        // Initialize simple count-up animation for latest-counter__content numbers
        try {
            if (typeof window !== 'undefined') {
                const counters = document.querySelectorAll('.latest-counter__content .count');

                const animateCount = (el) => {
                    if (!el || el.dataset.countInitialized === '1') return;

                    const rawText = el.textContent || '';
                    const target = parseInt(rawText.replace(/[^\d]/g, ''), 10);
                    if (!target || isNaN(target)) return;

                    el.dataset.countInitialized = '1';

                    // Increase duration for a slower, smoother count-up
                    const duration = 8000; // ms
                    const start = 0;
                    const startTime = performance.now();

                    const step = (now) => {
                        const progress = Math.min((now - startTime) / duration, 1);
                        const value = Math.floor(start + (target - start) * progress);
                        el.textContent = value.toString();

                        if (progress < 1) {
                            requestAnimationFrame(step);
                        } else {
                            el.textContent = target.toString();
                        }
                    };

                    requestAnimationFrame(step);
                };

                if (counters.length) {
                    if ('IntersectionObserver' in window) {
                        const observer = new IntersectionObserver((entries, obs) => {
                            entries.forEach((entry) => {
                                if (entry.isIntersecting) {
                                    animateCount(entry.target);
                                    obs.unobserve(entry.target);
                                }
                            });
                        }, {threshold: 0.3});

                        counters.forEach((el) => observer.observe(el));
                    } else {
                        counters.forEach((el) => animateCount(el));
                    }
                }
            }
        } catch (e) {
            // Fail silently if the browser doesn't support required APIs
        }

        // Ensure profile icons are visible even when jQuery load hooks don't fire
        try {
            const profileWrapper = document.querySelector('.profile-circle-wrapper')
            if (profileWrapper) {
                profileWrapper.classList.add('circle-animation')
                document.querySelectorAll('.profile-circle-wrapper .profile-icon').forEach((el) => {
                    el.style.display = 'block'
                })
            }
        } catch (e) {
            // Fail silently if DOM isn't ready or browser doesn't support required APIs
        }

        // Initialize Brand Swiper (Partners) - Show 3 slides
        if (window.Swiper) {
            const brandEl = document.querySelector('.brand__active');
            if (brandEl && !brandEl.swiper) {
                new window.Swiper('.brand__active', {
                    slidesPerView: 3,
                    spaceBetween: 30,
                    loop: true,
                    autoplay: {
                        delay: 2000,
                        disableOnInteraction: false,
                    },
                    breakpoints: {
                        1200: {
                            slidesPerView: 3,
                        },
                        992: {
                            slidesPerView: 3,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        576: {
                            slidesPerView: 2,
                        },
                        0: {
                            slidesPerView: 1,
                        },
                    },
                });
            }

            // Initialize Services Swiper
            const servicesEl = document.querySelector('.services-5__active');
            if (servicesEl && !servicesEl.swiper && services.value.length) {
                const servicesCount = services.value.length;
                new window.Swiper('.services-5__active', {
                    slidesPerView: 4,
                    spaceBetween: 30,
                    loop: servicesCount > 4,
                    autoplay: servicesCount > 4 ? {
                        delay: 2500,
                        disableOnInteraction: false,
                    } : false,
                    navigation: {
                        prevEl: '.services-5__button-prev',
                        nextEl: '.services-5__button-next',
                    },
                    breakpoints: {
                        1400: {
                            slidesPerView: 4,
                        },
                        1200: {
                            slidesPerView: 3,
                        },
                        992: {
                            slidesPerView: 3,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        0: {
                            slidesPerView: 1,
                        },
                    },
                });
            }

            // Initialize Blog Swiper - Show 3 slides
           const blogEl = document.querySelector('.mySwiper');
            if (blogEl && !blogEl.swiper) {
                const postsCount = posts.value.length;
                new window.Swiper('.mySwiper', {
                    slidesPerView: 3,
                    spaceBetween: 30,
                    loop: postsCount > 3, // Only loop if we have more than 3 posts
                    autoplay: postsCount > 3 ? {
                        delay: 3000,
                        disableOnInteraction: false,
                    } : false,
                    navigation: {
                        prevEl: '.blog__slider-button-prev',
                        nextEl: '.blog__slider-button-next',
                    },
                    breakpoints: {
                        1200: {
                            slidesPerView: 3,
                        },
                        992: {
                            slidesPerView: 3,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        576: {
                            slidesPerView: 2,
                        },
                        0: {
                            slidesPerView: 1,
                        },
                    },
                });
            }

            // Initialize Clients Swiper
            if (window.Swiper) {
                const clientsSwiperEl = document.querySelector('.clients-swiper');
                if (clientsSwiperEl && !clientsSwiperEl.swiper && clientsWithMinLength.value.length) {
                    new window.Swiper('.clients-swiper', {
                        slidesPerView: 5,
                        spaceBetween: 25,
                        loop: clientsWithMinLength.value.length >= 10,
                        autoplay: {
                            delay: 2200,
                            disableOnInteraction: false,
                        },
                        breakpoints: {
                            1400: { slidesPerView: 5 },
                            1200: { slidesPerView: 4 },
                            992: { slidesPerView: 3 },
                            768: { slidesPerView: 3 },
                            576: { slidesPerView: 2 },
                            0: { slidesPerView: 2 },
                        },
                    });
                }
            }

            // Initialize Testimonials carousel (Owl Carousel) if available
            if (testimonialList.value.length && window.jQuery && window.jQuery.fn && window.jQuery.fn.owlCarousel) {
                const $ = window.jQuery;
                const $reviews = $('.client-reviews.owl-carousel');
                if ($reviews.length && !$reviews.hasClass('owl-loaded')) {
                    $reviews.owlCarousel({
                        rtl: locale.value === 'ar',
                        loop: true,
                        center: true,
                        margin: 40,
                        nav: false,
                        dots: false,
                        smartSpeed: 1000,
                        autoplay: true,
                        autoplayTimeout: 4000,
                        animateOut: 'slideOutDown',
                        animateIn: 'flipInX',
                        responsive: {
                            0: { items: 1 },
                            576: { items: 1 },
                            768: { items: 2 },
                            992: { items: 3 },
                        },
                    });
                }
            }
        }
    });
});

</script>

<style scoped>
.nav-pills :deep(.nav-link) {
    border: 1px solid rgba(204, 51, 51, 0.25);
    color: #0f172a;
    background: #fff;
    border-radius: 999px;
    padding: 8px 18px;
    font-weight: 600;
    transition: all 0.25s ease;
}

.nav-pills :deep(.nav-link:hover) {
    border-color: #cc3333;
    color: #cc3333;
    box-shadow: 0 8px 20px rgba(204, 51, 51, 0.15);
}

.nav-pills :deep(.nav-link.active) {
    background: #cc3333;
    border-color: #cc3333;
    color: #fff;
    box-shadow: 0 12px 24px rgba(204, 51, 51, 0.25);
}
</style>




