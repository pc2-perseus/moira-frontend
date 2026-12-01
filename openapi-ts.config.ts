import { defineConfig } from '@hey-api/openapi-ts'
import { loadEnv } from 'vite'

const env = loadEnv('development', process.cwd(), '')

if (!env.VITE_API_URL) {
  throw new Error('Set VITE_API_URL in .env to generate the API client')
}

export default defineConfig({
  input: `${env.VITE_API_URL}/openapi.json`,
  output: 'app/lib/api',
  plugins: [
    {
      name: '@hey-api/client-axios',
      baseUrl: false,
      runtimeConfigPath: '@/lib/config',
    },
    '@hey-api/typescript',
    '@hey-api/sdk',
  ],
})
