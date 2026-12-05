import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextRewrite } from "@/components/motion/TextRewrite";
import { WhatsAppLink } from "./WhatsAppLink";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { servicePages } from "@/lib/services";
import { WA } from "@/lib/messages";
import { cn } from "@/lib/utils";
import { nudge } from "@/components/ui/button";

const trust = [
  { v: "35", l: "Live systems built" },
  { v: "3–5 days", l: "Typical delivery" },
  { v: "Yours", l: "Code, domain and accounts" },
];

export function Hero() {
  return (
    <section className="relative mx-auto max-w-7xl px-page-margin-mobile py-section-mobile md:px-page-margin md:py-section">
      <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col items-start gap-gutter-lg lg:col-span-7">
          <Badge className="animate-fade-up border-brass/40 bg-surface-container-lowest text-on-surface-variant">
            Harare, Zimbabwe
          </Badge>
          <div className="animate-fade-up [animation-delay:60ms]">
            <TextRewrite seoText="Websites and AI that work as hard as you do. Saint Enterprise builds business websites, WhatsApp chatbots and custom software for companies in Zimbabwe and beyond." />
          </div>
          <p className="max-w-prose animate-fade-up font-body text-body-md text-on-surface-variant [animation-delay:120ms] md:text-body-lg">
            Saint Enterprise builds websites, WhatsApp chatbots and custom software for companies in Zimbabwe and abroad — priced clearly, shipped in days.
          </p>
          <div className="flex w-full animate-fade-up flex-col gap-gutter-sm pt-gutter-xs [animation-delay:180ms] sm:w-auto sm:flex-row sm:gap-gutter-md">
            <Magnetic>
              <Button asChild size="lg">
                <WhatsAppLink message={WA.quote}>
                  Get a quote <ArrowRight className={cn("h-4 w-4", nudge)} aria-hidden="true" />
                </WhatsAppLink>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="secondary">
              <a href="#work" data-cursor="View">
                See the work
              </a>
            </Button>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:200ms] lg:col-span-5">
          <Card className="overflow-hidden rounded-xl border-outline-variant bg-surface-container-lowest/90">
            <div className="border-b border-outline-variant bg-surface-container px-gutter-lg py-3">
              <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-brass">What we build</span>
            </div>
            <ul>
              {servicePages.map((s) => (
                <li key={s.slug} className="border-b border-outline-variant last:border-0">
                  <Link
                    to={s.path}
                    data-cursor="View"
                    className="group/btn flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md transition-colors duration-state-change hover:bg-surface-container"
                  >
                    <span className="flex flex-col">
                      <span className="font-title text-title-md text-on-surface">{s.name}</span>
                      <span className="font-mono text-mono-sm text-primary">{s.priceLabel}</span>
                    </span>
                    <ArrowRight className={cn("h-4 w-4 text-primary", nudge)} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <dl className="mt-section-mobile grid grid-cols-1 gap-gutter-lg border-t border-outline-variant pt-gutter-xl sm:grid-cols-3">
        {trust.map((k) => (
          <div key={k.l} className="flex flex-col gap-gutter-xs">
            <dt className="order-2 font-body text-body-sm text-on-surface-variant">{k.l}</dt>
            <dd className="font-display text-title-lg text-on-surface">{k.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
