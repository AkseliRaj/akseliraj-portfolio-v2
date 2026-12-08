'use client'
import { StaticImageData } from "next/image";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import Notification from "./Notification";

type NotifyOptions = {
    icon: StaticImageData;
    message: string;
    duration?: number;
};

type NotificationItem = NotifyOptions & { id: number };

// At most this many are shown at once; older ones make room for new ones.
const MAX_VISIBLE = 3;

const NotificationContext = createContext<((options: NotifyOptions) => void) | null>(null);

// Call notify({ icon, message }) from any client component inside <NotificationProvider>.
export function useNotification() {
    const notify = useContext(NotificationContext);
    if (!notify) throw new Error("useNotification must be used inside <NotificationProvider>.");
    return notify;
}

type NotificationProviderProps = {
    children: React.ReactNode;
    closeLabel: string;
};

// Keeps the list of active notifications and shows them stacked in the bottom-right corner.
export default function NotificationProvider({ children, closeLabel }: NotificationProviderProps) {
    const [items, setItems] = useState<NotificationItem[]>([]);
    const nextId = useRef(0);

    const notify = useCallback((options: NotifyOptions) => {
        const id = nextId.current++;
        setItems((current) => [...current, { ...options, id }].slice(-MAX_VISIBLE));
    }, []);

    const dismiss = useCallback((id: number) => {
        setItems((current) => current.filter((item) => item.id !== id));
    }, []);

    return (
        <NotificationContext value={notify}>
            {children}
            {/* Always in the page, so screen readers already watch it when a message is added. */}
            <div
                aria-live="polite"
                className="pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex flex-col items-end gap-2 sm:left-auto"
            >
                {items.map(({ id, icon, message, duration }) => (
                    <Notification
                        key={id}
                        icon={icon}
                        message={message}
                        duration={duration}
                        closeLabel={closeLabel}
                        onClose={() => dismiss(id)}
                    />
                ))}
            </div>
        </NotificationContext>
    );
}
