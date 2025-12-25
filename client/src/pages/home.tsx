import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Star, Shield, Users, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://pixabay.com/get/g69bf6067c97f7796384db338c89e5b63b1142e9047a8645166afc68e28021ad4a947c05bbc910a6950ae6eb67b155d4fdd4cc235dd7e6449b64b5a116aba1f67_1280.png')] bg-cover bg-center" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
        
        <div className="container relative z-20 px-4 md:px-6 mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary-foreground space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight">
              Trusted Care for Your <span className="text-accent">Home & Family</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-lg">
              Verified, trained, and reliable domestic staff at your fingertips. 
              Background checks included for your peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/register">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 h-14 rounded-xl">
                  Find a Helper
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white text-lg px-8 h-14 rounded-xl">
                  Join as Worker
                </Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block"
          >
            <img 
              src="/images/ad1.jpg" 
              alt="Care Service" 
              className="rounded-2xl shadow-2xl border-4 border-white/10 rotate-3 hover:rotate-0 transition-transform duration-500"
              onError={(e) => {
                // Fallback if ad1.jpg is missing
                e.currentTarget.src = "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop";
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Why Choose Us?</h2>
            <p className="text-muted-foreground text-lg">We take the stress out of hiring domestic help with our rigorous process.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Shield}
              title="100% Verified"
              description="Every worker undergoes thorough background checks and ID verification."
            />
            <FeatureCard 
              icon={Users}
              title="Trained Professionals"
              description="From nannies to cooks, our staff are trained for their specific roles."
            />
            <FeatureCard 
              icon={Phone}
              title="24/7 Support"
              description="Dedicated relationship managers to assist you with any concerns."
            />
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-display font-bold text-primary mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {['Full-time Maid', 'Nanny / Babysitter', 'Cook / Chef', 'Elderly Care', 'Patient Care', 'Driver', 'Japa Maid', 'Deep Cleaning'].map((service) => (
              <div key={service} className="bg-card p-6 rounded-xl shadow-sm hover:shadow-md transition-all text-center border hover:border-primary/20">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-semibold">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-xl transition-all duration-300">
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-bold font-display mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
