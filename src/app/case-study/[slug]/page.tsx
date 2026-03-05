import { notFound } from "next/navigation";
import { getCaseStudy, caseStudies } from "../../data/caseStudies";
import { CaseStudyPage } from "../../components/CaseStudyPage";

export async function generateStaticParams() {
    return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    if (!study) return {};
    return {
        title: `${study.company} Case Study — FlexLab`,
        description: study.tagline,
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    if (!study) notFound();
    return <CaseStudyPage study={study!} />;
}

