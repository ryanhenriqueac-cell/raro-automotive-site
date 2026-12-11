import { creditos } from "@/data/fotos";
import { criarMetadata } from "@/lib/metadata";
import { CabecalhoPagina } from "@/components/secoes/CabecalhoPagina";

export const metadata = criarMetadata(
  "Créditos das fotografias",
  "Autores e licenças das fotografias ilustrativas usadas no site da RARO Automotive.",
  "/creditos",
);

const urlLicenca = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/deed.pt-br",
  "Domínio público": "https://creativecommons.org/publicdomain/mark/1.0/deed.pt-br",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/deed.pt-br",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/deed.pt-br",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br",
};

export default function Creditos() {
  return (
    <>
      <CabecalhoPagina
        titulo="Créditos das fotografias"
        texto="Imagens ilustrativas do Wikimedia Commons e do Flickr, e vídeos do Mixkit. Não mostram serviços da RARO. As fotos foram recortadas e tiveram as cores ajustadas, e as versões editadas seguem a mesma licença da original."
      />
      <ul className="miolo secao">
        {creditos.map((c) => (
          <li key={c.fonte} className="border-b border-marinho/20 py-4">
            <a href={c.fonte} target="_blank" rel="noopener noreferrer" className="elo break-words">
              {c.titulo}
            </a>
            , de {c.autor},{" "}
            <a href={urlLicenca[c.licenca]} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-4">
              {c.licenca}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
