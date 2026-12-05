import type { AnchorHTMLAttributes, PropsWithChildren } from "react";

type ExternalLinkProps = PropsWithChildren<
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "rel" | "target">
>;

export default function ExternalLink({
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
