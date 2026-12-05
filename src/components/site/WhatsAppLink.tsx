import { forwardRef, type ReactNode, type AnchorHTMLAttributes } from "react";
import { WhatsAppIcon } from "./icons";
import { wa } from "@/lib/site";
import { cn } from "@/lib/utils";

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  message: string;
  children: ReactNode;
  showIcon?: boolean;
  iconClassName?: string;
}

/** Canonical WhatsApp anchor: wa.me + encoded message, new tab, noopener. */
export const WhatsAppLink = forwardRef<HTMLAnchorElement, Props>(
  function WhatsAppLink(
    { message, children, showIcon = true, iconClassName, className, ...rest },
    ref,
  ) {
    return (
      <a
        ref={ref}
        href={wa(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Chat"
        className={cn("inline-flex items-center justify-center gap-gutter-sm", className)}
        {...rest}
      >
        {showIcon && <WhatsAppIcon className={cn("h-4 w-4 shrink-0", iconClassName)} />}
        {children}
      </a>
    );
  },
);
