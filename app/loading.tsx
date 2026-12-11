export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-label="Loading">
      <div className="relative h-12 w-12">
        <span className="absolute inset-0 rounded-full border border-border" />
        <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-primary" />
        <span className="absolute inset-0 flex items-center justify-center font-serif text-xl text-primary">S</span>
      </div>
    </div>
  );
}
