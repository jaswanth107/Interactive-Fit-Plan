import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Zap, Heart } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';

export default function Welcome() {
  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-hidden bg-background">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 text-sm font-medium mb-8 text-primary border border-primary/20 backdrop-blur-md">
            <Zap className="w-4 h-4" />
            <span>AI-Powered Personal Coach</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Transform Your Body.<br />
            <span className="text-gradient">Elevate Your Mind.</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Experience a premium fitness journey with personalized meal plans, adaptive workouts, and intelligent tracking that actually understands you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link href="/assessment" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-lg hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 bg-card text-foreground rounded-2xl font-semibold text-lg border border-border/50 hover:bg-muted/50 transition-all">
              I already have an account
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >
          {[
            { icon: Activity, title: "Smart Tracking", desc: "Log meals and workouts effortlessly with instant AI insights." },
            { icon: Zap, title: "Adaptive Plans", desc: "Your plan evolves as you progress towards your goal." },
            { icon: Heart, title: "Holistic Health", desc: "Track sleep, water, and mood alongside your fitness metrics." }
          ].map((feature, i) => (
            <GlassCard key={i} className="p-6 text-left" interactive>
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </GlassCard>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
