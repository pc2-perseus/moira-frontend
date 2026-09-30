import { apiAxios } from '@/lib/api/axios'
import { apiConfig } from '@/lib/api/config'
import { malformedResponse, normalizeApiError } from '@/lib/api/errors'
import { getHealth } from '@/lib/api/generated/sdk.gen'
import type { HealthResponse } from '@/lib/api/generated/types.gen'

// Keep the mock behind the same public function used by real HTTP calls.
export async function getSystemStatus(): Promise<HealthResponse> {
  if (apiConfig.useMock) {
    await new Promise((resolve) => setTimeout(resolve, 150))
    return { status: 'ok', service: 'frontend-development-mock' }
  }

  let data: unknown
  try {
    const response = await getHealth({
      baseURL: apiConfig.baseURL,
      axios: apiAxios,
      throwOnError: true,
    })
    data = response.data
  } catch (error) {
    throw normalizeApiError(error)
  }
  if (
    !data ||
    typeof data !== 'object' ||
    !('status' in data) ||
    typeof data.status !== 'string' ||
    !('service' in data) ||
    typeof data.service !== 'string'
  ) {
    throw malformedResponse()
  }
  return data as HealthResponse
}
