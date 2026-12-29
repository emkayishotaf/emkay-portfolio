"use client";

import {
  CheckCircle,
  Database,
  Devices,
  GlobeHemisphereEast,
  RocketLaunch,
} from "@phosphor-icons/react";
import { BENEFITS } from "@/data/projects";
import { ScrollReveal } from "./motion/ScrollReveal";

const BENEFIT_ICONS = [
  RocketLaunch,
  Database,
  GlobeHemisphereEast,
  Devices,
];

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-[680px] mb-12">
            <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-3">
              Why businesses build here
            </p>
            <h2
              id="benefits-heading"
              className="heading-2 text-[#111111] mb-4"
            >
              Built like real software, not disposable brochure pages.
            </h2>
            <p className="body-3 text-neutral-600">
              Many local businesses lose bookings to PDF menus, broken mobile
              pages, and slow manual phone queues. Every build here solves the
              actual customer flow from first click to confirmed action.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
            return (
              <ScrollReveal key={benefit.id} delayMs={index * 70}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-colors duration-300 ease-weighted hover:border-[#111111]">
                  <div>
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-[#F7F7F7] text-[#111111]">
                      <Icon size={20} weight="regular" aria-hidden="true" />
                    </div>
                    <h3 className="heading-5 text-[#111111] mb-2">
                      {benefit.title}
                    </h3>
                    <p className="body-6 text-neutral-600 mb-6">
                      {benefit.detail}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 caption-4 text-neutral-700">
                    <CheckCircle
                      size={16}
                      weight="fill"
                      className="shrink-0 text-[#111111]"
                      aria-hidden="true"
                    />
                    <span>{benefit.proof}</span>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
