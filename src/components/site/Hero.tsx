import { Badge } from "@/components/ui/badge";
import { Button, nudge } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextRewrite } from "@/components/motion/TextRewrite";
import { WhatsAppLink } from "./WhatsAppLink";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/images/logo.webp";
import { servicePages } from "@/lib/services";
import { WA } from "@/lib/messages";
import { cn } from "@/lib/utils";

const trust = [
  { v: "35", l: "Live systems built" },
  { v: "3–5 days", l: "Typical delivery" },
  { v: "Yours", l: "Code, domain and accounts" },
];

/** First viewport: brand, one rewrite line, one sentence, CTAs, trust — fills the screen. */
export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center md:min-h-[calc(100svh-4rem)]">
      <div className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col justify-center px-5 py-10 sm:px-8 md:px-10 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="flex flex-col items-start gap-5 lg:col-span-7 lg:gap-6">
            <Badge className="animate-fade-up border-brass/40 bg-surface-container-lowest/90 text-on-surface-variant backdrop-blur-sm">
              Harare, Zimbabwe
            </Badge>

            <div className="animate-fade-up flex items-center gap-4 [animation-delay:40ms] md:gap-5">
              <img
                src={logo}
                alt=""
                width={88}
                height={88}
                className="h-16 w-16 rounded-md object-contain shadow-[0_0_0_1px_rgb(var(--outline-variant))] md:h-20 md:w-20 dark:bg-surface-bright dark:p-1"
                style={{ mixBlendMode: "multiply" }}
              />
              <div className="flex flex-col">
                <p className="font-display text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.92] tracking-[-0.035em] text-on-surface">
                  Saint Enterprise
                </p>
                <p className="mt-1.5 font-body text-body-sm italic text-on-surface-variant md:text-body-md">
                  inspired by passion, driven by excellence
                </p>
              </div>
            </div>

            <div className="animate-fade-up w-full max-w-3xl [animation-delay:100ms]">
              <TextRewrite
                seoText="Saint Enterprise — websites, WhatsApp chatbots and custom software for businesses in Zimbabwe and beyond."
              />
            </div>

            <p className="max-w-xl animate-fade-up font-body text-body-md text-on-surface-variant [animation-delay:140ms] md:text-body-lg">
              Websites, WhatsApp chatbots and custom software — priced clearly, shipped in days.
            </p>

            <div className="flex w-full animate-fade-up flex-col gap-3 pt-1 [animation-delay:180ms] sm:w-auto sm:flex-row sm:gap-4">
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
            <Card className="overflow-hidden rounded-xl border-outline-variant bg-surface-container-lowest/90 backdrop-blur-sm">
              <div className="border-b border-outline-variant bg-surface-container/80 px-6 py-3">
                <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-brass">What we build</span>
              </div>
              <ul>
                {servicePages.map((s) => (
                  <li key={s.slug} className="border-b border-outline-variant last:border-0">
                    <Link
                      to={s.path}
                      data-cursor="View"
                      className="group/btn flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-state-change hover:bg-surface-container"
                    >
                      <span className="flex flex-col gap-0.5">
                        <span className="font-title text-title-md text-on-surface md:text-title-lg">{s.name}</span>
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

        <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-outline-variant/80 pt-8 sm:mt-12 sm:grid-cols-3 sm:gap-8 lg:mt-14">
          {trust.map((k) => (
            <div key={k.l} className="flex flex-col gap-1">
              <dt className="order-2 font-body text-body-sm text-on-surface-variant">{k.l}</dt>
              <dd className="font-display text-[clamp(1.5rem,2.5vw,2rem)] text-on-surface">{k.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
