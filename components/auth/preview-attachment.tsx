import type { Attachment } from '@/src/lib/types'
import Image from 'next/image'
import { Button } from '../ui/button'
import { X } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'
export default function PreviewAttachment({
    attachment,
    isLoading,
    onRemove
}: {
    attachment: Attachment,
    isLoading?: boolean,
    onRemove?: () => void
}) {
    const { name, url, contentType } = attachment

    return (
        <div className="group relative size-16 rounded-lg overflow-hidden border">

            {
                contentType?.startsWith('image') ? (
                    <Image
                        src={url}
                        alt="image"
                        className='size-full object-cover'
                        width={64}
                        height={64}
                    ></Image>


                ) : (
                    <div className='flex size-full items-center justify-center text-xs'>
                        file
                    </div>
                )
            }
            {
                isLoading &&
                (
                    <div className='absolute inset-0  flex items-center justify-center size-full'>
                        <Spinner className='size-1/2'/>
                    </div>
                )
            }
            <Button
                className='absolute top-0.5 right-0.5 size-4 p-0  rounded-full opacity-0 transition-opacity group-hover:opacity-100'
                onClick={onRemove}
                variant="destructive"
            >
                <X />
            </Button>
            <div className='absolute bottom-0 truncate bg-gradient-to-t from-black/80 to-transparent text-[10px] text-white'>
                {name}
            </div>
        </div>
    )
}