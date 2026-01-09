import React from 'react'
import { Button } from "./Ui/Button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Page4 = () => {
  return (
    <>
     <section
      id="contact"
      className="relative py-32 bg-black overflow-hidden"
    >
      {/* Ambient background glow */}

      <div className="relative z-10 container mx-auto px-6 lg:px-8">
       <div className="absolute w-[300px] h-[350px] bg-purple-500/25 blur-[150px] rounded-full" />
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              Ready to transform your club management? Let’s build something
              powerful together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-14">
            {/* Contact Info */}
            <div className="space-y-8">
              {[
                {
                  icon: Mail,
                  title: "Email Us",
                  value: "club@gmail.com",
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  value: "+91 7644014398",
                },
                {
                  icon: MapPin,
                  title: "Visit Us",
                  value: "Address at 123/street g-14",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative p-6 rounded-2xl
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  shadow-[0_15px_60px_rgba(0,0,0,0.5)]
                  hover:border-sky-400/30
                  hover:shadow-[0_0_50px_rgba(56,189,248,0.25)]
                  transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl
                      bg-sky-400/20 border border-sky-400/30
                      flex items-center justify-center
                      shadow-[0_0_25px_rgba(56,189,248,0.4)]"
                    >
                      <item.icon className="w-5 h-5 text-sky-400" />
                    </div>

                    <div>
                      <h3 className="font-heading font-semibold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div
              className="relative p-8 rounded-3xl
              bg-white/5 backdrop-blur-2xl
              border border-white/10
              shadow-[0_20px_80px_rgba(0,0,0,0.6)]
              hover:border-sky-400/30
              transition-all duration-500"
            >
              {/* Inner highlight */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-transparent opacity-40 pointer-events-none" />

              <form className="relative space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl
                    bg-black/40 text-white
                    border border-white/10
                    placeholder:text-gray-500
                    focus:outline-none
                    focus:border-sky-400
                    focus:ring-1 focus:ring-sky-400
                    transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl
                    bg-black/40 text-white
                    border border-white/10
                    placeholder:text-gray-500
                    focus:outline-none
                    focus:border-sky-400
                    focus:ring-1 focus:ring-sky-400
                    transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your club…"
                    className="w-full px-4 py-3 rounded-xl
                    bg-black/40 text-white
                    border border-white/10
                    placeholder:text-gray-500
                    focus:outline-none
                    focus:border-sky-400
                    focus:ring-1 focus:ring-sky-400
                    transition resize-none"
                  />
                </div>

                {/* Submit */}
                <Button
                  variant="pill"
                  size="lg"
                  className="w-full group
                  bg-gradient-to-r from-sky-400 to-violet-500
                  text-black font-semibold
                  hover:shadow-[0_0_40px_rgba(56,189,248,0.6)]"
                >
                  Send Message
                  <Send className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </form>
              <div className="absolute w-[300px] h-[350px] bg-purple-500/25 blur-[150px] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Page4