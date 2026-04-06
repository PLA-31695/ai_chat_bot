import { UIMessage } from "ai";
import { CopyIcon, ThumbsDown, ThumbsUp } from "lucide-react";
import { Button } from "../ui/button";

export default function MessageAction({ message }: { message: UIMessage }) {
    if (message.role === 'user') {
        return (
            <div className="flex item-center justify-end gap-1">
                <Button type="button" className="size-9 " variant="ghost">
                    <CopyIcon size={14} />
                </Button>
            </div>
        )
    } else {
        return (
            <div className="flex  item-center justify-start gap-1">
                <Button type="button" className="size-9 " variant="ghost">
                    <CopyIcon size={14} />
                </Button>
                <Button type="button" className="size-9 " variant="ghost">
                    <ThumbsUp size={14} />
                </Button>
                <Button type="button" className="size-9 " variant="ghost">
                    <ThumbsDown size={14} />
                </Button>

            </div>
        )
    }

}