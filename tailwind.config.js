import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                slideRight: {
                    '0%': { width: '0%' },
                    '100%': { width: '100%' }
                }
            },
            animation: {
                fadeIn: 'fadeIn 0.5s ease-out forwards',
                slideRight: 'slideRight 1s ease-out forwards'
            },
            colors: {
                earth: {
                    50: '#ede0d4',
                    100: '#e6ccb2',
                    200: '#ddb892',
                    300: '#b08968',
                    400: '#7f5539',
                    500: '#9c6644',
                }
            }
        },
    },

    plugins: [forms],
};
