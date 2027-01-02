import type { Metadata } from "next";

import { TextSection } from "@/components/molecules";
import { PageTemplate } from "@/components/templates";
import { CONTACT_EMAIL } from "@/lib/contact";
import { routes } from "@/lib/routes";

/** Troque sempre que o texto mudar. */
const UPDATED_AT = "2 de janeiro de 2027";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Quais dados o Guia Sim Racing usa, para quê, e o que acontece quando você abre um vídeo ou vai para uma loja.",
  alternates: { canonical: routes.privacy },
};

// O texto descreve o que o site faz hoje. Se entrar medição de visitas, anúncio, formulário, newsletter
// ou login, atualize esta página junto.
export default function PrivacyPage() {
  return (
    <PageTemplate title="Política de Privacidade" summary={`Atualizada em ${UPDATED_AT}.`}>
      <TextSection title="Em resumo">
        <ul>
          <li>Você não precisa de cadastro para usar o site, e não pedimos nome, e-mail, telefone nem dados de pagamento.</li>
          <li>Não usamos ferramentas de medição de visitas nem de publicidade.</li>
          <li>Não vendemos dados de quem visita o site.</li>
        </ul>
      </TextSection>

      <TextSection title="Quais dados são usados">
        <p>
          <strong>Registros de acesso.</strong> Como em qualquer site, o servidor recebe dados técnicos quando você abre uma página: endereço
          IP, data e hora, página acessada e tipo de navegador. Eles servem para o site funcionar, para corrigir falhas e para proteger contra
          abusos, com base no nosso legítimo interesse, e ficam guardados só pelo tempo necessário para isso ou exigido por lei.
        </p>
        <p>
          <strong>Tema claro ou escuro.</strong> Sua escolha fica salva no seu próprio navegador e não é enviada para nós. Para apagar, limpe
          os dados do site no navegador.
        </p>
        <p>
          <strong>Buscas e filtros.</strong> O que você procura vai no endereço da página e por isso pode aparecer nos registros de acesso. Não
          usamos isso para identificar você.
        </p>
      </TextSection>

      <TextSection title="Vídeos do YouTube">
        <p>
          Alguns reviews, comparações e setups têm vídeos do YouTube, no modo de privacidade aprimorada. Quando o vídeo carrega na página, o YouTube
          recebe dados técnicos, como o seu endereço IP. Se você der play, ele pode guardar mais informações, inclusive em cookies, conforme a{" "}
          <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener">
            Política de Privacidade do Google
          </a>
          .
        </p>
      </TextSection>

      <TextSection title="Links para lojas">
        <p>
          Alguns links são de afiliado. Ao clicar, você vai para o site da loja, que pode usar cookies para saber que a visita veio daqui e nos
          pagar comissão. A partir daí vale a política de privacidade da loja. Não recebemos seus dados de pagamento nem de entrega.
        </p>
      </TextSection>

      <TextSection title="Com quem os dados são compartilhados">
        <p>
          Os registros de acesso podem passar pela empresa que hospeda o site, que os usa só para prestar esse serviço e pode manter servidores
          fora do Brasil. Também podemos entregar dados quando a lei ou uma ordem judicial exigir.
        </p>
      </TextSection>

      <TextSection title="Seus direitos">
        <p>
          A Lei Geral de Proteção de Dados (LGPD) garante a você, entre outros direitos, saber se tratamos dados seus, acessar, corrigir e pedir
          a exclusão deles, e se opor ao uso. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
        {CONTACT_EMAIL && (
          <p>
            Para fazer um pedido ou tirar uma dúvida, escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        )}
      </TextSection>

      <TextSection title="Mudanças nesta política">
        <p>Se o site passar a usar outros dados, esta página será atualizada, com a nova data no topo.</p>
      </TextSection>
    </PageTemplate>
  );
}
