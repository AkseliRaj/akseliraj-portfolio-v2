import { ViewTransition, type ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter="page-enter" exit="page-stay" default="none">
            <main className="relative flex flex-col bg-background border border-outline min-h-screen shadow-lg rounded-t-4xl mx-2 min-[480px]:mx-4 sm:mx-6 lg:mx-10 p-6 min-[480px]:p-8 sm:p-10 lg:p-12 xl:p-14 2xl:p-18">
                {children}
            </main>
        </ViewTransition>
    );
}
