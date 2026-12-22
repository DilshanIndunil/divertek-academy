import type { Metadata } from "next";
import { COOKIE_SECTIONS } from "@/data/legal";
import { LegalPageView } from "@/components/LegalPageView";

export const metadata: Metadata = {
  title: "Cookies Policy — DIVERTEK Academy",
  description:
    "How DIVERTEK Solutions & Academy uses cookies to improve site performance, security, and personalization.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPageView
      breadcrumb="Home / Cookies Policy"
      title="Our Cookies Policy."
      intro="Our Cookies Policy outlines how we use cookies and similar technologies to keep our website fast, secure, and tailored to your needs."
      leadParagraph="At DIVERTEK Solutions & Academy, we use cookies to improve site performance, personalize your experience, and keep our services secure. This policy explains how cookies work, how we use them, and the choices available to you. By continuing to use our website, you consent to the use of cookies in accordance with this policy."
      sections={COOKIE_SECTIONS}
    />
  );
}
