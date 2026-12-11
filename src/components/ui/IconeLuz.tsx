import type { IdLuz } from "@/data/luzes";

const desenhos: Record<IdLuz, React.ReactNode> = {
  motor: <path d="M12 19h5l4-4h12l3 5h4v-2h4v14h-4v-2h-3l-4 5H18l-6-6zM22 15v-4M17 11h11M12 25H7M7 20v10" />,
  bateria: <path d="M6 16h36v22H6zM12 16v-5h6v5M30 16v-5h6v5M12 26h7M29 26h7M32.5 22.5v7" />,
  oleo: (
    <>
      <path d="M14 21h17l8-4 3 3-11 14H14zM14 26l-6-2-3-6 4-1 5 4M19 21v-5M16 16h7" />
      <path d="M43 27c2 3 2 5 0 5s-2-2 0-5z" fill="currentColor" strokeWidth="1" />
    </>
  ),
  temperatura: <path d="M22 9a2 2 0 0 1 4 0v15a5 5 0 1 1-4 0zM26 12h6M26 18h6M5 39c3-3 6-3 9 0s7 3 10 0 7-3 10 0 6 3 9 0" />,
  freio: (
    <>
      <circle cx="24" cy="24" r="12" />
      <path d="M24 17v9M24 30.4v.2M9 12a19 19 0 0 0 0 24M39 12a19 19 0 0 1 0 24" />
    </>
  ),
  abs: (
    <>
      <circle cx="24" cy="24" r="13" />
      <path d="M8 12a20 20 0 0 0 0 24M40 12a20 20 0 0 1 0 24" />
      <text x="24" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor" stroke="none">
        ABS
      </text>
    </>
  ),
};

export function IconeLuz({ id, size = 48 }: { id: IdLuz; size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {desenhos[id]}
    </svg>
  );
}
