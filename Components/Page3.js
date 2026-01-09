import React from 'react'
import { CheckCircle2 } from "lucide-react";

const Page3 = () => {
    const highlights = [
  "Trusted by 500+ organizations worldwide",
  "99.9% uptime guarantee",
  "GDPR compliant & data secure",
  "Dedicated customer success team",
];

  return (
    <>
    <section id="about" className="relative py-32 overflow-hidden bg-black
 text-white">
      {/* Background glow */}

      <div className="relative z-10 container mx-auto px-6 lg:px-8">
        <div className="absolute w-[520px] h-[350px] bg-blue-500/25 blur-[150px] rounded-full" />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Built for Modern
              <br />
              <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent">Club Excellence</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              We understand the unique challenges clubs face today. That’s why
              we’ve built a platform that combines powerful management tools with
              an intuitive interface, helping you focus on what matters most —
              your members.
            </p>

            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Card */}
          <div className="relative">
      {/* Ambient outer glow */}
      <div
        className="absolute -inset-4 rounded-3xl
        bg-gradient-to-r from-sky-500/20 via-cyan-400/20 to-violet-500/20
        blur-3xl opacity-40 pointer-events-none"
      />

      {/* Main Glass Card */}
      <div
        className="relative p-8 rounded-3xl
        bg-white/5 backdrop-blur-2xl
        border border-white/10
        shadow-[0_20px_80px_rgba(0,0,0,0.45)]
        transition-all duration-500
        hover:border-sky-400/30
        hover:shadow-[0_0_80px_rgba(56,189,248,0.25)]"
      >
        {/* Inner glass reflection */}
        <div
          className="absolute inset-0 rounded-3xl
          bg-gradient-to-br from-white/10 via-white/5 to-transparent
          opacity-10 pointer-events-none"
        />

        <div className="relative space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full
                bg-sky-400/20 border border-sky-400/30
                flex items-center justify-center
                shadow-[0_0_25px_rgba(56,189,248,0.45)]"
              >
                <span className="text-sky-400 font-bold">C</span>
              </div>

              <div>
                <div className="font-heading font-semibold text-foreground">
                  Club Dashboard
                </div>
                <div className="text-sm text-muted-foreground">
                  Real-time overview
                </div>
              </div>
            </div>

            <div
              className="w-3 h-3 rounded-full bg-green-500
              shadow-[0_0_15px_rgba(34,197,94,0.8)]
              animate-pulse"
            />
          </div>
          <div className="absolute w-[300px] h-[350px] bg-red-500/25 blur-[150px] rounded-full" />

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Members", value: "2,847" },
              { label: "Events", value: "24" },
              { label: "Engagement", value: "94%" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-xl
                bg-white/5 backdrop-blur-md
                border border-white/10
                transition-all duration-300
                hover:border-sky-400/30
                hover:shadow-[0_0_30px_rgba(56,189,248,0.25)]"
              >
                <div className="font-heading text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Activity */}
          <div className="space-y-3">
            {[
              { text: "New member registered", time: "2m ago" },
              { text: "Event created: Annual Meetup", time: "1h ago" },
              { text: "Payment received", time: "3h ago" },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2
                border-b border-white/5 last:border-none"
              >
                <span className="text-sm text-muted-foreground">
                  {activity.text}
                </span>
                <span className="text-xs text-muted-foreground/60">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Page3