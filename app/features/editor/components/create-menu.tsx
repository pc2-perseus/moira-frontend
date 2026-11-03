import { Building2, Plus, UsersRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSidebar } from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import useCreateOrganization from '@/features/editor/hooks/organization/useCreateStore'
import useCreateResearch from '@/features/editor/hooks/research/useCreateStore'

export default function CreateMenu({
  name,
  siteId,
  parentId = null,
}: {
  name: string
  siteId: number
  parentId?: number | null
}) {
  const organization = useCreateOrganization((state) => state.setEditor)
  const research = useCreateResearch((state) => state.setEditor)
  const { setOpenMobile } = useSidebar()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-xs" className="mr-1 shrink-0" />
        }
      >
        <Plus />
        <span className="sr-only">Add unit to {name}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => {
              organization({ siteId, parentId })
              setOpenMobile(false)
            }}
          >
            <Building2 /> Org unit
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              research({ siteId, parentId })
              setOpenMobile(false)
            }}
          >
            <UsersRound /> Research unit
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
