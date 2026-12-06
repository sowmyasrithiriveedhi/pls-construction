import { Check } from "lucide-react";
import type { MaterialInfo } from "@/src/translations";

interface MaterialDetailProps {
  heroImage: string;
  info: MaterialInfo;
  featuresTitle: string;
  usesTitle: string;
  images: string[];
}

/** Shared layout for material detail pages with uniformly sized photos and editorial product info. */
export default function MaterialDetail({
  heroImage,
  info,
  featuresTitle,
  usesTitle,
  images,
}: MaterialDetailProps) {
  return (
    <>
      <section className="relative h-[60vh] w-full">
        <img
          src={heroImage}
          alt={info.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white text-center px-6">
            {info.title}
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-14">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-gray-200 text-lg leading-relaxed">
              {info.description}
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              {info.overview}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {images.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`${info.title} ${index + 1}`}
                className="rounded-lg shadow-lg w-full h-[250px] object-cover hover:scale-110 transition duration-300"
              />
            ))}
          </div>

          <div className="max-w-4xl mx-auto space-y-10 pt-8 border-t border-gray-800">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white tracking-wide">
                {featuresTitle}
              </h2>
              <ul className="space-y-3 text-gray-200 text-lg leading-relaxed">
                {info.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-8 border-t border-gray-800">
              <h2 className="text-2xl font-bold text-white tracking-wide">
                {usesTitle}
              </h2>
              <div className="flex flex-wrap gap-3">
                {info.uses.map((use) => (
                  <span
                    key={use}
                    className="px-4 py-2 rounded-full bg-white/5 border border-gray-700/80 text-gray-200 text-base"
                  >
                    {use}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
