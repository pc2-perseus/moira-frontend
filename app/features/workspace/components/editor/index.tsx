import Create from '@/features/workspace/components/editor/create'
import Edit from '@/features/workspace/components/editor/edit'
import Authorisation from '@/features/workspace/components/editor/authorisation'
import Delete from '@/features/workspace/components/editor/delete'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import { key } from '@/features/workspace/lib/units'

export default function Editor() {
  const editor = useEditorStore((state) => state.editor)
  if (!editor) {
    return null
  }
  if (editor.mode === 'create') {
    return <Create key={`create:${key(editor.parent)}`} action={editor} />
  }
  if (editor.mode === 'authorisation') {
    return (
      <Authorisation
        key={`authorisation:${key(editor.site)}`}
        action={editor}
      />
    )
  }
  if (editor.mode === 'edit') {
    return <Edit key={`edit:${key(editor.unit)}`} action={editor} />
  }

  return <Delete key={`delete:${key(editor.unit)}`} action={editor} />
}
