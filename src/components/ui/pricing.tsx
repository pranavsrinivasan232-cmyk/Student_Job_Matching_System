"use client"

import { buttonVariants } from "@/components/ui/button-variants"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"
import { Check, Star } from "lucide-react"
import { useState, useRef } from "react"
import confetti from "canvas-confetti"

export interface PricingPlan {
  name: string
  price: string
  yearlyPrice: string
  period: string
  features: string[]
  description: string
  buttonText: string
  href: string
  isPopular: boolean
}

export interface PricingProps {
  plans: PricingPlan[]
  title?: string
  description?: string
  currencySymbol?: string
  onSelectPlan?: (plan: PricingPlan, isAnnual: boolean) => void
}

export function Pricing({
  plans,
  title = "Simple, Transparent Pricing",
  description = "Choose the plan that works for you\nAll plans include access to our platform, lead generation tools, and dedicated support.",
  currencySymbol = "₹",
  onSelectPlan,
}: PricingProps) {
  const [isMonthly, setIsMonthly] = useState(true)
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const switchRef = useRef<HTMLButtonElement>(null)

  const handleToggle = (checked: boolean) => {
    setIsMonthly(!checked)
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: {
            x: x / window.innerWidth,
            y: y / window.innerHeight,
          },
          colors: ["#0A3A82", "#38BDF8", "#FF9933", "#10B981"],
          ticks: 200,
          gravity: 1.2,
          decay: 0.94,
          startVelocity: 30,
          shapes: ["circle"],
        })
      } catch {
        // Ignore confetti errors in headless environments
      }
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="text-center space-y-3 mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900">
          {title}
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base whitespace-pre-line max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      <div className="flex items-center justify-center mb-10 gap-2.5">
        <Label className="inline-flex items-center cursor-pointer">
          <Switch
            ref={switchRef}
            checked={!isMonthly}
            onCheckedChange={handleToggle}
            className="relative"
          />
        </Label>
        <span className="font-semibold text-sm text-slate-700">
          Annual billing <span className="text-primary font-bold">(Save 20%)</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {plans.map((plan, index) => {
          const displayedPrice = isMonthly ? plan.price : plan.yearlyPrice
          return (
            <motion.div
              key={plan.name}
              initial={{ y: 30, opacity: 0 }}
              whileInView={
                isDesktop
                  ? {
                      y: plan.isPopular ? -14 : 0,
                      opacity: 1,
                      scale: index === 0 || index === 2 ? 0.96 : 1.0,
                    }
                  : { y: 0, opacity: 1 }
              }
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                type: "spring",
                stiffness: 120,
                damping: 22,
                delay: index * 0.08,
              }}
              className={cn(
                "rounded-2xl border p-6 bg-background text-center flex flex-col relative shadow-card",
                plan.isPopular ? "border-primary border-2 shadow-elevated" : "border-border",
                !plan.isPopular && "md:mt-4",
                index === 0 || index === 2 ? "z-0" : "z-10"
              )}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-primary py-1 px-3 rounded-bl-xl rounded-tr-xl flex items-center">
                  <Star className="text-primary-foreground h-3.5 w-3.5 fill-current" />
                  <span className="text-primary-foreground ml-1 text-xs font-bold">
                    Popular
                  </span>
                </div>
              )}

              <div className="flex-1 flex flex-col">
                <p className="text-sm font-bold tracking-wider text-muted-foreground uppercase">
                  {plan.name}
                </p>

                <div className="mt-5 flex items-baseline justify-center gap-x-1.5">
                  <motion.span
                    key={displayedPrice}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground tabular-nums"
                  >
                    {currencySymbol}
                    {displayedPrice}
                  </motion.span>
                  {plan.period !== "Next 3 months" && (
                    <span className="text-xs sm:text-sm font-semibold text-muted-foreground">
                      / {plan.period}
                    </span>
                  )}
                </div>

                <p className="text-xs leading-5 text-muted-foreground mt-1">
                  {Number(displayedPrice) === 0
                    ? "free forever for students"
                    : isMonthly
                    ? "billed monthly"
                    : "billed annually"}
                </p>

                <ul className="mt-5 gap-2.5 flex flex-col flex-1 text-xs sm:text-sm text-slate-700">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-left">{feature}</span>
                    </li>
                  ))}
                </ul>

                <hr className="w-full my-5 border-slate-200" />

                <button
                  type="button"
                  onClick={() => onSelectPlan?.(plan, !isMonthly)}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "group relative w-full gap-2 overflow-hidden text-sm font-bold",
                    "transform-gpu transition-all duration-300 ease-out hover:ring-2 hover:ring-primary hover:ring-offset-1 hover:bg-primary hover:text-primary-foreground cursor-pointer",
                    plan.isPopular
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground"
                  )}
                >
                  {plan.buttonText}
                </button>

                <p className="mt-4 text-xs leading-5 text-muted-foreground">
                  {plan.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
