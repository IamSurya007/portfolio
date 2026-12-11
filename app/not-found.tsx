import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[70vh] items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="text-gold font-serif text-[9rem] leading-[0.85] tracking-[-0.03em] md:text-[14rem]">404</h1>
        <h2 className="mt-6 font-serif text-4xl md:text-5xl">This page took a wrong turn.</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button asChild variant="gold" size="lg" className="mt-10">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back home
          </Link>
        </Button>
      </div>
    </div>
  );
}
