import { ViewTransition, type ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter="page-enter" exit="page-stay" default="none">
            {/* --page-pad holds the card padding, so pages can space things relative to it. */}
            <main className="relative flex flex-col bg-background border border-outline min-h-screen shadow-lg rounded-t-4xl mx-2 min-[480px]:mx-4 sm:mx-6 lg:mx-10 [--page-pad:--spacing(6)] min-[480px]:[--page-pad:--spacing(8)] sm:[--page-pad:--spacing(10)] lg:[--page-pad:--spacing(12)] xl:[--page-pad:--spacing(14)] 2xl:[--page-pad:--spacing(18)] p-(--page-pad)">
                {children}
            </main>
        </ViewTransition>
    );
}
