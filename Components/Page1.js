"Use client"
import React from "react";
import { Button } from "./Ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

const Page1 = () => {
  return (
       <>
      <section
      id="home"
      className="relative pt-30 min-h-screen overflow-hidden bg-black
 text-white
"
    >

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 text-center">

  {/* Unified Glow */}
  <div className="absolute inset-x-0 top-0 mx-auto h-[420px] w-[80%]
                  -z-10 blur-[90px]
                  bg-gradient-to-r
                  from-sky-400/30 via-cyan-400/25 to-violet-500/30" />

  <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-fade-up animation-delay-150">
    <span className="text-foreground">Manage Your Club.</span>
    <br />
    <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
      The Smart Way.
    </span>
  </h1>

  <p className="max-w-2xl mx-auto text-lg sm:text-xl leading-relaxed mb-10 animate-fade-up animation-delay-300 text-gray-400">
    Streamline operations, engage members, and grow your community with our
    all-in-one platform designed for modern clubs and organizations.
  </p>

</div>



        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up animation-delay-500">
         <Button
  variant="pill"
  size="xl"
  className="
    bg-sky-500
    text-black
    border border-sky-500
    transition-all duration-300
    hover:shadow-[0_0_20px_rgba(56,189,248,0.5)]
  "
>
  Explore Services
  <ArrowRight className="w-5 h-5 ml-2" />
</Button>

<Button
  variant="pillOutline"
  size="xl"
  className=" cursor-pointer
    border border-white/20
    text-white
    transition-all duration-300
    hover:border-sky-400
  "
>
  Contact Us
</Button>

        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto animate-fade-up animation-delay-500">
          {[
            { value: "500+", label: "Active Clubs" },
            { value: "50K+", label: "Members" },
            { value: "99.9%", label: "Uptime" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

    </section>
       </>
  );
}

export default Page1