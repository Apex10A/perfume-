import { brand } from "@/config/brand";

/** Minimal footer for now; hours, delivery and WhatsApp details arrive in Step 7. */
export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col gap-2 text-sm text-cream-muted md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {brand.name}
        </p>
        <p>{brand.footerNote}</p>
      </div>
    </footer>
  );
}
