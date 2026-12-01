export default function Loading() {
  return (
    <main
      role="status"
      aria-label="Loading"
      className="grid min-h-screen place-items-center"
    >
      <span className="size-8 animate-spin rounded-full border-2 border-current border-r-transparent" />
    </main>
  )
}
