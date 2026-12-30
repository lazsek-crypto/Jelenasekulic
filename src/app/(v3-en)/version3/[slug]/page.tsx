import { projectMetadata, projectParams, V3Project } from "@/components/version3/project";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: Props) {
  return projectMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <V3Project locale="en" slug={(await params).slug} />;
}
