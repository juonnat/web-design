import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";

export const metadata: Metadata = {
  title: "Our Work | ClearView Pressure Washing",
  description: "Recent soft washing, driveway, roof, deck, and gutter jobs around Allentown, Bethlehem, Easton, Emmaus, and Whitehall.",
};

export default function WorkPage() {
  return (
    <div className="pt-24 md:pt-28">
      <Portfolio />
    </div>
  );
}
