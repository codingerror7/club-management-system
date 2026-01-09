import React from 'react'

const Footer = () => {
  return (
    <>
     <footer className="relative py-12 border-t border-border font-[gilroy]">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="font-heading text-2xl font-bold text-foreground">club</span>
            <span className="text-muted-foreground">|</span>
            <span className="text-sm text-muted-foreground">Management Platform</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Support
            </a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            © 2025 Club. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}

export default Footer