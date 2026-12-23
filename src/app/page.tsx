import { PortfolioPage } from "@/components/portfolio/PortfolioPage";
import { LanguageProvider } from "@/lib/i18n";

export default function HomePage() {
  return (
    <LanguageProvider>
      <PortfolioPage />
    </LanguageProvider>
  );
}
