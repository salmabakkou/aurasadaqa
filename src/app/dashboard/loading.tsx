import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
    return (
        <div className="p-4 space-y-4">
            <Skeleton className="h-12 w-full" />
            <div className="grid grid-cols-2 gap-4 h-full">
                <Skeleton className="h-[500px] w-full" />
                <Skeleton className="h-[500px] w-full" />
            </div>
        </div>
    )
}
