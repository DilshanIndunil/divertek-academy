import { PageHeader } from "@/components/PageHeader";
import { EditorialButton } from "@/components/EditorialButton";

export default function NotFound() {
  return (
    <div className="bg-[var(--paper)] min-h-[75svh] flex flex-col justify-center">
      <PageHeader
        eyebrow="Error 404"
        title="Page not found."
        lead="The page you’re looking for may have been moved or doesn’t exist. Let’s bring you back to DIVERTEK Academy."
      />
      <div className="container-editorial pb-28">
        <div className="flex flex-wrap gap-3">
          <EditorialButton href="/" variant="primary">
            Back to homepage
          </EditorialButton>
          <EditorialButton href="/programs" variant="ghost">
            Explore programs
          </EditorialButton>
        </div>
      </div>
    </div>
  );
}
