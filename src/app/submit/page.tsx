import { SiteHeader } from "@/components/site-header";
import { SubmitForm } from "@/components/submit-form";

export default function SubmitPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-16">
        <SubmitForm />
      </main>
    </>
  );
}
