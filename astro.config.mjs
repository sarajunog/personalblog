// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

import vue from '@astrojs/vue';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';


// https://astro.build/config
export default defineConfig({
    site: 'https://blog.sarajuno.xyz',
    integrations: [mdx(), sitemap(), vue()],
    fonts: [
        {
            provider: fontProviders.local(),
            name: 'Atkinson',
            cssVariable: '--font-atkinson',
            fallbacks: ['sans-serif'],
            options: {
                variants: [
                    {
                        src: ['./src/assets/fonts/atkinson-regular.woff'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    },
                    {
                        src: ['./src/assets/fonts/atkinson-bold.woff'],
                        weight: 700,
                        style: 'normal',
                        display: 'swap',
                    },
                ],
            },
        },
        {
            provider: fontProviders.local(),
            name: 'Playfair Display',
            cssVariable: '--font-playfair',
            fallbacks: ['serif'],
            options: {
                variants: [
                    {
                        src: ['./src/assets/fonts/Playfair Display/PlayfairDisplay-Regular.ttf'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    },
                   {
                        src: ['./src/assets/fonts/Playfair Display/PlayfairDisplay-Bold.ttf'],
                        weight: 700,
                        style: 'normal',
                        display: 'swap',
                   },
                ],
            },
        },
    ],
    markdown: {
      processor: unified({
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
     }),
    },
});
