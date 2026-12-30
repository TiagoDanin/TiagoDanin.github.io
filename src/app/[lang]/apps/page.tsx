import { Metadata } from "next";
import Link from "next/link";
import { Trans } from "@lingui/react/macro";
import { t } from "@lingui/core/macro";
import { ExternalLink, ArrowRight, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AppIcon } from "@/components/ui/AppIcon";
import { queryCollection } from "nextjs-studio/server";
import { localePath } from "@/lib/i18n/locales";
import { getI18nInstance, initI18n, resolveLocale } from "@/lib/i18n/server";
import { localeAlternates, markdownAlternate, openGraphDefaults, pageUrl, twitterDefaults } from "@/lib/i18n/seo";

export async function generateMetadata({ params }: PageProps<'/[lang]/apps'>): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const i18n = getI18nInstance(locale);

  const title = t(i18n)`Android and iPhone Apps`;
  const description = t(
    i18n
  )`Android and iPhone apps by Tiago Danin: games, health, education and tools, with screenshots, features and links to Google Play and the App Store.`;

  return {
    title,
    description,
    keywords: ["android apps", "iphone apps", "google play", "app store", "tiago danin apps", "mobile games", "flutter apps"],
    alternates: {
      ...localeAlternates(locale, '/apps'),
      types: markdownAlternate('/apps'),
    },
    openGraph: {
      title,
      description,
      url: pageUrl(locale, '/apps'),
      type: "website",
      ...openGraphDefaults(locale),
    },
    twitter: {
      ...twitterDefaults(),
      title,
      description,
    },
  };
}

export default async function AppsPage({ params }: PageProps<'/[lang]/apps'>) {
  const locale = resolveLocale((await params).lang);
  const i18n = initI18n(locale);

  const apps = [...queryCollection("googleplay").locale(locale)];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": t(i18n)`Android and iPhone Apps`,
      "url": pageUrl(locale, '/apps'),
      "author": {
        "@type": "Person",
        "name": "Tiago Danin",
        "url": pageUrl(locale, '/'),
      },
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": apps.map((app, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": app.name,
          "url": pageUrl(locale, `/app/${app.slug}`),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": t(i18n)`Home`, "item": pageUrl(locale, '/') },
        { "@type": "ListItem", "position": 2, "name": t(i18n)`Apps`, "item": pageUrl(locale, '/apps') },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-background via-background to-muted/20" />
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              <Smartphone className="h-4 w-4 mr-2" />
              <Trans>Google Play and App Store</Trans>
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              <Trans>My Apps</Trans>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              <Trans>Games, utilities, and tools I&apos;ve built for Android and iPhone, each one solving a real problem or scratching a creative itch.</Trans>
            </p>
          </div>
        </div>
      </section>

      {/* Apps Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {apps.map((app) => (
              <Card
                key={app.slug}
                className="group border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <AppIcon
                      name={app.name}
                      image={app.iconImage}
                      emoji={app.icon}
                      accentColor={app.accentColor}
                      size={64}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">
                          {app.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{app.name}</CardTitle>
                      <CardDescription className="text-sm font-medium mt-1" style={{ color: app.accentColor }}>
                        {app.tagline}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col flex-1">
                  <p className="text-muted-foreground text-sm mb-4 flex-1">{app.description}</p>

                  <div className="flex flex-wrap gap-1 mb-5">
                    {app.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="w-full">
                      <Link href={localePath(locale, `/app/${app.slug}`)}>
                        <Trans>Learn More</Trans> <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                    {app.url && (
                      <Button variant="outline" className="flex-1 in-[[data-store=apple]]:order-1" asChild>
                        <a href={app.url}target="_blank" rel="noopener noreferrer">
                          Google Play <ExternalLink className="h-4 w-4 ml-2" />
                        </a>
                      </Button>
                    )}
                    {app.appStoreUrl && (
                      <Button variant="outline" className="flex-1" asChild>
                        <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer">
                          App Store <ExternalLink className="h-4 w-4 ml-2" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-3xl text-center space-y-6">
          <h2 className="text-3xl font-bold"><Trans>Want to build something together?</Trans></h2>
          <p className="text-xl text-muted-foreground">
            <Trans>I take on mobile development projects, from idea to App Store launch.</Trans>
          </p>
          <Button size="lg" asChild>
            <Link href={localePath(locale, "/mobile")}>
              <Smartphone className="h-5 w-5 mr-2" />
              <Trans>View Mobile Services</Trans>
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
