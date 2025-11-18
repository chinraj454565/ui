import { PageClient } from "@/api/clients/PageKyClient";
import { RedirectionClient } from "@/api/clients/RedirectionKyClient";
import ShadowDOMComponent from "@/modules/common/components/shadow-component";
import { wsrvLoader } from "@/modules/core/lib/image-loader";
import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

export const generateStaticParams = async () => {
  try {
    const client = new PageClient();
    const pages = await client.all();
    return pages.data?.map((page) => ({ handle: page.handle })) ?? [];
  } catch (err) {
    console.warn(
      "generateStaticParams: failed to fetch pages, skipping pre-render",
      err
    );
    return [];
  }
};

export const generateMetadata = async ({
  params,
}: {
  params: { handle: string };
}): Promise<Metadata> => {
  const client = new PageClient();
  const page = await client.one(params.handle);
  return {
    title: page.data?.title,
    description: page.data?.metaDescription,
    keywords: page.data?.metaKeywords,
    robots: page.data?.metaRobots,
    openGraph: {
      title: page.data?.metaTitle ?? page.data?.title,
      description: page.data?.metaDescription ?? "",
      images: page.data?.ogImage
        ? "https://" +
          wsrvLoader({
            src: process.env.NEXT_PUBLIC_ASSETS_URL + "/" + page.data.ogImage,
            width: 1200,
            height: 630,
          })
        : undefined,
      type:
        (page?.data?.ogType as "website" | "article" | undefined) ?? "website",
      siteName: "BeautyBarn",
    },
    twitter: {
      title: page.data?.metaTitle ?? page.data?.title,
      description: page.data?.metaDescription ?? "",
      images: page.data?.ogImage
        ? "https://" +
          wsrvLoader({
            src: process.env.NEXT_PUBLIC_ASSETS_URL + "/" + page.data.ogImage,
            width: 1200,
            height: 630,
          })
        : undefined,
      site: "https://www.beautybarn.in",
      creator: "@beautybarn",
    },
  };
};

export default async function Page({ params }: { params: { handle: string } }) {
  const client = new PageClient();
  const page = await client.one(params.handle);
  if (page.statusCode === 404) {
    // Try to find a redirection rule for this path
    const redirectClient = new RedirectionClient();
    const redirectRule = await redirectClient.getByPath(`/${params.handle}`);

    // Check if we have a valid redirection response
    if (redirectRule?.data?.redirectTo) {
      const { redirectTo } = redirectRule.data;
      const currentPath = `/${params.handle}`;

      // Only redirect if target is different from current path
      if (
        redirectTo &&
        redirectTo !== currentPath &&
        redirectTo !== params.handle
      ) {
        // Normalize the target URL
        const normalizedTarget =
          redirectTo.startsWith("/") || redirectTo.startsWith("http")
            ? redirectTo
            : `/${redirectTo}`;

        // Next.js redirect() works for both internal and external URLs
        // It will automatically handle the redirect appropriately
        redirect(normalizedTarget);
      }
    }

    // No valid redirect found, show 404
    return notFound();
  }

  const pageData = page?.data;

  return (
    <>
      {pageData?.template === "html" ? (
        <div className="">
          <ShadowDOMComponent
            htmlContent={pageData?.content ?? ""}
            type="html"
          />
        </div>
      ) : (
        <article className="max-w-7xl mx-auto py-10 px-4">
          <div className="prose max-w-none">
            <ShadowDOMComponent
              htmlContent={pageData?.content ?? ""}
              type="markdown"
            />
          </div>
        </article>
      )}

      {pageData?.schema && pageData?.schema !== "{}" && (
        <script
          dangerouslySetInnerHTML={{ __html: pageData.schema }}
          type="application/ld+json"
        />
      )}
    </>
  );
}
