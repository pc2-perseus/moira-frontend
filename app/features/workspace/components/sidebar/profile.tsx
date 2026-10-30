import { Menu } from '@base-ui/react/menu'
import { ChevronsUpDown, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useCurrentUser from '@/hooks/useCurrentUser'
import { getApiBaseUrl } from '@/lib/config'

export default function Profile() {
  const { data: user } = useCurrentUser()
  if (!user) {
    return null
  }

  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <Button
            variant="ghost"
            className="h-auto w-full justify-start gap-3 rounded-xl p-3 text-left"
          />
        }
      >
        <span className="bg-primary text-primary-foreground flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
          {initials || '?'}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">
            {user.name}
          </span>
          <span className="text-muted-foreground block truncate text-xs font-normal">
            {user.email}
          </span>
        </span>
        <ChevronsUpDown className="text-muted-foreground size-4 shrink-0" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          side="top"
          align="start"
          sideOffset={8}
          className="z-50"
        >
          <Menu.Popup className="bg-card text-card-foreground min-w-64 rounded-xl border p-1.5 shadow-lg outline-none">
            <div className="px-3 py-2">
              <p className="text-muted-foreground text-xs">Signed in as</p>
              <p className="mt-1 text-sm font-medium">{user.email}</p>
            </div>
            <Menu.Separator className="bg-border mx-1 my-1 h-px" />
            <Menu.Item
              render={<a href={`${getApiBaseUrl()}/security/logout`} />}
              className="data-highlighted:bg-accent flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none"
            >
              <LogOut className="size-4" />
              Log out
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
