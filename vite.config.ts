import { existsSync } from 'fs';
import { mkdir, writeFile } from 'fs/promises';
import { extractCss } from 'goober';
import { resolve } from 'path';
import { defineConfig, type ConfigEnv, type PluginOption } from 'vite';
import solid from 'vite-plugin-solid';
import { css, type UseCss } from './src';

export default ({ command, mode }: ConfigEnv) => defineConfig({
    plugins: [
        solid(),
        writeCss({
            'flipclock.css': [css, 'flip-clock'] 
        })
    ],
    build: {
        target: 'esnext',
        sourcemap: command === 'build',
        minify: true,
        // The ES build leaves its dependencies external, so installers get the
        // versions in `dependencies` and audit tools can see them. The UMD build
        // (`--mode umd`) stays self-contained for use from a <script> tag.
        emptyOutDir: mode !== 'umd',
        rollupOptions: {
            external: mode === 'umd' ? [] : [/^solid-js(\/.*)?$/, /^goober$/, /^date-fns(\/.*)?$/],
        },
        lib: {
            entry: resolve(__dirname, 'src/index.ts'),
            name: 'FlipClock',
            formats: [mode === 'umd' ? 'umd' : 'es'],
            fileName: (format) => `FlipClock.${format}.js`,
        }
    }
});

type WriteCssFiles = Record<string, [UseCss<any>, string]>;

function writeCss(files: WriteCssFiles): PluginOption {
    let hasExtracted = false;
    let lastExtractedLength = 0;
  
    return {
        name: 'extract-css',
        writeBundle(options) {
            if (hasExtracted || !options.dir) {
                return Promise.resolve();
            }

            const promises: Promise<void>[] = [];
            
            for (const [filename, [css, selector]] of Object.entries(files)) {
                const hash = String(css());
                const extractedCss = extractCss();
                const contents = extractedCss
                    .slice(lastExtractedLength)
                    .replaceAll(hash, selector);

                const path = resolve(options.dir, 'themes');

                promises.push(new Promise(async (res) => {
                    if (!await existsSync(path)) {
                        await mkdir(path);
                    }

                    res(writeFile(resolve(path, filename), contents));
                }));

                lastExtractedLength = extractedCss.length;
            }

            hasExtracted = true;

            return Promise.all(promises).then();
        }
    };
}