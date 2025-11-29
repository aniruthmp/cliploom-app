import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"
import { motion } from "framer-motion"

// Note: I'm simulating Radix Slot behavior if not installed, or just using simple props.
// For now, I'll stick to a simple button implementation without Radix dependencies to keep it light unless requested.

const buttonVariants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(109,40,217,0.5)]",
    destructive: "bg-red-500 text-white hover:bg-red-600",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
    glass: "glass text-foreground hover:bg-white/10 hover:border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.1)]",
    neon: "bg-transparent border border-primary text-primary shadow-[0_0_10px_rgba(109,40,217,0.5),inset_0_0_10px_rgba(109,40,217,0.2)] hover:shadow-[0_0_20px_rgba(109,40,217,0.8),inset_0_0_20px_rgba(109,40,217,0.4)] hover:text-white hover:bg-primary/20 transition-all duration-300"
}

const buttonSizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
}

const Button = React.forwardRef(({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    const variantClass = buttonVariants[variant]
    const sizeClass = buttonSizes[size]

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                variantClass,
                sizeClass,
                className
            )}
            ref={ref}
            {...props}
        />
    )
})
Button.displayName = "Button"

export { Button, buttonVariants }
