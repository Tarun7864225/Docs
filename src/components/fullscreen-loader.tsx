import { LoaderIcon } from "lucide-react";

interface FullscreenLoaderProps{
    label?:string;//className?:string;//BUILD
}
//export const FullscreenLoader = ({label,className}:FullscreenLoaderProps) => {
//BUILD
export const FullscreenLoader = ({label,}:FullscreenLoaderProps) => {
    return(
        <div className="min-h-screen flex flex-col items-center justify-center gap-2">
            <LoaderIcon className="size-6 text-muted-foreground animate-spin" />
            {label && <p className="text-sm text-muted-foreground">{label}</p>}
        </div>
    )
}