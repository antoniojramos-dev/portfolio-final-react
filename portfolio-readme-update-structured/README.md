# Portfólio — Antônio José Ramos Cunha

Portfólio pessoal de Antônio José Ramos Cunha, estudante de Engenharia da Computação na Universidade CEUMA, em São Luís (MA). O projeto apresenta sua trajetória, competências, certificações, projetos e formas de contato, com foco em UI/UX Design e desenvolvimento front-end.

O site foi construído como uma página única em português. A versão publicada usa fundo azul-claro, tipografia sans-serif, títulos de alto contraste e azul vibrante como cor de destaque. O layout funciona em desktop e mobile.

## Acesso

- **Deploy publicado:** [portfolio-final-react.vercel.app](https://portfolio-final-react.vercel.app/)
- **Repositório no GitHub:** [antoniojramos-dev/portifolio-final-react](https://github.com/antoniojramos-dev/portifolio-final-react)
- **Hospedagem:** o projeto está publicado na Vercel.
- **Deploy rápido na Vercel:** [importar este projeto na Vercel](https://vercel.com/new)
- **Deploy rápido na Netlify:** [importar este projeto na Netlify](https://app.netlify.com/start)

O link acima aponta para a mesma versão pública usada nas capturas deste README.

## Capturas de tela

### Desktop

![Portfólio publicado na Vercel em desktop — 1440 × 1100](docs/screenshots/portfolio-desktop.png)

### Mobile

![Portfólio publicado na Vercel em mobile — 390 × 844](docs/screenshots/portfolio-mobile.png)

## O que foi implementado

A página contém um hero com apresentação, localização e objetivo profissional. A seção Sobre explica a formação e a forma de trabalho. Competências e certificados reúnem os estudos e conhecimentos apresentados no portfólio.

Projetos apresenta o acesso aos repositórios do GitHub. A seção de Contato oferece e-mail, LinkedIn e GitHub, além do botão para copiar o endereço de e-mail. O menu superior leva às seções Sobre, Competências, Projetos e Contato.

O conteúdo é responsivo e adapta a disposição dos textos, botões e links para telas menores.

## Tecnologias utilizadas

- **React** para a composição da interface.
- **Vite** para o build da aplicação.
- **CSS responsivo** para adaptação entre desktop e mobile.
- **Bricolage Grotesque** e **IBM Plex Sans** para a tipografia da versão publicada.
- **Vercel** para hospedagem e deploy.

## Como rodar localmente

Pré-requisitos: Node.js 20 ou superior e pnpm 10.

```bash
git clone <URL-DO-REPOSITORIO>
cd portfolio
pnpm install
pnpm dev:static
```

Abra `http://localhost:3000` no navegador. Para validar a versão de produção:

```bash
pnpm check
pnpm build:static
python3 -m http.server 4173 --directory dist/public
```

Depois, acesse `http://localhost:4173`. O build final fica em `dist/public`.

O conteúdo editável está em [`client/src/data/content.ts`](client/src/data/content.ts). A identidade visual e os tokens de cor estão em [`client/src/index.css`](client/src/index.css).

## Deploy na Vercel

O arquivo [`vercel.json`](vercel.json) já define o comando de build, a pasta de saída e o fallback da SPA:

```json
{
  "buildCommand": "pnpm install --frozen-lockfile && pnpm build:static",
  "outputDirectory": "dist/public",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Na Vercel, importe o repositório, mantenha o framework como Vite e publique. A regra `rewrites` faz com que um acesso direto ou refresh continue entregando `index.html` em vez de retornar 404.

## Deploy na Netlify

O arquivo [`netlify.toml`](netlify.toml) configura o mesmo fluxo:

```toml
[build]
  command = "pnpm install --frozen-lockfile && pnpm build:static"
  publish = "dist/public"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

A regra também está duplicada em [`client/public/_redirects`](client/public/_redirects), para que o fallback continue disponível no artefato estático. Na Netlify, basta importar o repositório e manter o comando e a pasta definidos no arquivo.

## Testes executados

O check de TypeScript passou com `pnpm check`. O build de produção passou com `pnpm build:static` e gerou `dist/public`.

A versão compilada foi servida localmente e conferida em dois viewports: desktop de 1440 × 1100 e mobile de 390 × 844. Os testes verificaram o carregamento da página, os assets, a responsividade do cabeçalho, o menu mobile e a renderização dos botões de navegação.

O fallback foi configurado para qualquer caminho no servidor. Como o site é uma one-page, os links internos usam âncoras como `/#sobre`, `/#competencias` e `/#contato`. Assim, o refresh mantém a página e a rolagem retorna à seção escolhida.

## Reflexão

Ter um projeto documentado e publicado muda a forma como o trabalho é avaliado. O recrutador consegue sair da descrição do currículo e observar uma aplicação real, a organização do código e o cuidado com detalhes como responsividade, acessibilidade e tratamento de rotas. Um projeto online também mostra que a pessoa sabe levar uma ideia até uma entrega que pode ser acessada por outra pessoa.

O README costuma ser a primeira coisa que um recrutador lê porque ele reduz o tempo necessário para entender o repositório. Um bom README responde rapidamente o que foi construído, quais tecnologias foram usadas, como executar o projeto e onde ver o resultado. As capturas ajudam a formar uma impressão imediata, enquanto as instruções e a reflexão mostram organização e capacidade de comunicar decisões técnicas.

Documentar não é apenas explicar comandos. É deixar claro qual problema o projeto resolve, o que foi aprendido e como outra pessoa pode reproduzir a experiência. Esse cuidado transforma um código solto em evidência de trabalho profissional.

## Estrutura principal

```text
client/
  index.html          SEO, metadados e fontes
  public/             favicon, rotas, redirects e imagem Open Graph
  src/
    components/       seções e componentes reutilizáveis
    data/content.ts   conteúdo editável do portfólio
    pages/Home.tsx    composição da página
    index.css         tokens visuais e responsividade
docs/screenshots/     capturas desktop e mobile
netlify.toml          build e SPA fallback para Netlify
vercel.json           build e SPA fallback para Vercel
```

## Licença

Este projeto é pessoal e pode ser usado como referência de estudo. Adapte o conteúdo, os links e os dados de contato antes de publicar uma cópia própria.
