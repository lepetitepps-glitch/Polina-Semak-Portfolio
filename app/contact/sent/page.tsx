import type { Metadata } from "next";
import { RfiSection } from "@/components/RfiSection";

export const metadata: Metadata = {
  title: "Request received",
  robots: { index: false },
};

/** The "after sending" frame on its own address, so it can be reviewed without sending. */
export default function Sent() {
  return <RfiSection num="02" sheet="A-05 · 02/02" variant="contact" sent />;
}
