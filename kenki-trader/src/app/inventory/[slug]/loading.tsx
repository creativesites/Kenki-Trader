export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb skeleton */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container-padded py-3">
          <div className="flex gap-2 items-center">
            <div className="h-4 w-10 rounded bg-gray-200 animate-pulse" />
            <div className="h-4 w-2 rounded bg-gray-200 animate-pulse" />
            <div className="h-4 w-20 rounded bg-gray-200 animate-pulse" />
            <div className="h-4 w-2 rounded bg-gray-200 animate-pulse" />
            <div className="h-4 w-48 rounded bg-gray-200 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="container-padded py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 xl:gap-16">
          {/* Left: image gallery skeleton */}
          <div className="space-y-3">
            <div className="aspect-[4/3] w-full rounded-xl bg-gray-200 animate-pulse" />
            <div className="flex gap-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-20 h-16 rounded-lg bg-gray-200 animate-pulse flex-shrink-0"
                />
              ))}
            </div>
          </div>

          {/* Right: info + form skeleton */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="h-5 w-24 rounded-full bg-gray-200 animate-pulse" />
              <div className="h-9 w-full rounded bg-gray-200 animate-pulse" />
              <div className="h-9 w-3/4 rounded bg-gray-200 animate-pulse" />
              <div className="h-6 w-32 rounded bg-gray-200 animate-pulse" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-16 rounded-lg bg-gray-200 animate-pulse" />
              ))}
            </div>

            <div className="h-px bg-gray-200" />

            <div className="space-y-3">
              <div className="h-5 w-32 rounded bg-gray-200 animate-pulse" />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-10 w-full rounded bg-gray-200 animate-pulse" />
              ))}
              <div className="h-24 w-full rounded bg-gray-200 animate-pulse" />
              <div className="h-12 w-full rounded-lg bg-gray-200 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
