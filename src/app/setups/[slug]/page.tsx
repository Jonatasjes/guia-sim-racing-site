import { CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { Container, JsonLd, Skeleton, Tag } from "@/components/atoms";
import { Breadcrumb, Section, StatePanel, YouTubeEmbed } from "@/components/molecules";
import { SetupItems } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { formatList } from "@/lib/format";
import { PLATFORM_LABELS } from "@/lib/products/spec-labels";
import { routes } from "@/lib/routes";
import { getSetup } from "@/lib/setups/queries";
import { breadcrumbData } from "@/lib/structured-data";

type Props = PageProps<"/setups/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const setup = await getSetup(slug);
  if (setup === "not-found") return { title: "Setup não encontrado", robots: { index: false } };
  if (!setup) return {};

  const { title } = setup;
  const description = setup.summary ?? `${formatList(setup.items.map((item) => item.name))}: onde comprar e quanto custa no total.`;
  const images = setup.items.flatMap((item) => item.imageUrl ?? []).slice(0, 1);
  const url = routes.setup(setup.slug);

  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, ...(images.length > 0 && { images }) } };
}

export default function SetupPage({ params }: Props) {
  return (
    <Suspense fallback={<SetupSkeleton />}>
      <Setup params={params} />
    </Suspense>
  );
}

async function Setup({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const setup = await getSetup(slug);
  if (setup === "not-found") notFound();

  if (!setup) {
    return (
      <Container className="py-16">
        <StatePanel
          icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
          title="Não foi possível carregar o setup"
          description="Tente de novo em alguns minutos."
        />
      </Container>
    );
  }

  const links = [{ href: routes.setups, label: "Setups" }];

  return (
    <PageTemplate
      breadcrumb={
        <>
          <JsonLd data={breadcrumbData([...links, { href: routes.setup(setup.slug), label: setup.title }])} />
          <Breadcrumb links={links} current={setup.title} />
        </>
      }
      title={setup.title}
      summary={
        <>
          {setup.summary && <p>{setup.summary}</p>}
          <ul aria-label="Funciona em" className="mt-3 flex flex-wrap gap-2">
            {setup.platforms.map((platform) => (
              <li key={platform} className="flex">
                <Tag tone="neutral">{PLATFORM_LABELS[platform]}</Tag>
              </li>
            ))}
          </ul>
        </>
      }
    >
      <SetupItems setup={setup} />
      {(setup.html || setup.videoId) && (
        <Section id="por-que" title={setup.html ? "Por que este setup" : "Vídeo do setup"}>
          <div className={setup.html && setup.videoId ? "grid gap-x-10 gap-y-5 lg:grid-cols-2" : "max-w-3xl"}>
            {/* HTML já limpo no servidor (toReviewHtml): só as marcações do editor. */}
            {setup.html && <div className="rich-text min-w-0" dangerouslySetInnerHTML={{ __html: setup.html }} />}
            {setup.videoId && (
              // O vídeo acompanha a leitura do texto. No celular, ele vem antes.
              <div className="min-w-0 max-lg:order-first lg:sticky lg:top-22 lg:self-start">
                <YouTubeEmbed videoId={setup.videoId} title={`Setup: ${setup.title}`} />
              </div>
            )}
          </div>
        </Section>
      )}
    </PageTemplate>
  );
}

function SetupSkeleton() {
  return (
    <Container className="pb-16 pt-4">
      <div role="status" aria-label="Carregando o setup">
        <Skeleton className="h-11 w-64 max-w-full rounded-lg" />
        <Skeleton className="mb-6 mt-3 h-24 w-full max-w-3xl rounded-lg" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-52 rounded-xl" />
        </div>
      </div>
    </Container>
  );
}
