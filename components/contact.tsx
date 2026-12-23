"use client"

import { WorldMap } from '@/components/world-map'
import Link from "next/link"
import { SubscribeForm } from "@/components/subscribe-form"

export function Contact() {
  return (
    <section className="py-8 md:py-12 bg-off-white text-navy-deep" id="contact">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 md:gap-12">
          <div className="text-center">
            <h2 className="font-sign text-4xl md:text-6xl font-bold leading-[0.98] mb-4 md:mb-5 text-balance">
              Stop Losing Bookings to OTA Commissions
            </h2>
            <p className="text-base md:text-lg mb-4 md:mb-6 text-navy-deep/70">
              Book a free 30-minute call. We'll show you exactly where you're losing bookings — and what to fix first. No pressure, no obligation.
            </p>
            <Link
              href="https://calendly.com/mogerejulius41/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 md:px-9 py-3.5 md:py-4.5 bg-gradient-to-br from-gold-light via-gold to-gold-dark text-navy-deep font-bold rounded-sm transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] uppercase tracking-[1px] md:tracking-[2px] text-[12px] md:text-[13px] border-none cursor-pointer no-underline mb-3 md:mb-4"
            >
              Claim My Free Strategy Call →
            </Link>
            <div className="mt-2 md:mt-3">
              <p className="text-navy-deep/60 text-xs mb-2">Prefer to message first?</p>
              <Link 
                href="https://wa.me/+254799022671" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold font-bold hover:underline text-sm md:text-base"
              >
                +254 799 022 671
              </Link>
            </div>
            <div className="mt-6 pt-5 border-t border-navy-deep/15">
              <p className="font-sign font-bold text-2xl leading-none">One hotel marketing idea, every week</p>
              <p className="text-sm text-navy-deep/70 mt-2 mb-3">Local search, guest experience and growth tactics for hotels in Africa, in your inbox.</p>
              <SubscribeForm buttonLabel="Send me weekly insights" />
              <p className="text-navy-deep/60 text-xs mt-2">Free. Unsubscribe anytime.</p>
            </div>
          </div>
          <div>
            <WorldMap />
          </div>
        </div>
      </div>
    </section>
  )
}
