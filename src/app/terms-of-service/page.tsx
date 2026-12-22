import type { Metadata } from "next";
import { TERMS_SECTIONS } from "@/data/legal";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = {
  title: "Terms of Service — DIVERTEK Academy",
  description:
    "Terms of Service governing DIVERTEK Solutions & Academy IT services, training programs, and career support.",
};

export default function TermsPage() {
  return (
    <LegalPageView
      breadcrumb="Home / Terms of Service"
      title="Our Terms of Service."
      intro="These Terms of Service explain the conditions for using DIVERTEK Solutions & Academy services, programs, and online resources."
      leadParagraph="Welcome to DIVERTEK Solutions & Academy. By using our website, services, or programs, you agree to these Terms of Service. If you do not agree, please refrain from using our services."
      sections={TERMS_SECTIONS}
    />
  );
}
