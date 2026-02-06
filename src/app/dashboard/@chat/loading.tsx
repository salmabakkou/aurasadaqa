import { Skeleton } from "@/components/ui/skeleton"

export default function ChatLoading() {
    return (
        <div className="flex h-full flex-col p-4 space-y-4">
            <Skeleton className="h-10 w-full" />
            <div className="flex-1 space-y-4">
                <Skeleton className="h-16 w-3/4 self-end" />
                <Skeleton className="h-16 w-3/4" />
            </div>
            <Skeleton className="h-12 w-full" />
        </div>
    )
}
