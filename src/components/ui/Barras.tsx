/** As três barras da logo. Assinatura gráfica: usar com parcimônia. */
export function Barras({ className = "" }: { className?: string }) {
  return (
    <span className={`barras ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
