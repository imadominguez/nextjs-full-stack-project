import { LucideIcon } from "lucide-react";

import { Button } from "@/shadcn/button";

import Link from "next/link";

type Props = {
  icon: LucideIcon;
  label: string;
  href?: string;
};

export const NavButton = ({ icon: Icon, label, href }: Props) => {
  return (
    <Button title={label} aria-label={label} className="rounded-full" asChild variant="ghost" size="icon">
      {href ? (
        <Link href={href}>
          <Icon className="size-4" />
          <span className="sr-only">{label}</span>
        </Link>
      ) : (
        <>
          <Icon className="size-4" />
          <span className="sr-only">{label}</span>
        </>
      )}
    </Button>
  );
};
