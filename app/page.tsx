import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { JsonLd } from "@/components/seo/JsonLd";
import { profilePageSchema } from "@/lib/structured-data";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Portfolio />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [profilePageSchema()],
        }}
      />
    </>
  );
}
