"use client";

import MaterialDetail from "@/components/sections/MaterialDetail";
import { useLanguage } from "../../../src/context/LanguageContext";
import { translations } from "../../../src/translations";

export default function SidewallSheetsPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <MaterialDetail
      heroImage="/materials/sidewall-sheets.jpg"
      info={t.materialDetails.sidewallSheets}
      featuresTitle={t.materialFeaturesTitle}
      usesTitle={t.materialUsesTitle}
      images={[
        "/materials/sidewall1.jpg",
        "/materials/sidewall2.jpg",
        "/materials/sidewall3.jpg",
      ]}
    />
  );
}