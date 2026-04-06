import { HTMLAttributes, ComponentProps, KeyboardEventHandler } from "react"
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/src/utils/util'
import { Select, SelectContent } from '@/components/ui/select'
import { Button } from "../ui/button"
import { ChatStatus } from "ai"
import { ArrowUpIcon, Loader2Icon, SendIcon, SquareIcon, XIcon } from "lucide-react"
type promptInputProps = HTMLAttributes<HTMLFormElement>
export const PromptInput = ({ className, ...props }: promptInputProps) => (
    <form
        className={cn(
            "w-full overflow-hidden rounded-xl border bg-background shadow-xs p-3",
            className
        )}
        {...props}
    ></form>
)

type promptInputTextareaProps = ComponentProps<typeof Textarea> & {
    minHeight?: number;
    maxHeight?: number;
    disableAutoResize?: boolean;
    resizeOnNewLinesOnly?: boolean;
}
export const PromptInputTextarea = (
    {   onChange,
        className,
        placeholder = "What would you like to know?",
        minHeight = 48,
        maxHeight = 164,
        disableAutoResize = false,
        resizeOnNewLinesOnly = false,
        value,
        ...props }: promptInputTextareaProps) => {
    const handleKeyDown: KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
        if (e.key === "Enter") {
            if (e.nativeEvent.isComposing) {
                return
            }
            if (e.shiftKey) {
                return
            }
            e.preventDefault()
            const form = e.currentTarget.form
            form?.requestSubmit()
        }
    }

    return (
        <Textarea
            className={cn(
                "w-full resize-none rounded-none border-none p-3 shadow-none outline-hidden ring-0",
                disableAutoResize
                    ? "field-sizing-fixed"
                    : resizeOnNewLinesOnly
                        ? "field-sizing-fixed"
                        : "field-sizing-content max-h-[6lh]",
                "bg-transparent dark:bg-transparent",
                "focus-visible:ring-0",
                className
            )}
            name="message"
            onChange={(e) => {
                onChange?.(e);
            }}
            value={value}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            {...props}
        />
    )
}

export type PromptInputToolbarProps = HTMLAttributes<HTMLDivElement>;

export const PromptInputToolbar = ({
    className,
    ...props
}: PromptInputToolbarProps) => (
    <div
        className={cn("flex items-center justify-between p-1", className)}
        {...props}
    />
);

export type PromptInputToolsProps = HTMLAttributes<HTMLDivElement>;

export const PromptInputTools = ({
    className,
    ...props
}: PromptInputToolsProps) => (
    <div
        className={cn(
            "flex items-center gap-1",
            "[&_button:first-child]:rounded-bl-xl",
            className
        )}
        {...props}
    />
);

export type PromptInputModelSelectProps = ComponentProps<typeof Select>;

export const PromptInputModelSelect = (props: PromptInputModelSelectProps) => (
    <Select {...props} />
);

export type PromptInputModelSelectContentProps = ComponentProps<
    typeof SelectContent
>;

export const PromptInputModelSelectContent = ({
    className,
    ...props
}: PromptInputModelSelectContentProps) => (
    <SelectContent className={cn(className)} {...props} />
);

export type PromptInputSubmitProps = ComponentProps<typeof Button> & {
    status?: ChatStatus;
};

export const PromptInputSubmit = ({
    className,
    variant = "default",
    size = "icon",
    status,
    children,
    ...props
}: PromptInputSubmitProps) => {
    let Icon = <ArrowUpIcon className="size-4" />;
    if (status === "submitted") {
        Icon = <Loader2Icon className="size-4 animate-spin" />;
    } else if (status === "streaming") {
        Icon = <SquareIcon className="size-4" />;
    } else if (status === "error") {
        Icon = <XIcon className="size-4" />;
    }

    return (
        <Button
            className={cn("gap-1.5 rounded-lg", className)}
            size={size}
            type="submit"
            variant={variant}
            {...props}
        >
            {children ?? Icon}
        </Button>
    );
};