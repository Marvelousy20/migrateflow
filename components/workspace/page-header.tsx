import type { ReactNode } from "react";

export function PageHeader({
  kicker,
  title,
  copy,
  action,
}: {
  kicker: string;
  title: string;
  copy?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="kicker">{kicker}</p>
        <h1 className="mt-2 text-3xl">{title}</h1>
        {copy ? <p className="mt-2 max-w-2xl text-steel">{copy}</p> : null}
      </div>
      {action}
    </div>
  );
}
