import { useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { RETURN_PATH_KEY, safeReturnPath } from '@/features/login/lib/redirect'
import { getApiBaseUrl } from '@/lib/config'

export default function Login() {
  const location = useLocation()
  const from = (location.state as { from?: unknown } | null)?.from

  function saveReturnPath() {
    try {
      sessionStorage.setItem(RETURN_PATH_KEY, safeReturnPath(from) ?? '/')
    } catch {
      // Login still works when session storage is unavailable.
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>
            Sign in to your account to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            className="w-full"
            render={
              <a
                href={`${getApiBaseUrl()}/security/login`}
                onClick={saveReturnPath}
              />
            }
          >
            Login using CAAI
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
