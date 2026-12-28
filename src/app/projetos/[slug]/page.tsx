import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { Video } from "@/components/ui/Video";
import { ProjectBlocks } from "@/components/content/ProjectBlocks";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { CTA } from "@/components/ui/CTA";
import { PageEvent } from "@/components/analytics/PageEvent";
import { JsonLd, creativeWorkJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { cn } from "@/lib/cn";
import { buildMetadata } from "@/lib/metadata";
import { getListedProjects, getProject, getPublishedProjects } from "@/content/projects";
import { getSolution } from "@/content/solutions";

/**
 * Only published projects get a route. An uncleared project has no page at all:
 * PRD 20 enforced by the router rather than by a conditional someone might
 * forget (TECHNICAL_ARCHITECTURE 6).
 *
 * The set of generated pages follows the content: publishing a project creates
 * its route, unpublishing removes it. No route file changes either way.
 */
export function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.seo?.title ?? project.title,
    description: project.seo?.description ?? project.summary,
    path: `/projetos/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const capability = project.solutions[0];
  const capabilityName = capability ? getSolution(capability)?.name : undefined;
  const gallery = project.gallery ?? [];
  const demoCount = gallery.length + (project.video ? 1 : 0);
  const others = getListedProjects().filter((p) => p.slug !== project.slug);

  return (
    <>
      <PageEvent name="project_view" props={{ slug: project.slug }} />
      <JsonLd data={creativeWorkJsonLd(project)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Projetos", path: "/projetos" },
          { name: project.title, path: `/projetos/${project.slug}` },
        ])}
      />
      {/* The page opens with the project and its problem, never with the stack. */}
      <section className="border-b border-rule pb-12 pt-10 md:pb-16 md:pt-14 lg:pb-20 lg:pt-16">
        <Container width="wide">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                {capabilityName ? <Badge>{capabilityName}</Badge> : null}
                <Badge>{project.category}</Badge>
              </div>
              <Heading level={1} size="display" className="mt-5">
                {project.title}
              </Heading>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="max-w-prose text-lg text-ink-secondary">{project.summary}</p>
            </div>
          </div>

          <div className="mt-10 lg:mt-12">
            {project.comparison ? (
              <CompareSlider comparison={project.comparison} />
            ) : project.coverImage.pending ? (
              <ImageSlot ratio="16 / 9" label={project.coverImage.brief ?? project.coverImage.alt} />
            ) : (
              <div className="relative aspect-[16/9] w-full border border-rule bg-ground-subtle">
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 85vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      <div className="pxto-interval pb-14 md:pb-16 lg:pb-20">
        <ProjectBlocks project={project} />
      </div>

      {demoCount > 0 ? (
        <section aria-labelledby="galeria" className="pb-14 md:pb-16 lg:pb-20">
          <Container width="wide">
            <Heading level={2} size="sub" id="galeria">
              Demonstração
            </Heading>
            <div className={cn(
                "mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2",
                demoCount > 2 && "lg:grid-cols-3",
              )}>
              {gallery.map((img) => (
                <figure key={img.src}>
                  {/* Natural proportion: cropping a before and after pair would cut one side. */}
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full border border-rule bg-ground-subtle"
                  />
                  <figcaption className="mt-3 text-xs text-ink-secondary">{img.alt}</figcaption>
                </figure>
              ))}
              {project.video ? (
                <figure>
                  <Video video={project.video} />
                  <figcaption className="mt-3 text-xs text-ink-secondary">
                    {project.video.description}
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      {others.length > 0 ? (
        <section aria-labelledby="outros" className="pb-14 md:pb-16 lg:pb-20">
          <Container width="wide">
            <Heading level={2} size="sub" id="outros">
              Outros projetos
            </Heading>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
              {others.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTA
        headingId="cta-projeto"
        heading="Tem uma ideia que precisa virar produto?"
        body="Descreva o problema que ela resolve. O resto é conversa."
        label="Quero conversar sobre meu projeto"
      />
    </>
  );
}
