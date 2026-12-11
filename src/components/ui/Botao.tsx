import Link from "next/link";

interface Props {
  href: string;
  children: React.ReactNode;
  variante?: "laranja" | "marinho" | "contorno";
  className?: string;
}

export function Botao({ href, children, variante = "laranja", className = "" }: Props) {
  const classe = `btn btn-${variante} ${className}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classe}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classe}>
      {children}
    </Link>
  );
}
