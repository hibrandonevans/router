import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/data-only-pending-component')({
  ssr: 'data-only',
  loader: async () => {
    return { message: 'loaded' }
  },
  pendingComponent: () => (
    <div data-testid="pending-component">Loading...</div>
  ),
  component: () => {
    const data = Route.useLoaderData()
    return (
      <div data-testid="data-only-pending-content">
        <p data-testid="data-only-pending-message">{data().message}</p>
      </div>
    )
  },
})
