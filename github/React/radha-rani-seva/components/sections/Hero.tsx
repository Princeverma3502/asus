import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1544158428-2a07c3d22153?q=80&w=2070&auto=format&fit=crop")',
          backgroundAttachment: 'fixed' // This creates the parallax effect
        }}
      >
        <div className="absolute inset-0 bg-black/60" /> {/* Dark overlay for readability */}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wide text-orange-200 bg-orange-900/40 rounded-full border border-orange-500/30 backdrop-blur-sm">
          Serving Humanity with Compassion
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
          Shri Radha Rani <br/>
          <span className="text-orange-400">Seva Sansthan</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Join us in our mission of Gau Seva, supporting the underprivileged, and spreading spiritual wisdom. Every act of kindness counts.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/donate">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white border-none h-12 px-8 text-lg rounded-full">
              <Heart className="mr-2 h-5 w-5 fill-current" />
              Donate Seva
            </Button>
          </Link>

          <Link href="/about">
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/50 hover:border-white h-12 px-8 text-lg rounded-full backdrop-blur-sm">
              Learn More <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}