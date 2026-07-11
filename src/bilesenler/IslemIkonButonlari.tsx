import type { ButtonHTMLAttributes } from "react";

interface IkonButonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  etiket: string;
  renkSinifi: string;
  children: React.ReactNode;
}

function IkonButon({
  etiket,
  renkSinifi,
  className,
  children,
  ...props
}: IkonButonProps) {
  return (
    <button
      type="button"
      title={etiket}
      aria-label={etiket}
      className={`ikon-islem-buton inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition hover:bg-white/10 ${renkSinifi} ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
}

function DuzenleIkon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  );
}

function SilIkon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

function IptalIkon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function DuzenleIkonButon({
  etiket = "Düzenle",
  className,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  etiket?: string;
}) {
  return (
    <IkonButon
      etiket={etiket}
      renkSinifi="text-sky-300 hover:border-sky-400/30 hover:bg-sky-500/15 hover:text-sky-200"
      className={className}
      {...props}
    >
      <DuzenleIkon />
    </IkonButon>
  );
}

export function SilIkonButon({
  etiket = "Sil",
  className,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  etiket?: string;
}) {
  return (
    <IkonButon
      etiket={etiket}
      renkSinifi="text-red-400 hover:border-red-400/30 hover:bg-red-500/15 hover:text-red-300"
      className={className}
      {...props}
    >
      <SilIkon />
    </IkonButon>
  );
}

export function IptalIkonButon({
  etiket = "İptal",
  className,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  etiket?: string;
}) {
  return (
    <IkonButon
      etiket={etiket}
      renkSinifi="text-slate-400 hover:border-white/20 hover:bg-white/10 hover:text-slate-200"
      className={className}
      {...props}
    >
      <IptalIkon />
    </IkonButon>
  );
}
