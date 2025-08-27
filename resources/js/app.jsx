import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

// Add BackButton component
const BackButton = () => {
    const goBack = () => window.history.back();
    return (
        <button
            onClick={goBack}
            className="fixed top-4 left-4 z-50 bg-earth-400 text-earth-50 p-2 rounded-full shadow-lg hover:bg-earth-500 transition-colors"
            aria-label="Go back"
        >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
    );
};

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(
        `./Pages/${name}.jsx`,
        import.meta.glob('./Pages/**/*.jsx')
    ),
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(
            <>
                <BackButton />
                <App {...props} />
            </>
        );
    },
    progress: {
        color: '#7f5539', // earth-400
        showSpinner: true,
    },
}).catch(error => {
    console.error('Failed to initialize Inertia app:', error);
});

