import { ArrowLeftIcon } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center">
      <h1 className="text-9xl font-light text-muted-foreground">404</h1>
      <p className="mt-4 text-muted-foreground">Página no encontrada</p>
      <Link
        href="/"
        className=" group mt-8 flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
      >
        <ArrowLeftIcon className="size-4 group-hover:-translate-x-1 transition-transform" /> Volver al inicio
      </Link>
    </div>
  );
}
