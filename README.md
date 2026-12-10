# Joyce Cristina — Psicóloga e Psicanalista

Site institucional e landing page de Joyce Cristina, Psicóloga e Psicanalista, **CRP 06/177031** e **Cédula OPP 32672**.

O site apresenta informações sobre atendimento psicológico presencial em Viana do Castelo, no Norte de Portugal, e atendimento online em português. A comunicação é informativa e procura respeitar as diretrizes éticas profissionais do CFP (Brasil) e da OPP (Portugal), sem promessas de cura ou resultados e sem apelos comerciais agressivos.

**Site publicado:** [oprogramadorversatil.github.io/Site_Joyce_Cristina_Psiqanalista](https://oprogramadorversatil.github.io/Site_Joyce_Cristina_Psiqanalista/)

## Tecnologias e estrutura

Projeto estático, sem frameworks externos, dependências ou etapa de build:

```text
.
├── index.html
├── style.css
├── script.js
└── assets/
    ├── joyce_logo.jpeg
    ├── joyce_perfil.jpeg
    └── joyce_podcast.jpeg
```

- **`index.html`** — estrutura semântica, conteúdo, metadados para mecanismos de busca, dados estruturados JSON-LD, navegação e avisos.
- **`style.css`** — identidade visual editorial, variáveis de cor, tipografia serifada e sans-serif, layouts com Flexbox e Grid, responsividade mobile-first e estados de foco.
- **`script.js`** — navegação entre vistas, busca e filtros de artigos, diálogos, perguntas frequentes e aviso de privacidade.
- **`assets/`** — logotipo, fotografia de perfil e imagem da participação em podcast. As imagens têm descrições alternativas e fallbacks discretos caso não carreguem.

## Funcionalidades

- **Página principal:** apresenta o atendimento clínico, modalidades, percurso profissional, perguntas frequentes e informações de contato.
- **WhatsApp:** links diretos para o número oficial **+351 927 273 458**, com mensagens iniciais apropriadas ao contexto do contato.
- **Formação e escritos:** a rota `#formacao-e-escritos` abre uma vista interna com histórico do navegador, percurso acadêmico, destaques de atuação e orientação e interlocução profissional.
- **Busca e filtros:** os textos podem ser pesquisados e filtrados pelas categorias “Todos”, “Psicanálise”, “Vida no Exterior”, “Relacionamentos” e “Subjetividade”.
- **Substack:** inclui o artigo “Por que evitamos a vida?” e um link para o perfil completo: [substack.com/@psijoycecristina](https://substack.com/@psijoycecristina).
- **Acessibilidade:** inclui link para saltar ao conteúdo, navegação móvel com estado expandido, foco visível, textos alternativos e suporte à preferência por movimento reduzido.

## Hospedagem e manutenção

O site já está publicado no **GitHub Pages**, a partir da branch `main`, na pasta raiz do repositório. Não é necessário usar Netlify. Depois de enviar alterações para `main`, o GitHub Pages atualiza a publicação conforme a configuração de deploy do repositório.

Para registrar e publicar atualizações:

```bash
git status
git add index.html style.css script.js README.md
git commit -m "Atualiza conteúdo do site"
git push origin main
```

Inclua no `git add` os ficheiros de `assets/` quando também forem alterados. Após o push, confira o site publicado e os recursos atualizados.

### Domínio próprio e Google Ads

O endereço atual é o subdomínio `github.io`. Para usar um domínio `.com` no futuro, será necessário configurá-lo como domínio personalizado nas definições do GitHub Pages e ajustar os registos DNS no fornecedor do domínio. O domínio próprio não está configurado neste projeto.

O site não tem integração com Google Ads nem ferramentas de rastreamento de campanhas. Uma eventual campanha deve ser configurada separadamente e revista para manter a comunicação compatível com as diretrizes éticas profissionais. Caso sejam adicionadas ferramentas de publicidade ou análise, atualize também a política e o mecanismo de consentimento de privacidade.

## Avisos éticos, emergência e privacidade

O conteúdo do site é informativo e não substitui atendimento psicológico, avaliação profissional ou serviços de emergência. Em Portugal, em caso de emergência, contacte o **112**; para informações de saúde, o **SNS 24: 808 24 24 24**. No Brasil, o **CVV atende pelo 188**. Noutros países, procure os serviços locais de emergência.

O site apresenta um aviso de privacidade e permite guardar a escolha do visitante no armazenamento local (`localStorage`) do navegador. O projeto não utiliza cookies de publicidade nem rastreamento. Ao abrir links externos do WhatsApp ou do Substack, aplicam-se também as políticas dos respetivos serviços.
