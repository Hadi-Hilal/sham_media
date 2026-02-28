import 'bootstrap';
import 'toastr';

import {createApp, h, nextTick} from 'vue';
import {createInertiaApp, router} from '@inertiajs/vue3';
// Bridge utilities to (re)initialize legacy theme JS after Inertia navigations
import './theme-bridge';
import {resolvePageComponent} from 'laravel-vite-plugin/inertia-helpers';


createInertiaApp({
    resolve: (name) => {
        const modules = name.split("::");
        if (modules.length > 1) {
            return resolvePageComponent(
                `../../Modules/${modules[0]}/resources/assets/js/Pages/${modules[1]}.vue`,
                import.meta.glob('../../Modules/**/resources/assets/js/Pages/**/*.vue')
            );
        } else {
            return resolvePageComponent(
                `./Pages/${name}.vue`,
                import.meta.glob('./Pages/**/*.vue')
            );
        }
    },
    setup({el, App, props, plugin}) {
        const vue = createApp({render: () => h(App, props)})
            .use(plugin).mixin({methods: {route}})
            .mount(el);

        const runThemeInit = (attempt = 0) => {
            if (typeof window === 'undefined' || typeof window.siteThemeInit !== 'function') return;
            const hasJquery = window.jQuery || window.$;
            if (!hasJquery) {
                if (attempt < 20) {
                    setTimeout(() => runThemeInit(attempt + 1), 100);
                }
                return;
            }
            try {
                window.siteThemeInit();
            } catch (e) {
                if (console && console.warn) {
                    console.warn('siteThemeInit error:', e);
                }
            }
        };

        // Run legacy theme initializers after first mount
        runThemeInit();

        // Re-run initializers after every successful Inertia navigation
        router.on('success', async () => {
            await nextTick();
            runThemeInit();
        });
    },
});
