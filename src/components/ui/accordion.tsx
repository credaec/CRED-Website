"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const AccordionContext = React.createContext<{
    openItem: string | undefined;
    setOpenItem: (value: string | undefined) => void;
}>({
    openItem: undefined,
    setOpenItem: () => { },
});

interface AccordionProps {
    type: "single";
    collapsible?: boolean;
    children: React.ReactNode;
    className?: string;
}

export function Accordion({ children, className }: AccordionProps) {
    const [openItem, setOpenItem] = React.useState<string | undefined>(undefined);

    const handleSetOpenItem = (value: string | undefined) => {
        setOpenItem((prev) => (prev === value ? undefined : value));
    };

    return (
        <AccordionContext.Provider value={{ openItem, setOpenItem: handleSetOpenItem }}>
            <div className={cn("space-y-2", className)}>{children}</div>
        </AccordionContext.Provider>
    );
}

interface AccordionItemProps {
    value: string;
    children: React.ReactNode;
    className?: string;
}

function AccordionItem({ value, children, className }: AccordionItemProps) {
    return (
        <div className={cn("border-b", className)} data-value={value}>
            {children}
        </div>
    );
}

interface AccordionTriggerProps {
    children: React.ReactNode;
    className?: string;
}

export function AccordionTrigger({ children, className }: AccordionTriggerProps) {
    const { openItem, setOpenItem } = React.useContext(AccordionContext);
    // Find the parent item value
    // In a real robust implementation we might use a context for Item too, but here we can rely on close proximity or passing value explicitly. 
    // Actually, to make it clean, let's wrap Item in context.

    // Re-thinking: Since I'm writing this from scratch, let's just make Item provide its value.
    return (
        <ItemContext.Consumer>
            {({ value }) => (
                <button
                    onClick={() => setOpenItem(value)}
                    className={cn(
                        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
                        className
                    )}
                    data-state={openItem === value ? "open" : "closed"}
                >
                    {children}
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                </button>
            )}
        </ItemContext.Consumer>
    );
}

interface AccordionContentProps {
    children: React.ReactNode;
    className?: string;
}

export function AccordionContent({ children, className }: AccordionContentProps) {
    const { openItem } = React.useContext(AccordionContext);

    return (
        <ItemContext.Consumer>
            {({ value }) => (
                <AnimatePresence initial={false}>
                    {openItem === value && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                        >
                            <div className={cn("pb-4 pt-0", className)}>{children}</div>
                        </motion.div>
                    )}
                </AnimatePresence>
            )}
        </ItemContext.Consumer>
    );
}

// Helper context for Item
const ItemContext = React.createContext<{ value: string }>({ value: "" });

// Re-export Item with Context Provider
const OriginalAccordionItem = AccordionItem;
export function AccordionItemWrapper({ value, children, className }: AccordionItemProps) {
    return (
        <ItemContext.Provider value={{ value }}>
            <OriginalAccordionItem value={value} className={className}>
                {children}
            </OriginalAccordionItem>
        </ItemContext.Provider>
    );
}

// Fix exports to match what the page expects
export { AccordionItemWrapper as AccordionItem };
