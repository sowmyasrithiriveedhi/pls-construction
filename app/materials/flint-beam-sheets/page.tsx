"use client";

import MaterialDetail from "@/components/sections/MaterialDetail";
import { useLanguage } from "../../../src/context/LanguageContext";
import { translations } from "../../../src/translations";

export default function FlintBeamSheetsPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <MaterialDetail
      heroImage="/materials/flint-beam-sheets.jpg"
      info={t.materialDetails.flintBeamSheets}
      featuresTitle={t.materialFeaturesTitle}
      usesTitle={t.materialUsesTitle}
      images={[
        "/materials/flint1.jpg",
        "/materials/flint2.jpg",
        "/materials/flint3.jpg",
      ]}
    />
  );
}