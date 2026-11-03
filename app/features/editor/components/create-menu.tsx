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
import useCreateOrganizationUnit from '@/features/editor/hooks/organization-unit/useCreateStore'
import useCreateResearchUnit from '@/features/editor/hooks/research-unit/useCreateStore'

export default function CreateMenu({
  name,
  siteId,
  parentId = null,
}: {
  name: string
  siteId: number
  parentId?: number | null
}) {
  const organizationUnit = useCreateOrganizationUnit((state) => state.setEditor)
  const researchUnit = useCreateResearchUnit((state) => state.setEditor)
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
              organizationUnit({ siteId, parentId })
              setOpenMobile(false)
            }}
          >
            <Building2 /> Organization unit
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              researchUnit({ siteId, parentId })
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
