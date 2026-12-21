"use client";

import { navItems } from "@/config/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";

/** Temporary page body for routes whose real content is built in a later part. */
export function PagePlaceholder({ href }: { href: string }) {
  const { t } = useLanguage();
  const item = navItems.find((n) => n.href === href);

  return (
    <Container className="section-y">
      <h1 className="text-heading font-bold text-primary-900">
        {item ? t.nav[item.labelKey] : ""}
      </h1>
      <p className="mt-3 text-muted">{t.common.comingSoon}</p>
    </Container>
  );
}
