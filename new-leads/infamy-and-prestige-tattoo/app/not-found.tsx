import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="section flex min-h-[70vh] flex-col items-start justify-center py-16 md:py-24">
      <p className="voice-label text-label text-ember">404</p>
      <h1 className="voice-label mt-3 text-[clamp(2.25rem,7vw,4rem)] leading-[0.95] text-cream">
        Page not found
      </h1>
      <p className="voice-body mt-4 max-w-xl text-[17px] leading-relaxed text-cream/70">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8">
        <Button href="/" variant="outline">
          Back to home
        </Button>
      </div>
    </div>
  );
}
