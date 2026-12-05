import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "./icons";
import { WhatsAppLink } from "./WhatsAppLink";
import { useScrolledPast } from "@/hooks/use-scroll";
import { WA } from "@/lib/messages";
import { cn } from "@/lib/utils";

/** Mobile: sticky quote bar after the hero. Desktop: pulsing WhatsApp button. */
export function FloatingCta() {
  const past = useScrolledPast(480);
  return (
    <>
      <aside
        aria-label="Quick actions"
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-gutter-md border-t border-outline-variant bg-surface-container-lowest/92 px-page-margin-mobile pt-3 backdrop-blur-md md:hidden",
          "pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] transition-[transform,opacity] duration-surface-enter ease-surface-enter",
          past ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
        )}
      >
        <div className="flex flex-col leading-tight">
          <strong className="font-headline text-title-md text-on-surface">Saint Enterprise</strong>
          <span className="font-body text-body-sm text-on-surface-variant">Websites, chatbots, software</span>
        </div>
        <Button asChild size="md">
          <WhatsAppLink message={WA.floating}>Get a quote</WhatsAppLink>
        </Button>
      </aside>

      <WhatsAppLink
        message={WA.general}
        aria-label="Chat on WhatsApp"
        showIcon={false}
        className={cn(
          "fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary md:flex",
          "wa-pulse transition-[background-color,transform] duration-state-change hover:bg-primary/90 active:scale-95",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        )}
      >
        <WhatsAppIcon className="h-6 w-6" />
      </WhatsAppLink>
    </>
  );
}
