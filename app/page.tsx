import { LanguageDocumentSync } from "./lib/i18n";
import { AnatomyApp } from "./components/AnatomyApp";

export default function Home() {
  return (
    <>
      <LanguageDocumentSync />
      <AnatomyApp />
    </>
  );
}
