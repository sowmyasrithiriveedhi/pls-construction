"use client";

import MaterialDetail from "@/components/sections/MaterialDetail";
import { useLanguage } from "../../../src/context/LanguageContext";
import { translations } from "../../../src/translations";

export default function CuttingMachinePage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <MaterialDetail
      heroImage="/materials/cutting-machine.jpg"
      info={t.materialDetails.cuttingMachine}
      featuresTitle={t.materialFeaturesTitle}
      usesTitle={t.materialUsesTitle}
      images={[
        "/materials/cutting1.jpg",
        "/materials/cutting2.jpg",
        "/materials/cutting3.jpg",
      ]}
    />
  );
}