import React from 'react'
import { Users, Calendar, BarChart3, Shield, Zap, Globe } from "lucide-react";

const Page2 = () => {
    const features = [
  { icon: Users, title: "Member Management", description: "Effortlessly organize and engage your entire membership base with powerful tools." },
  { icon: Calendar, title: "Event Scheduling", description: "Plan, promote, and manage events with our intuitive calendar system." },
  { icon: BarChart3, title: "Analytics Dashboard", description: "Gain insights with real-time data and comprehensive reporting tools." },
  { icon: Shield, title: "Secure Platform", description: "Enterprise-grade security to protect your club's sensitive information." },
  { icon: Zap, title: "Instant Updates", description: "Keep members informed with real-time notifications and announcements." },
  { icon: Globe, title: "Global Access", description: "Access your club management tools from anywhere, on any device." },
];
  return (
    <>
   <section id="services" className="relative py-32 bg-black
 text-white">
      <div className="relative z-10 container mx-auto px-6 lg:px-8">
        <div className="absolute w-[300px] h-[350px] bg-purple-500/25 blur-[150px] rounded-full" />
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help your club thrive in the digital age.
          </p>
        </div>

        {/* Features Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {features.map((feature, index) => (
    <div
      key={index}
      className="group relative p-8 rounded-2xl
      bg-white/5 backdrop-blur-xl
      border border-white/10
      shadow-[0_8px_40px_rgba(0,0,0,0.35)]
      transition-all duration-500
      hover:border-sky-400/40
      hover:shadow-[0_0_60px_rgba(56,189,248,0.18)]"
    >
      {/* Glass reflection layer */}
      <div className="absolute inset-0 rounded-2xl 
      bg-gradient-to-br from-white/10 to-transparent 
      opacity-0 group-hover:opacity-100 
      transition-opacity duration-500 pointer-events-none" />

      {/* Icon */}
      <div className="relative w-12 h-12 rounded-xl
      bg-sky-400/15
      border border-sky-400/30
      flex items-center justify-center mb-6
      transition-all duration-300
      group-hover:scale-110
      shadow-[0_0_20px_rgba(56,189,248,0.35)]
      group-hover:shadow-[0_0_35px_rgba(56,189,248,0.6)]">
        <feature.icon className="w-6 h-6 text-sky-400" />
      </div>

      <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
        {feature.title}
      </h3>

      <p className="text-muted-foreground leading-relaxed">
        {feature.description}
      </p>
    </div>
  ))}
  
</div>

      </div>
    </section>
    </>
  )
}

export default Page2