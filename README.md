# Site do SBL — Sistema de Bot para Leiloeiros

Site estático de apresentação e portfólio do projeto
[bot-leilao-telegram](https://github.com/danielambrosim/bot-leilao-telegram). Sem build, sem dependências.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Textos e seções |
| `styles.css` | Visual (cores no topo, em `:root`) |
| `script.js` | Menu mobile, abas da galeria e simulação do chat do Telegram (`roteiro`) |
| `img/` | Capturas do painel (dados fictícios), copiadas de `docs/img/` do sistema |

## Ver localmente

```powershell
npx serve . -l 5545
```

Abra `http://localhost:5545`.

## Publicar

Qualquer hospedagem estática grátis serve (GitHub Pages, Cloudflare Pages, Vercel): suba a pasta como está.

## Regras

- Nunca use dados reais de arrematantes em capturas ou no roteiro do chat.
- Preços ficam "sob consulta" até definição.
