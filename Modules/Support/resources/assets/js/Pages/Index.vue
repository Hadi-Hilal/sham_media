<template>
    <Head>
        <title>{{trans("Contact Us") }} | {{seo.website_name}}</title>
    </Head>
    <app-layout>
        <section class="section breadcrumb-area overlay-dark d-flex align-items-center" :style="breadcrumbStyle">
            <div class="container">
                <div class="row align-items-center justify-content-between">
                    <div class="col-12">
                        <div class="breadcrumb-content text-center">
                            <h2 class="text-white text-uppercase mb-3 ui-breadcrumb-title">{{ trans("Contact Us") }}</h2>
                            <ol class="breadcrumb d-flex justify-content-center">
                                <li class="breadcrumb-item">
                                    <Link class="text-uppercase text-white" :href="route('home')">{{ trans("Home") }}</Link>
                                </li>
                                <li class="breadcrumb-item text-white active">{{ trans("Contact Us") }}</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="section blog-area ptb_100">
            <div class="container">
                <div class="row">
                    <div class="col-12 col-lg-7">
                        <div class="contact-box">
                            <div class="section-heading mb-4">
                                <h2 class="mb-3">{{ trans("Send a message") }}</h2>
                                <p class="text-muted">
                                    {{ trans("Fill out the form below and we'll get back to you as soon as possible") }}
                                </p>
                            </div>
                            <form @submit.prevent="handleSubmit" class="contact-form">
                                <div class="row">
                                    <div class="col-sm-6">
                                        <div class="form-group">
                                            <label for="name" class="form-label">{{ trans('Name') }} <span class="text-danger">*</span></label>
                                            <input
                                                v-model="contactForm.name"
                                                id="name"
                                                name="name"
                                                type="text"
                                                class="form-control"
                                                :placeholder="trans('Name')"
                                                :class="{ 'is-invalid': contactForm.errors.name }"
                                                :disabled="contactForm.processing"
                                                required
                                            >
                                            <div v-if="contactForm.errors.name" class="invalid-feedback d-block">
                                                {{ contactForm.errors.name }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-sm-6">
                                        <div class="form-group">
                                            <label for="email" class="form-label">{{ trans('Email') }} <span class="text-danger">*</span></label>
                                            <input
                                                v-model="contactForm.email"
                                                id="email"
                                                name="email"
                                                type="email"
                                                class="form-control"
                                                :placeholder="trans('Email')"
                                                :class="{ 'is-invalid': contactForm.errors.email }"
                                                :disabled="contactForm.processing"
                                                required
                                            >
                                            <div v-if="contactForm.errors.email" class="invalid-feedback d-block">
                                                {{ contactForm.errors.email }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-sm-6">
                                        <div class="form-group">
                                            <label for="mobile" class="form-label">{{ trans('Phone') }} <span class="text-danger">*</span></label>
                                            <input
                                                v-model="contactForm.mobile"
                                                id="mobile"
                                                name="mobile"
                                                type="text"
                                                class="form-control"
                                                :placeholder="trans('Phone')"
                                                :class="{ 'is-invalid': contactForm.errors.mobile }"
                                                :disabled="contactForm.processing"
                                                required
                                            >
                                            <div v-if="contactForm.errors.mobile" class="invalid-feedback d-block">
                                                {{ contactForm.errors.mobile }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-sm-6">
                                        <div class="form-group">
                                            <label for="subject" class="form-label">{{ trans('Subject') }} <span class="text-danger">*</span></label>
                                            <input
                                                v-model="contactForm.subject"
                                                id="subject"
                                                name="subject"
                                                type="text"
                                                class="form-control"
                                                :placeholder="trans('Subject')"
                                                :class="{ 'is-invalid': contactForm.errors.subject }"
                                                :disabled="contactForm.processing"
                                                required
                                            >
                                            <div v-if="contactForm.errors.subject" class="invalid-feedback d-block">
                                                {{ contactForm.errors.subject }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <div class="form-group">
                                            <label for="message" class="form-label">{{ trans('Message') }} <span class="text-danger">*</span></label>
                                            <textarea
                                                v-model="contactForm.message"
                                                id="message"
                                                name="message"
                                                rows="6"
                                                class="form-control"
                                                :placeholder="trans('Message')"
                                                :class="{ 'is-invalid': contactForm.errors.message }"
                                                :disabled="contactForm.processing"
                                                required
                                            ></textarea>
                                            <div v-if="contactForm.errors.message" class="invalid-feedback d-block">
                                                {{ contactForm.errors.message }}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <button
                                            type="submit"
                                            class="btn btn-primary mt-3"
                                            :disabled="contactForm.processing"
                                            :class="{ 'opacity-50': contactForm.processing }"
                                        >
                                            <span v-if="contactForm.processing">
                                                <i class="fas fa-spinner fa-spin mr-2"></i>{{ trans("Sending...") }}
                                            </span>
                                            <span v-else>
                                                <i class="fas fa-paper-plane mr-2"></i>{{ trans("Send Message") }}
                                            </span>
                                        </button>
                                        <div v-if="submitSuccess" class="alert alert-success mt-3">
                                            {{ trans("Thank you for contacting us! We will get back to you soon.") }}
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div class="col-12 col-lg-5 pt-4 pt-lg-0">
                        <div class="contact-box">
                            <div class="section-heading mb-4">
                                <h2 class="mb-3">{{ trans("Our Branches") }}</h2>
                                <p class="text-muted">
                                    {{ trans("Find our locations and reach the nearest branch.") }}
                                </p>
                            </div>
                            <div class="contact-map-shell">
                                <div v-if="isMapLoading" class="contact-map-loading">
                                    <div class="loading-spinner">
                                        <i class="fas fa-spinner fa-spin fa-2x"></i>
                                        <p class="mt-3">{{ trans("Loading map...") }}</p>
                                    </div>
                                </div>
                                <div v-if="mapError" class="contact-map-error">
                                    <div class="error-message">
                                        <i class="fas fa-exclamation-triangle fa-2x text-warning mb-3"></i>
                                        <p>{{ mapError }}</p>
                                        <button @click="initBranchMap()" class="btn btn-bordered btn-sm mt-2" type="button" :aria-label="trans('Retry loading map')" :title="trans('Retry loading map')">
                                            <i class="fas fa-redo mr-2" aria-hidden="true"></i>{{ trans("Retry") }}
                                        </button>
                                    </div>
                                </div>
                                <div
                                    ref="mapEl"
                                    class="contact-map"
                                    :style="{
                                        display: (isMapLoading || mapError) ? 'none' : 'block',
                                        visibility: (isMapLoading || mapError) ? 'hidden' : 'visible'
                                    }"
                                ></div>
                            </div>
                            <div v-if="!branchesWithCoords || branchesWithCoords.length === 0" class="text-muted mt-3">
                                <p><i class="fas fa-info-circle mr-2"></i>{{ trans("No branches with coordinates available") }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQs on contact page -->
        <FaqSection :faqs="faqs"/>

        <!-- Complaint Modal -->
        <div
            v-if="showComplaintModal"
            class="modal-overlay"
            @click.self="closeComplaintModal"
            @keydown.esc="closeComplaintModal"
        >
            <div class="modal-content" @click.stop>
                <div class="modal-header">
                    <h5 class="modal-title">
                        <i class="fa-solid fa-exclamation-triangle me-2"></i>
                        {{ trans("Submit a complaint on branch") }}
                    </h5>
                    <button type="button" class="btn-close" @click="closeComplaintModal" :aria-label="trans('Close modal')" :title="trans('Close modal')"></button>
                </div>
                <div class="modal-body">
                    <form @submit.prevent="handleComplaintSubmit" class="contact-us__form">
                        <div class="row">
                            <div class="col-12">
                                <div class="contact-us__input">
                                    <label :for="'complaint-branch'" class="form-label">
                                        {{ trans("Branch") }} <span class="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        :value="selectedBranch ? (selectedBranch.name[locale] || selectedBranch.name) : ''"
                                        disabled
                                    >
                                    <input type="hidden" v-model="complaintForm.branch_id">
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="contact-us__input">
                                    <label :for="'complaint-name'" class="form-label">
                                        {{ trans("Name") }} <span class="text-danger">*</span>
                                    </label>
                                    <input
                                        v-model="complaintForm.name"
                                        type="text"
                                        :placeholder="trans('Name')"
                                        :class="{ 'error': complaintForm.errors.name }"
                                        :disabled="complaintForm.processing"
                                        required
                                    >
                                    <div v-if="complaintForm.errors.name" class="text-danger mt-1 small">
                                        {{ complaintForm.errors.name }}
                                    </div>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="contact-us__input">
                                    <label :for="'complaint-mobile'" class="form-label">
                                        {{ trans("Phone") }} <span class="text-danger">*</span>
                                    </label>
                                    <input
                                        v-model="complaintForm.mobile"
                                        type="text"
                                        :placeholder="trans('Phone')"
                                        :class="{ 'error': complaintForm.errors.mobile }"
                                        :disabled="complaintForm.processing"
                                        required
                                    >
                                    <div v-if="complaintForm.errors.mobile" class="text-danger mt-1 small">
                                        {{ complaintForm.errors.mobile }}
                                    </div>
                                </div>
                            </div>

                            <div class="col-12">
                                <div class="contact-us__textarea">
                                    <label :for="'complaint-description'" class="form-label">
                                        {{ trans("Description") }} <span class="text-danger">*</span>
                                    </label>
                                    <textarea
                                        v-model="complaintForm.description"
                                        rows="5"
                                        :placeholder="trans('Please describe your complaint')"
                                        :class="{ 'error': complaintForm.errors.description }"
                                        :disabled="complaintForm.processing"
                                        required
                                    ></textarea>
                                    <div v-if="complaintForm.errors.description" class="text-danger mt-1 small">
                                        {{ complaintForm.errors.description }}
                                    </div>
                                </div>
                            </div>

                            <div class="col-12" v-if="complaintSuccess">
                                <div class="alert alert-success mb-3">
                                    {{
                                        trans("Thank you for submitting your complaint! We will review it and get back to you soon.")
                                    }}
                                </div>
                            </div>
                        </div>

                        <div class="modal-footer">
                            <button
                                type="button"
                                class="rr-btn rr-btn-secondary"
                                @click="closeComplaintModal"
                                :disabled="complaintForm.processing"
                                :aria-label="trans('Cancel')"
                                :title="trans('Cancel')"
                            >
                                {{ trans("Cancel") }}
                            </button>
                            <button
                                type="submit"
                                class="rr-btn"
                                :disabled="complaintForm.processing"
                                :class="{ 'opacity-50': complaintForm.processing }"
                                :aria-label="trans('Submit Complaint')"
                                :title="trans('Submit Complaint')"
                            >
                            <span v-if="complaintForm.processing">
                                <i class="fa-solid fa-spinner fa-spin me-2" aria-hidden="true"></i>{{ trans("Submitting...") }}
                            </span>
                                <span v-else>
                                <i class="fa-solid fa-paper-plane me-2" aria-hidden="true"></i>{{ trans("Submit Complaint") }}
                            </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </app-layout>
</template>

<script setup>
import {computed, onMounted, onBeforeUnmount, ref, nextTick, watch} from 'vue'
import {usePage, useForm, Link, Head} from '@inertiajs/vue3'
import AppLayout from '@/Layouts/App.vue'
import FaqSection from '@/Components/FaqSection.vue'
import 'leaflet/dist/leaflet.css'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const page = usePage()
const trans = (key) => page.props.translations[key] || key;
const seo = computed(() => page.props.seo)
const locale = computed(() => page.props.locale || 'en')
const settings = computed(() => page.props.settings || {})
const asset_path = computed(() => page.props.asset_path || '')
const breadcrumbStyle = computed(() => ({ backgroundImage: `url('${asset_path.value}/images/contact_us.png')` }))
const branches = computed(() => page.props.branches || [])
const faqs = computed(() => page.props.faqs || [])
const submitSuccess = ref(false)

// Branch Locator Map (OpenStreetMap via Leaflet)
const mapEl = ref(null)
const osmMap = ref(null)
const osmMarkers = ref(new Map())
const isMapReady = ref(false)
const isMapLoading = ref(false)
const mapError = ref(null)
const leafletLib = ref(null)

const hasValidCoords = (b) => {
    const lat = Number(b?.lat)
    const lng = Number(b?.lng)
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false
    // Treat (0,0) as invalid: common placeholder/bad data that pulls the map off Syria.
    if (lat === 0 && lng === 0) return false
    return Math.abs(lat) <= 90 && Math.abs(lng) <= 180
}

const branchesWithCoords = computed(() => (branches.value || []).filter((b) => hasValidCoords(b)))

const getBranchTitle = (b) => {
    const name = b?.name ? (b.name[locale.value] || b.name) : ''
    const city = b?.city ? (b.city[locale.value] || b.city) : ''
    return [name, city].map((x) => String(x || '').trim()).filter(Boolean).join(' — ')
}

const getOpenStreetMapLink = (b) => {
    const lat = Number(b?.lat)
    const lng = Number(b?.lng)
    return `https://www.openstreetmap.org/?mlat=${encodeURIComponent(lat)}&mlon=${encodeURIComponent(lng)}#map=18/${encodeURIComponent(lat)}/${encodeURIComponent(lng)}`
}

const getBranchPopupHtml = (b) => {
    const name = b?.name ? (b.name[locale.value] || b.name) : ''
    const city = b?.city ? (b.city[locale.value] || b.city) : ''
    const address = b?.address ? (b.address[locale.value] || b.address) : ''
    const phone = b?.phone ? (b.phone[locale.value] || b.phone) : ''
    const lat = Number(b?.lat)
    const lng = Number(b?.lng)

    const safe = (x) => String(x || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))
    const toWhatsAppNumber = (raw) => {
        // wa.me requires an international number WITHOUT "+" and without spaces/dashes.
        // Keep digits only; if it starts with 00 -> drop it.
        let s = String(raw || '').trim()
        if (!s) return ''
        s = s.replace(/[^\d+]/g, '')
        if (s.startsWith('00')) s = s.slice(2)
        if (s.startsWith('+')) s = s.slice(1)
        s = s.replace(/\D/g, '')
        return s
    }
    const waNumber = toWhatsAppNumber(phone)
    const waUrl = waNumber ? `https://wa.me/${encodeURIComponent(waNumber)}` : ''

    const parts = []
    if (name) parts.push(`<div style="font-weight:700;margin-bottom:6px;">${safe(name)}</div>`)
    if (city) parts.push(`<div style="margin-bottom:4px;"><strong>${safe(trans('City'))}:</strong> ${safe(city)}</div>`)
    if (address) parts.push(`<div style="margin-bottom:4px;"><strong>${safe(trans('Address'))}:</strong> ${safe(address)}</div>`)
    if (phone) {
        if (waUrl) {
            parts.push(
                `<div style="margin-bottom:8px;"><strong>${safe(trans('WhatsApp'))}:</strong> <a target="_blank" rel="noopener" href="${safe(waUrl)}">${safe(phone)}</a></div>`
            )
        } else {
            parts.push(`<div style="margin-bottom:8px;"><strong>${safe(trans('Phone'))}:</strong> ${safe(phone)}</div>`)
        }
    }

    if (Number.isFinite(lat) && Number.isFinite(lng)) {
        const url = getOpenStreetMapLink(b)
        parts.push(`<div><a target="_blank" rel="noopener" href="${safe(url)}">${safe(trans('Open in OpenStreetMap'))}</a></div>`)
    }

    return `<div style="min-width:320px;max-width:520px;">${parts.join('')}</div>`
}

const initBranchMap = async () => {
    if (typeof window === 'undefined') return
    if (!mapEl.value) {
        console.warn('Map element not found')
        mapError.value = trans('Map container not found')
        isMapLoading.value = false
        return
    }
    if (osmMap.value) {
        console.warn('Map already initialized')
        return
    }

    isMapLoading.value = true
    mapError.value = null

    try {
        // Wait a bit to ensure DOM is ready
        await new Promise(resolve => setTimeout(resolve, 100))

        if (!mapEl.value) {
            mapError.value = trans('Map container not found')
            isMapLoading.value = false
            return
        }

        if (!leafletLib.value) {
            const leaflet = await import('leaflet')
            leafletLib.value = leaflet?.default || leaflet
        }
        const L = leafletLib.value

        if (!L) {
            console.error('Failed to load Leaflet library')
            mapError.value = trans('Failed to load map library')
            isMapLoading.value = false
            return
        }

        // Fix Leaflet default marker icons under Vite
        delete L.Icon.Default.prototype._getIconUrl
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: markerIcon2x,
            iconUrl: markerIcon,
            shadowUrl: markerShadow,
        })

        // Temporarily make it visible to get dimensions
        mapEl.value.style.display = 'block'
        mapEl.value.style.visibility = 'visible'

        // Ensure map container has dimensions - check multiple times
        let attempts = 0
        while ((!mapEl.value.offsetHeight || mapEl.value.offsetHeight < 100) && attempts < 10) {
            await new Promise(resolve => setTimeout(resolve, 100))
            attempts++
        }

        if (!mapEl.value.offsetHeight || mapEl.value.offsetHeight < 100) {
            console.warn('Map container still has no dimensions after waiting')
            // Set a minimum height if still no dimensions
            mapEl.value.style.height = '400px'
            mapEl.value.style.minHeight = '400px'
        }

        // Keep it visible for initialization
        mapEl.value.style.display = 'block'
        mapEl.value.style.visibility = 'visible'

        // Focus on Syria by default
        // Approx bounding box for Syria (southWest -> northEast)
        const syriaBounds = L.latLngBounds([32.0, 35.7], [37.35, 42.4])
        const defaultCenter = [34.8021, 38.9968]

        // Create map with proper options
        osmMap.value = L.map(mapEl.value, {
            zoomControl: true,
            attributionControl: true,
            // Keep the map focused around Syria (prevents drifting too far away)
            maxBounds: syriaBounds,
            maxBoundsViscosity: 1.0,
            preferCanvas: false,
        })

        // Add tile layer
        const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
            minZoom: 6,
        })
        tileLayer.addTo(osmMap.value)

        // Set initial view
        osmMap.value.setView(defaultCenter, 7)

        osmMarkers.value = new Map()
        const bounds = []

        for (const b of branchesWithCoords.value || []) {
            if (!hasValidCoords(b)) continue
            const lat = Number(b.lat)
            const lng = Number(b.lng)
            const marker = L.marker([lat, lng], { title: getBranchTitle(b) }).addTo(osmMap.value)
            marker.bindPopup(getBranchPopupHtml(b), { maxWidth: 520, minWidth: 320 })
            osmMarkers.value.set(b.id, marker)
            bounds.push([lat, lng])
        }

        if (bounds.length) {
            // Only zoom to markers if they're in Syria; otherwise keep Syria focus.
            const allInSyria = bounds.every(([lat, lng]) => syriaBounds.contains([lat, lng]))
            if (allInSyria) {
                osmMap.value.fitBounds(bounds, { padding: [40, 40] })
            } else {
                osmMap.value.fitBounds(syriaBounds, { padding: [20, 20] })
            }
        } else {
            // If no branch coords are provided yet, zoom to Syria.
            osmMap.value.fitBounds(syriaBounds, { padding: [20, 20] })
        }

        isMapReady.value = true
        isMapLoading.value = false

        // Ensure map container stays visible now that map is initialized
        mapEl.value.style.display = 'block'
        mapEl.value.style.visibility = 'visible'

        // Invalidate size multiple times to ensure proper rendering
        // This is important for maps that are initially hidden
        const invalidateSize = () => {
            if (osmMap.value) {
                try {
                    osmMap.value.invalidateSize()
                } catch (e) {
                    console.warn('Error invalidating map size:', e)
                }
            }
        }

        // Call invalidateSize at multiple intervals
        setTimeout(invalidateSize, 100)
        setTimeout(invalidateSize, 300)
        setTimeout(invalidateSize, 500)
        setTimeout(invalidateSize, 1000)

        // Also invalidate when window is resized
        const resizeHandler = () => {
            if (osmMap.value) {
                invalidateSize()
            }
        }
        window.addEventListener('resize', resizeHandler)

        // Store handler for cleanup
        if (!window._leafletResizeHandlers) {
            window._leafletResizeHandlers = new Map()
        }
        window._leafletResizeHandlers.set(mapEl.value, resizeHandler)

    } catch (error) {
        console.error('Error initializing OpenStreetMap:', error)
        isMapLoading.value = false
        mapError.value = error.message || trans('Failed to load map')
    }
}

const contactForm = useForm({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
})

const handleSubmit = () => {
    if (contactForm.processing) {
        return false;
    }

    // Validate required fields
    if (!contactForm.name || !contactForm.name.trim()) {
        return false;
    }

    if (!contactForm.email || !contactForm.email.trim()) {
        return false;
    }

    if (!contactForm.mobile || !contactForm.mobile.trim()) {
        return false;
    }

    if (!contactForm.subject || !contactForm.subject.trim()) {
        return false;
    }

    if (!contactForm.message || !contactForm.message.trim()) {
        return false;
    }

    let contactUrl = '/contact-us';
    try {
        if (typeof route !== 'undefined' && route) {
            contactUrl = route('contact-us.store');
        } else {
            const currentLocale = page.props.locale || '';
            contactUrl = currentLocale ? `/${currentLocale}/contact-us` : '/contact-us';
        }
    } catch (e) {
        const currentLocale = page.props.locale || '';
        contactUrl = currentLocale ? `/${currentLocale}/contact-us` : '/contact-us';
    }

    contactForm.post(contactUrl, {
        preserveScroll: true,
        preserveState: true,
        onBefore: () => {
            submitSuccess.value = false;
        },
        onSuccess: () => {
            submitSuccess.value = true;
            contactForm.reset();
            contactForm.clearErrors();
            setTimeout(() => {
                submitSuccess.value = false;
            }, 5000);
        },
        onError: () => {
            submitSuccess.value = false;
        },
    });

    return false;
}

// Complaint Modal Logic
const showComplaintModal = ref(false)
const selectedBranch = ref(null)
const complaintSuccess = ref(false)

const complaintForm = useForm({
    name: '',
    mobile: '',
    branch_id: null,
    description: '',
})

const openComplaintModal = (branch) => {
    selectedBranch.value = branch
    complaintForm.reset()
    complaintForm.clearErrors()
    complaintForm.branch_id = branch.id
    complaintSuccess.value = false
    showComplaintModal.value = true
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
}

const closeComplaintModal = () => {
    if (!complaintForm.processing) {
        showComplaintModal.value = false
        selectedBranch.value = null
        complaintForm.reset()
        complaintForm.clearErrors()
        complaintSuccess.value = false
        // Restore body scroll
        document.body.style.overflow = ''
    }
}

const handleComplaintSubmit = (e) => {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    if (complaintForm.processing) {
        return false;
    }

    // Validate required fields
    if (!complaintForm.branch_id) {
        alert(trans('Please select a branch'));
        return false;
    }

    if (!complaintForm.name || !complaintForm.name.trim()) {
        return false;
    }

    if (!complaintForm.description || !complaintForm.description.trim()) {
        return false;
    }

    if (!complaintForm.mobile || !complaintForm.mobile.trim()) {
        return false;
    }

    let complaintUrl = '/complaint';
    try {
        if (typeof route !== 'undefined' && route) {
            complaintUrl = route('complaint.store');
        } else {
            const currentLocale = page.props.locale || '';
            complaintUrl = currentLocale ? `/${currentLocale}/complaint` : '/complaint';
        }
    } catch (e) {
        const currentLocale = page.props.locale || '';
        complaintUrl = currentLocale ? `/${currentLocale}/complaint` : '/complaint';
    }

    complaintForm.post(complaintUrl, {
        preserveScroll: true,
        preserveState: true,
        onBefore: () => {
            complaintSuccess.value = false;
        },
        onSuccess: () => {
            complaintSuccess.value = true;
            // Don't reset form on success, let user see the success message
            setTimeout(() => {
                complaintSuccess.value = false;
                closeComplaintModal();
            }, 3000);
        },
        onError: (errors) => {
            complaintSuccess.value = false;
            console.error('Complaint submission error:', errors);
        },
        onFinish: () => {
            // Form processing finished
        }
    });

    return false;
}

// Watch for branches changes and update markers
watch(branchesWithCoords, (newBranches) => {
    if (!isMapReady.value || !osmMap.value || !leafletLib.value) return

    const L = leafletLib.value

    // Remove existing markers
    osmMarkers.value.forEach((marker) => {
        marker.remove()
    })
    osmMarkers.value.clear()

    // Add new markers
    const bounds = []
    newBranches.forEach((b) => {
        if (!hasValidCoords(b)) return
        const lat = Number(b.lat)
        const lng = Number(b.lng)
        const marker = L.marker([lat, lng], { title: getBranchTitle(b) }).addTo(osmMap.value)
        marker.bindPopup(getBranchPopupHtml(b), { maxWidth: 520, minWidth: 320 })
        osmMarkers.value.set(b.id, marker)
        bounds.push([lat, lng])
    })

    // Update map view if there are bounds
    if (bounds.length > 0) {
        const syriaBounds = L.latLngBounds([32.0, 35.7], [37.35, 42.4])
        const allInSyria = bounds.every(([lat, lng]) => syriaBounds.contains([lat, lng]))
        if (allInSyria) {
            osmMap.value.fitBounds(bounds, { padding: [40, 40] })
        }
    }

    // Invalidate size after updating markers
    setTimeout(() => {
        if (osmMap.value) {
            osmMap.value.invalidateSize()
        }
    }, 100)
}, { deep: true })

onMounted(() => {
    // Wait for DOM to be fully ready
    nextTick(() => {
        // Use IntersectionObserver to detect when map container is visible
        if (typeof IntersectionObserver !== 'undefined' && mapEl.value) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !osmMap.value && !isMapLoading.value) {
                        observer.disconnect()
                        // Small delay to ensure container is fully rendered
                        setTimeout(() => {
                            initBranchMap().catch((e) => {
                                console.error('OpenStreetMap init failed:', e)
                                // Retry after a delay if initial attempt fails
                                setTimeout(() => {
                                    initBranchMap().catch((err) => console.error('OpenStreetMap retry failed:', err))
                                }, 1000)
                            })
                        }, 300)
                    }
                })
            }, {
                threshold: 0.1
            })

            observer.observe(mapEl.value)

            // Fallback: if not visible after 2 seconds, try anyway
            setTimeout(() => {
                if (!osmMap.value && !isMapLoading.value) {
                    observer.disconnect()
                    initBranchMap().catch((e) => {
                        console.error('OpenStreetMap init failed:', e)
                        setTimeout(() => {
                            initBranchMap().catch((err) => console.error('OpenStreetMap retry failed:', err))
                        }, 1000)
                    })
                }
            }, 2000)
        } else {
            // Fallback for browsers without IntersectionObserver
            setTimeout(() => {
                initBranchMap().catch((e) => {
                    console.error('OpenStreetMap init failed:', e)
                    setTimeout(() => {
                        initBranchMap().catch((err) => console.error('OpenStreetMap retry failed:', err))
                    }, 1000)
                })
            }, 500)
        }
    })
})

onBeforeUnmount(() => {
    // Remove resize handler if exists
    if (window._leafletResizeHandlers && mapEl.value) {
        const handler = window._leafletResizeHandlers.get(mapEl.value)
        if (handler) {
            window.removeEventListener('resize', handler)
            window._leafletResizeHandlers.delete(mapEl.value)
        }
    }

    try {
        if (osmMap.value) {
            osmMap.value.remove()
        }
    } catch (e) {
        console.warn('Error removing map:', e)
    }
    osmMap.value = null
    osmMarkers.value = new Map()
    isMapReady.value = false
    isMapLoading.value = false
})

</script>

<style scoped>
.contact-box {
    background: var(--theme-color-surface, #ffffff);
    padding: 40px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    height: 100%;
}

.section-heading h2 {
    font-size: clamp(1.45rem, 1.24rem + 0.9vw, 2.05rem);
    line-height: 1.25;
}

.section-heading p {
    font-size: 0.98rem;
    line-height: 1.85;
}

.contact-form .form-group {
    margin-bottom: 20px;
}

.contact-form .form-label {
    font-weight: 600;
    color: var(--theme-color-text-strong, #2b2b2b);
    margin-bottom: 8px;
    display: block;
    font-size: 0.9rem;
}

.contact-form .form-control {
    width: 100%;
    padding: 12px 18px;
    border: 1px solid var(--theme-color-border, #e5e7eb);
    border-radius: 8px;
    font-size: 0.97rem;
    transition: all 0.3s ease;
    background-color: var(--theme-color-surface, #ffffff);
    color: var(--theme-color-text, #111111);
}

.contact-form .form-control:focus {
    border-color: var(--theme-color-primary, #cc3333);
    outline: none;
    box-shadow: 0 0 0 0.25rem rgba(204, 51, 51, 0.25);
}

.contact-form .form-control.is-invalid {
    border-color: #dc3545;
}

.contact-form .form-control:disabled {
    background-color: var(--theme-color-surface-muted, #f5f5f5);
    opacity: 0.7;
    cursor: not-allowed;
}

.contact-form textarea.form-control {
    resize: vertical;
    min-height: 120px;
}

.btn.btn-bordered {
    background-color: var(--theme-color-primary, #cc3333);
    color: var(--theme-color-inverse, #ffffff);
    border: 1px solid var(--theme-color-primary, #cc3333);
    padding: 12px 30px;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.btn.btn-bordered:hover:not(:disabled) {
    background-color: var(--theme-color-primary-hover, #e04444);
    border-color: var(--theme-color-primary-hover, #e04444);
    color: var(--theme-color-inverse, #ffffff);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(204, 51, 51, 0.3);
}

.btn.btn-bordered:disabled,
.btn.btn-bordered.opacity-50 {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
}

.contact-map-shell {
    width: 100%;
    margin-bottom: 20px;
    position: relative;
}

.contact-map-loading,
.contact-map-error {
    width: 100%;
    height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--theme-color-surface-muted, #f5f5f5);
    border-radius: 8px;
    border: 1px solid var(--theme-color-border, #e5e7eb);
}

.loading-spinner,
.error-message {
    text-align: center;
    color: var(--theme-color-text-muted, #646464);
}

.error-message {
    padding: 20px;
}

.contact-map {
    width: 100%;
    height: 400px;
    min-height: 400px;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid var(--theme-color-border, #e5e7eb);
    background: var(--theme-color-surface-muted, #f5f5f5);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    position: relative;
    z-index: 1;
}

.contact-map :deep(.leaflet-container) {
    height: 100%;
    width: 100%;
    border-radius: 8px;
    font-family: inherit;
}

.contact-map :deep(.leaflet-control-zoom) {
    border: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    border-radius: 4px;
    overflow: hidden;
}

.contact-map :deep(.leaflet-control-zoom a) {
    background-color: var(--theme-color-surface, #ffffff);
    color: var(--theme-color-text-strong, #2b2b2b);
    border: 1px solid var(--theme-color-border, #e5e7eb);
    width: 34px;
    height: 34px;
    line-height: 34px;
    text-align: center;
    text-decoration: none;
    font-size: 18px;
    font-weight: bold;
    transition: all 0.3s ease;
}

.contact-map :deep(.leaflet-control-zoom a:hover) {
    background-color: var(--theme-color-primary, #cc3333);
    color: var(--theme-color-inverse, #ffffff);
    border-color: var(--theme-color-primary, #cc3333);
}

.contact-map :deep(.leaflet-control-attribution) {
    background-color: rgba(255, 255, 255, 0.9);
    padding: 4px 8px;
    font-size: 11px;
    border-radius: 4px;
}

.contact-map :deep(.leaflet-control-attribution a) {
    color: var(--theme-color-primary, #cc3333);
    text-decoration: none;
}

.contact-map :deep(.leaflet-control-attribution a:hover) {
    text-decoration: underline;
}

.contact-map :deep(.leaflet-popup-content) {
    margin: 14px 18px;
    font-size: 15px;
    line-height: 1.5;
    min-width: 320px;
}

.contact-map :deep(.leaflet-popup-content-wrapper) {
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.contact-map :deep(.leaflet-popup-content a) {
    color: var(--theme-color-primary, #cc3333);
    font-weight: 600;
    text-decoration: none;
}

.contact-map :deep(.leaflet-popup-content a:hover) {
    color: var(--theme-color-primary-hover, #e04444);
    text-decoration: underline;
}

.alert {
    padding: 14px 20px;
    border-radius: 8px;
    border: 1px solid transparent;
}

.alert-success {
    background-color: #d4edda;
    border-color: #c3e6cb;
    color: #155724;
}

.invalid-feedback {
    display: block;
    width: 100%;
    margin-top: 5px;
    font-size: 14px;
    color: #dc3545;
}

@media (max-width: 991px) {
    .contact-box {
        padding: 30px;
        margin-bottom: 30px;
    }
}

@media (max-width: 767px) {
    .contact-box {
        padding: 20px;
    }

    .contact-map {
        height: 300px;
    }
}

/* Complaint Modal Styles */
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    padding: 20px;
    animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

.modal-content {
    background: white;
    border-radius: 8px;
    max-width: 720px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
    from {
        transform: translateY(50px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    border-bottom: 1px solid #dee2e6;
}

.modal-title {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
    color: #333;
}

.btn-close {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #666;
    padding: 0;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-close:hover {
    color: #000;
}

.modal-body {
    padding: 20px;
}

.modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 20px;
    border-top: 1px solid #dee2e6;
}

/* Secondary button style to match theme */
.rr-btn.rr-btn-secondary {
    background-color: var(--theme-color-surface, #ffffff);
    color: var(--theme-color-primary, #cc3333);
    border: 1px solid var(--theme-color-primary, #cc3333);
    padding: 12px 30px;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.3s ease;
}

.rr-btn.rr-btn-secondary:hover:not(:disabled) {
    background-color: var(--theme-color-accent, #ffe5d9);
    color: var(--theme-color-primary, #cc3333);
    border-color: var(--theme-color-primary, #cc3333);
}

.rr-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
}

.rr-btn.opacity-50 {
    opacity: 0.5;
}

/* Complaint modal form inputs - match contact form styling */
.modal-content .contact-us__form .contact-us__input input,
.modal-content .contact-us__form .contact-us__textarea textarea {
    width: 100%;
    margin-left: 0;
    margin-bottom: 30px;
    background: var(--rr-common-white, #ffffff);
    padding: 13px 20px;
    border-radius: 12px;
    border: 1px solid #333333;
}

.modal-content .contact-us__form .contact-us__input input:disabled {
    background-color: #f5f5f5;
    opacity: 1;
}

@media (max-width: 767.98px) {
    .modal-content .contact-us__form .row > [class*="col-"] {
        margin-bottom: 15px;
    }
}

@media (max-width: 575.98px) {
    .modal-content {
        max-width: 100%;
        margin: 0;
    }
}

</style>
