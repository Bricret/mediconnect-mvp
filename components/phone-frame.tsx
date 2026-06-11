import { cn } from "@/lib/utils"

export function PhoneFrame({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-blue-200 p-4 md:p-8",
        className
      )}
    >
      <div className="relative h-[844px] w-full max-w-[390px] overflow-hidden rounded-[50px] border-10 border-border bg-white shadow-2xl">
        <div className="absolute top-0 left-1/2 z-50 flex h-[34px] w-[120px] -translate-x-1/2 items-center justify-center rounded-b-2xl bg-foreground">
          <div className="h-[6px] w-[60px] rounded-full bg-secondary" />
        </div>

        <div className="relative flex h-full flex-col overflow-hidden pt-8">
          {children}
        </div>
      </div>
    </div>
  )
}
