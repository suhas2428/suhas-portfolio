"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  CloudCog,
  Layers,
  MonitorSmartphone,
  Plug,
  Sparkles,
} from "lucide-react";
import { services, type ServiceItem } from "@/config/portfolio";
import { SectionHeading } from "./SectionHeading";

const serviceIcons: Record<
  ServiceItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  layers: Layers,
  monitor: MonitorSmartphone,
  briefcase: Briefcase,
  sparkles: Sparkles,
  plug: Plug,
  cloudCog: CloudCog,
};

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Freelance Services"
          title="Solutions Tailored for Startups & Businesses"
          description="From responsive web applications and REST APIs to AI integrations and Salesforce CRM automation."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-gradient-to-br from-blue-600/20 to-cyan-500/10 text-cyan-400 transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-400/50">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
