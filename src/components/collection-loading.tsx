import { CollectionLayout } from "./collection-layout";

export function CollectionLoading() {
  return (
    <CollectionLayout>
      <div role="status" aria-label="Loading books" className="mt-10 border-t">
        <span className="sr-only">Loading books…</span>
        <div aria-hidden="true" className="divide-y">
          {[0, 1, 2].map((item) => (
            <div key={item} className="grid gap-4 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <div className="h-4 w-24 rounded bg-muted" />
              <div className="space-y-4">
                <div className="h-6 w-3/4 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
                <div className="h-4 w-2/3 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </CollectionLayout>
  );
}
