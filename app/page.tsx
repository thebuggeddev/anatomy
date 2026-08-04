import { AnatomyApp } from "./components/AnatomyApp";
import { LocaleProvider } from "./lib/i18n/context";

export default function Home() {
  return (
    <LocaleProvider>
      <AnatomyApp />
    </LocaleProvider>
  );
}
