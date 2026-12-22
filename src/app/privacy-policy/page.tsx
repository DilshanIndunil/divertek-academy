import type { Metadata } from "next";
import { PRIVACY_SECTIONS } from "@/data/legal";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = {
  title: "Privacy Policy — DIVERTEK Academy",
  description:
    "Learn how DIVERTEK Solutions & Academy collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPageView
      breadcrumb="Home / Privacy Policy"
      title="Our Privacy Policy."
      intro="At DIVERTEK, we respect your privacy and are committed to protecting the personal information you share with us."
      leadParagraph="This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or engage with DIVERTEK Solutions & Academy."
      sections={PRIVACY_SECTIONS}
    />
  );
}
