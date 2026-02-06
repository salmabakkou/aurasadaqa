import { Skeleton } from "@/components/ui/skeleton"

export default function ExplorerLoading() {
    return (
        <div className="flex h-full flex-col bg-midnight-blue/50 p-6 gap-6 overflow-hidden">
            {/* Header Skeleton */}
            <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                <Skeleton className="h-10 w-10 rounded-xl bg-gold/10" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24 bg-white/10" />
                    <Skeleton className="h-2 w-16 bg-white/5" />
                </div>
            </div>

            {/* Upload Area Skeleton */}
            <div className="h-48 rounded-2xl bg-deep-navy/50 border border-white/5 p-6 space-y-4">
                <Skeleton className="h-4 w-32 bg-white/10" />
                <Skeleton className="h-14 w-full rounded-xl bg-midnight-blue/50" />
                <Skeleton className="h-12 w-full rounded-xl bg-gold/10" />
            </div>

            {/* List Skeleton */}
            <div className="flex-1 rounded-2xl bg-deep-navy/30 border border-white/5 p-4 space-y-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10 rounded-lg bg-deep-navy" />
                        <Skeleton className="h-4 w-full bg-white/5 rounded-full" />
                    </div>
                ))}
            </div>
        </div>
    )
}
