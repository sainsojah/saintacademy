import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";
import { WhatsAppLink } from "./WhatsAppLink";
import { WA } from "@/lib/messages";

export function FinalCta() {
  return (
    <Reveal as="section" className="bg-forest text-on-forest">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-gutter-lg px-page-margin-mobile py-section-mobile md:flex-row md:items-end md:justify-between md:px-page-margin md:py-section">
        <div className="max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-brass">Start today</span>
          <h2 className="mt-gutter-sm font-display text-display-md-mobile text-on-forest md:text-display-md">
            Ready for a site or chatbot that earns its keep?
          </h2>
          <p className="mt-gutter-md max-w-prose font-body text-body-md text-on-forest/75 md:text-body-lg">
            Message Saint Enterprise on WhatsApp. Tell us what you need — websites from $80, chatbots from $150, live in days.
          </p>
        </div>
        <Magnetic>
          <Button asChild size="lg" variant="forest">
            <WhatsAppLink message={WA.quote} iconClassName="text-forest">
              Get a quote on WhatsApp
            </WhatsAppLink>
          </Button>
        </Magnetic>
      </div>
    </Reveal>
  );
}
