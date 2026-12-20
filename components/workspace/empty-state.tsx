import { ButtonLink } from "@/components/ui/button";

export function EmptyState({
  title,
  copy,
  href,
  action,
}: {
  title: string;
  copy: string;
  href: string;
  action: string;
}) {
  return (
    <div className="rounded-[14px] border border-dashed border-line bg-white px-6 py-12 text-center">
      <h2 className="text-2xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-steel">{copy}</p>
      <div className="mt-6">
        <ButtonLink href={href}>{action}</ButtonLink>
      </div>
    </div>
  );
}
