import { LanguageDocumentSync } from "./lib/i18n";
import { organById, type OrganId } from "./lib/anatomy-data";
import { AnatomyApp, type AnatomyModal } from "./components/AnatomyApp";

const VALID_MODALS: AnatomyModal[] = ["lesson", "quiz", "profile", "notes"];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ organ?: string; modal?: string }>;
}) {
  const params = await searchParams;
  const initialOrgan = (params.organ && organById[params.organ as OrganId] ? params.organ : undefined) as
    | OrganId
    | undefined;
  const initialModal = (VALID_MODALS.includes(params.modal as AnatomyModal) ? params.modal : undefined) as
    | AnatomyModal
    | undefined;

  return (
    <>
      <LanguageDocumentSync />
      {/* key remounts the app when deep-link params change */}
      <AnatomyApp
        key={`${params.organ ?? ""}:${params.modal ?? ""}`}
        initialOrgan={initialOrgan}
        initialModal={initialModal}
      />
    </>
  );
}
