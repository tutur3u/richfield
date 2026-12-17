import { BrandLogo } from "@/app/_components/brand/brand-logo";

/** The Richfield logo for admin surfaces, correct in light and dark themes. */
export function AdminLogo() {
  return (
    <>
      <span className="admin-logo-light inline-flex rounded-md p-2">
        <BrandLogo name="richfieldGold" className="h-8 w-auto" />
      </span>
      <span className="admin-logo-dark rounded-md bg-brand-blue p-2">
        <BrandLogo name="richfieldWhite" className="h-8 w-auto" />
      </span>
    </>
  );
}
