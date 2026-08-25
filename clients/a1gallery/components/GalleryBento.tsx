import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";

const pieces = [
  { label: "Geometric eye / shield piece", aspect: "aspect-[4/5]", span: "" },
  { label: "Neo-traditional floral hip piece", aspect: "aspect-square", span: "md:row-span-2" },
  { label: "Kraken ship sleeve", aspect: "aspect-[4/5]", span: "" },
  { label: "Artist inking detail", aspect: "aspect-square", span: "" },
  { label: "Floral sleeve in sunlight", aspect: "aspect-[4/5]", span: "" },
  { label: "Healed traditional calf piece", aspect: "aspect-square", span: "" },
];

export default function GalleryBento() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {pieces.map((piece, i) => (
        <Reveal key={piece.label} delay={i * 0.06} className={piece.span}>
          <PlaceholderImage label={piece.label} aspect={piece.aspect} className="h-full" />
        </Reveal>
      ))}
    </div>
  );
}
