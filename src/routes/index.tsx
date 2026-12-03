import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageSquareHeart, Gavel, Sparkles, ShieldCheck, Headphones, BadgeCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button, Card } from "@/components/ui-kit";
import { useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "dazzaM — Reverse auction marketplace for electronics" },
      { name: "description", content: "Post the laptop, phone or camera you want and let verified suppliers in Palestine bid. Compare AI-ranked offers and pay securely." },
      { property: "og:title", content: "dazzaM — Reverse auction marketplace for electronics" },
      { property: "og:description", content: "Post the device you want, let verified suppliers bid, and pick the best AI-ranked offer on dazzaM." },
      { property: "og:url", content: "https://dazzam.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://dazzam.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          { "@context": "https://schema.org", "@type": "WebSite", name: "dazzaM", url: "https://dazzam.lovable.app/" },
          { "@context": "https://schema.org", "@type": "Organization", name: "dazzaM", url: "https://dazzam.lovable.app/", logo: "https://dazzam.lovable.app/branding/logo.png" },
        ]),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const { role, user } = useSession();

  const steps = [
    { icon: MessageSquareHeart, title: t("step1"), body: t("step1d") },
    { icon: Gavel, title: t("step2"), body: t("step2d") },
    { icon: Sparkles, title: t("step3"), body: t("step3d") },
  ];

  return (
    <AppShell role={role} signedIn={!!user}>
      <section className="hero-gradient px-5 pb-10 pt-10 text-primary-foreground">
        <p className="text-xs font-medium opacity-80">{t("tagline")}</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight">{t("heroTitle")}</h1>
        <p className="mt-3 text-sm leading-relaxed opacity-90">{t("heroSub")}</p>
        <Link to={user ? "/assistant" : "/auth"} className="mt-6 block">
          <Button variant="hero" size="lg" className="w-full">
            <Sparkles className="size-4" />
            {t("start")}
          </Button>
        </Link>
      </section>

      <section className="space-y-3 px-4 py-6">
        <h2 className="text-sm font-semibold text-muted-foreground">{t("howItWorks")}</h2>
        {steps.map((step, i) => (
          <Card key={step.title} className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
              <step.icon className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold">
                {i + 1}. {step.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </Card>
        ))}
      </section>

      <section className="space-y-3 px-4 pb-8">
        <h2 className="text-sm font-semibold text-muted-foreground">{t("trust")}</h2>
        <div className="grid grid-cols-2 gap-3">
          <Card className="space-y-2">
            <BadgeCheck className="size-5 text-success" />
            <p className="text-xs font-medium">{t("verified")}</p>
          </Card>
          <Card className="space-y-2">
            <ShieldCheck className="size-5 text-primary" />
            <p className="text-xs font-medium">{t("securePayment")}</p>
          </Card>
        </div>
        <Card className="flex items-start gap-3">
          <Headphones className="size-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-semibold">{t("support")}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("supportText")}</p>
            <a
              href="mailto:backwalaa@gmail.com"
              className="mt-2 inline-block text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              backwalaa@gmail.com
            </a>
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
