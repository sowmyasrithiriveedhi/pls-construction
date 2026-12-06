"use client";

import MaterialDetail from "@/components/sections/MaterialDetail";
import { useLanguage } from "../../../src/context/LanguageContext";
import { translations } from "../../../src/translations";

export default function SlabSheetsPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <MaterialDetail
      heroImage="/materials/slab-sheets.jpg"
      info={t.materialDetails.slabSheets}
      featuresTitle={t.materialFeaturesTitle}
      usesTitle={t.materialUsesTitle}
      images={[
        "/materials/slab1.jpg",
        "/materials/slab2.jpg",
        "/materials/slab3.jpg",
      ]}
    />
  );
}