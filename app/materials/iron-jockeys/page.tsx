"use client";

import MaterialDetail from "@/components/sections/MaterialDetail";
import { useLanguage } from "../../../src/context/LanguageContext";
import { translations } from "../../../src/translations";

export default function IronJockeysPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <MaterialDetail
      heroImage="/materials/iron-jockeys.jpg"
      info={t.materialDetails.ironJockeys}
      featuresTitle={t.materialFeaturesTitle}
      usesTitle={t.materialUsesTitle}
      images={[
        "/materials/iron1.jpg",
        "/materials/iron2.jpg",
        "/materials/iron3.jpg",
      ]}
    />
  );
}