import { LanguageProvider } from "./lib/i18n";
import { AnatomyApp } from "./components/AnatomyApp";

export default function Home() {
  return (
    <LanguageProvider>
      <AnatomyApp />
    </LanguageProvider>
  );
}
