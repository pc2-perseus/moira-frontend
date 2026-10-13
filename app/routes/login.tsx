import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function meta() {
  return [{ title: 'Moira | Login' }]
}

export default function Login() {
  const navigate = useNavigate()
  return (
    <div className="flex w-full flex-col items-center justify-center px-5 py-16 sm:px-8">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-lg">Login</CardTitle>
          <CardDescription>
            Mock login – no credentials required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={() => navigate('/')}>
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
