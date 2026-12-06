"use client";

import MaterialDetail from "@/components/sections/MaterialDetail";
import { useLanguage } from "../../../src/context/LanguageContext";
import { translations } from "../../../src/translations";

export default function ColumnBoxesPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <MaterialDetail
      heroImage="/materials/column-boxes.png"
      info={t.materialDetails.columnBoxes}
      featuresTitle={t.materialFeaturesTitle}
      usesTitle={t.materialUsesTitle}
      images={[
        "/materials/column1.jpg",
        "/materials/column2.jpg",
        "/materials/column3.jpg",
      ]}
    />
  );
}