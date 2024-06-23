import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import dotenvEx from 'dotenv-expand';
import dotenv from 'dotenv';

dotenv.config();
dotenvEx.expand(dotenv.config());

export default defineConfig({
    plugins:[react()],
    test:{
        environment: 'jsdom',
        setupFiles: './tests/setup.ts',
        globals: true,
        coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html'], 
        },
    }
})
