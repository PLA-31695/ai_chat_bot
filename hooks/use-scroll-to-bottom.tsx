
import { useRef, useEffect, useCallback, useState } from "react";

export function useScrollToBottom() {

    const containerRef = useRef<HTMLDivElement>(null);
    const [isAtBottom, setIsAtBottom] = useState<boolean>(true);
    const checkIsAtBottom = useCallback(() => {
        if (!containerRef.current) return true;
        const { scrollTop, clientHeight, scrollHeight } = containerRef.current
        const atBottom = scrollTop + clientHeight >= scrollHeight - 50;
        setIsAtBottom(atBottom)
        return atBottom;
    }, [])



    //一键导航到底部函数
    const scrollToBottom = useCallback(() => {
        if (!containerRef.current) return;
        containerRef.current.scrollTo({
            top: containerRef.current.scrollHeight,
            behavior: "smooth"
        })
        setIsAtBottom(true)
    }, [setIsAtBottom])



    //监听用户滚动事件
    useEffect(() => {
        const container = containerRef.current
        if (!container) return;

        const handScroll = () => {
            checkIsAtBottom()
        }

        container.addEventListener('scroll', handScroll, { passive: true })

    })

    return {
        containerRef,
        isAtBottom,
        scrollToBottom
    }
}