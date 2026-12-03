import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['"Hanken Grotesk"', ...defaultTheme.fontFamily.sans],
                serif: ['"Newsreader"', 'Georgia', ...defaultTheme.fontFamily.serif],
                arabic: ['"Amiri"', 'serif'],
            },
            colors: {
                paper: '#F3F5EC',
                surface: '#E6EBDF',
                ink: '#13211B',
                muted: '#4B5A52',
                emerald: {
                    DEFAULT: '#0E4A3C',
                    deep: '#082F26',
                },
                brass: {
                    DEFAULT: '#B07D1F',
                    text: '#8A5F10',
                },
                line: '#C9D1C2',
            },
            maxWidth: {
                container: '1200px',
            },
            borderRadius: {
                DEFAULT: '2px',
                sm: '2px',
                none: '0px',
            },
        },
    },

    plugins: [forms],
};
