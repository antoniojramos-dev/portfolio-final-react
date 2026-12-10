# Portfólio | Antônio José Ramos Cunha

Meu portfólio profissional, feito com React e Vite.

**Site:** https://antoniojramos-dev.github.io/portfolio-final/

## Sobre

Estudante de Engenharia da Computação no CEUMA (São Luís, MA), com interesse em desenvolvimento front-end e UI/UX. O site reúne apresentação, competências, certificados, projetos e formas de contato.

## Tecnologias

- React 18
- Vite
- CSS puro, com modo escuro automático
- GitHub Pages e GitHub Actions para o deploy

## Como rodar no seu computador

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior.

```bash
git clone https://github.com/antoniojramos-dev/portfolio-final.git
cd portfolio-final
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173/portfolio-final/`).

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão final na pasta `dist` |
| `npm run preview` | Visualiza a versão final localmente |

## Estrutura

```
├── .github/workflows/deploy.yml   # Deploy automático
├── src/
│   ├── App.jsx                    # Conteúdo da página
│   ├── index.css                  # Estilos
│   └── main.jsx                   # Entrada do React
├── index.html
├── package.json
└── vite.config.js
```

## Deploy

O site é publicado automaticamente no GitHub Pages a cada commit na branch `main`. Em **Settings > Pages**, a opção **Source** deve estar em **GitHub Actions**.

Se o repositório for renomeado, atualize o campo `base` no `vite.config.js` com o novo nome.

## Contato

- E-mail: antoniojose040408@gmail.com
- LinkedIn: [Antônio José Ramos Cunha](https://www.linkedin.com/in/ant%C3%B4nio-jos%C3%A9-ramos-cunha-748ab63a8)
- GitHub: [@antoniojramos-dev](https://github.com/antoniojramos-dev)
