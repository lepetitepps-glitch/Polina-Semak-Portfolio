import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { RfiSection } from "@/components/RfiSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell me about your studio and your website. The form takes about a minute.",
};

export default function Contact() {
  return (
    <>
      <PageHead
        sheet="A-05"
        caption="Contact"
        title="Contact"
        intro="Tell me about your studio and your website. The form takes about a minute."
        total="02"
      />
      <RfiSection num="02" sheet="A-05 · 02/02" variant="contact" />
    </>
  );
}
