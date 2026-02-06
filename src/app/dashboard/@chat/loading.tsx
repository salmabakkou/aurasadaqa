import { Skeleton } from "@/components/ui/skeleton"

export default function ChatLoading() {
    return (
        <div className="flex h-full flex-col bg-midnight-blue p-6 space-y-8 overflow-hidden relative">
            {/* Header Skeleton */}
            <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                <Skeleton className="h-10 w-10 rounded-full bg-gold/10" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32 bg-white/10" />
                    <Skeleton className="h-2 w-20 bg-white/5" />
                </div>
            </div>

            {/* Chat Area Skeletons - Using "Luxe" spacing */}
            <div className="flex-1 space-y-8 mt-4">
                {/* User Message Skeleton (Right) */}
                <div className="flex flex-row-reverse gap-4 animate-pulse">
                    <div className="h-8 w-8 rounded-full bg-deep-purple/20 shrink-0" />
                    <div className="space-y-1 max-w-[70%]">
                        <div className="h-16 rounded-2xl rounded-tr-none bg-deep-purple/10 w-full" />
                        <div className="h-2 w-10 bg-white/5 ml-auto rounded-full" />
                    </div>
                </div>

                {/* AI Message Skeleton (Left) */}
                <div className="flex gap-4 animate-pulse">
                    <div className="h-8 w-8 rounded-full bg-gold/10 shrink-0" />
                    <div className="space-y-1 max-w-[70%]">
                        <div className="space-y-2 p-5 rounded-2xl rounded-tl-none bg-deep-navy/50 border border-white/5 w-[300px]">
                            <div className="h-3 w-full bg-white/10 rounded-full" />
                            <div className="h-3 w-[90%] bg-white/10 rounded-full" />
                            <div className="h-3 w-[60%] bg-white/10 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Input Skeleton */}
            <div className="h-16 rounded-2xl bg-deep-navy border border-white/5 relative">
                <div className="absolute right-4 top-4 h-8 w-8 rounded-xl bg-gold/10" />
            </div>
        </div>
    )
}
