<div align="center">

# 🐉 MyTable

### Sua mesa de RPG, organizada em um só lugar

![Version](https://img.shields.io/badge/versão-0.6-8a5cf6?style=for-the-badge)
![Made with AI](https://img.shields.io/badge/feito%20por-IA%20%F0%9F%A4%96-blueviolet?style=for-the-badge)
![License](https://img.shields.io/badge/uso-pessoal-lightgrey?style=for-the-badge)

![React](https://img.shields.io/badge/React_18-149eca?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat-square&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-433e38?style=flat-square)
![Electron](https://img.shields.io/badge/Electron_32-47848F?style=flat-square&logo=electron&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)

</div>

<br>

> [!IMPORTANT]
> **Esta aplicação foi criada inteiramente por Inteligência Artificial** — código, design e esta própria documentação — a partir de pedidos em linguagem natural, sem nenhuma linha escrita manualmente por um humano. É um projeto pessoal, sem garantias: use por sua conta e risco. 🤖

<br>

Mapa interativo, fichas de personagens, NPCs, locais, combates e anotações de sessão, em duas versões com os mesmos recursos:

| | 🖥️ **MyTable Portable** | ☁️ **MyTable WEB** |
|---|---|---|
| Onde roda | No seu Windows, sem internet | Em qualquer navegador, inclusive no celular |
| Conta | Não precisa | E-mail e senha, ou Google |
| Onde ficam os dados | No seu computador ou pen drive | Na nuvem, na sua conta |
| Link para jogadores | Não | Sim |

Um mundo pode ir de uma versão para a outra quando você quiser: [veja como](#-levar-um-mundo-de-uma-versão-para-a-outra).

<br>

## 📑 Índice

- [✨ O que dá para fazer](#-o-que-dá-para-fazer)
- [🖥️ Usar o MyTable Portable](#️-usar-o-mytable-portable)
- [☁️ Usar o MyTable WEB](#️-usar-o-mytable-web)
- [🔄 Levar um mundo de uma versão para a outra](#-levar-um-mundo-de-uma-versão-para-a-outra)
- [💾 Backup e reset](#-backup-e-reset)
- [🚀 Desenvolver](#-desenvolver)

<br>

## ✨ O que dá para fazer

Você organiza tudo por **mundo** (ou campanha) e alterna entre eles quando quiser.

| Ícone | Aba | O que você encontra |
|:---:|---|---|
| 🗺️ | **Mapas** | Mapa do mundo, das regiões e das cidades, com zoom e marcadores clicáveis |
| 🏰 | **Locais** | Organizados por região, com descrição e pontos de interesse |
| 👥 | **NPCs** | Papel, personalidade, aparência, tags e local, com filtros e busca |
| 🎲 | **Combates** | Iniciativa, HP, condições e turno atual |
| ⚔️ | **PJs** | Ficha resumida: HP, CA, perícias, traços e retrato |
| 📜 | **Notas** | Anotações por categoria, com vínculos e anexos |
| ✨ | **Lore** | Textos do mundo em seções e subseções, com tags |

<br>

## 🖥️ Usar o MyTable Portable

Baixe em **[Releases](https://github.com/Gabe-Soares/MyTable/releases)** a opção que preferir:

| Arquivo | Como funciona | Onde guarda os mundos |
|---|---|---|
| `MyTable-Portable-Setup-x.y.z.exe` | Instala como um programa comum, com atalhos | `Documentos\MyTable` |
| `MyTable-Portable-x.y.z.exe` | Abre com dois cliques, sem instalar | Pasta `MyTable` **ao lado do arquivo** |

**Para usar em um pen drive**, copie o arquivo sem instalação para ele e abra dali. A pasta `MyTable` é criada ao lado, e nada fica no computador. Para mudar de lugar, leve o arquivo e a pasta juntos. Feche o MyTable antes de remover o pen drive.

**Para passar os mundos da versão instalada para o pen drive** (ou o contrário), feche o MyTable e copie a pasta `MyTable` de um lugar para o outro.

Quem já usava o MyTable 0.5 pode instalar por cima: os mundos continuam lá.

> [!NOTE]
> Os arquivos não têm assinatura digital, e o Windows pode mostrar o aviso "O Windows protegeu o computador". Para abrir, clique em **Mais informações → Executar assim mesmo**.

<br>

## ☁️ Usar o MyTable WEB

1. Crie uma conta e confirme o e-mail.
2. Crie um mundo em **+ Novo Mundo**, ou importe um em **↑ Importar**.

Tudo é salvo sozinho. O cabeçalho mostra **⚠ Não salvo** se a internet cair, e o envio é refeito quando ela voltar. Você pode usar a mesma conta em vários aparelhos; se dois editarem a mesma ficha, vale a última gravação.

**🔗 Link para jogadores.** No menu ⚙ do mundo, escolha o que mostrar, confira a prévia e publique. Quem tiver o link vê sem precisar de conta. Notas do mestre, status do plot, pontos de interesse e a marca de vilão nunca são publicados. Suas mudanças só aparecem para os jogadores quando você clicar em **Atualizar link**.

**Limites padrão:** 10 MB por arquivo e 500 MB por conta. Mapas e retratos são comprimidos no envio.

<br>

## 🔄 Levar um mundo de uma versão para a outra

1. Na versão de origem, abra o menu ⚙ do mundo e exporte para `.zip`.
2. Na outra, use **↑ Importar → De arquivo .zip**.

Vão junto mapas, retratos, anexos e vínculos. A importação cria uma **cópia independente**: as duas versões não ficam sincronizadas. Arquivos `.zip` do MyTable 0.5 também funcionam, mas a 0.5 não abre os novos.

<br>

## 💾 Backup e reset

- **Portable:** copiar a pasta `MyTable` é o backup. Ela fica em `Documentos` ou, na versão sem instalação, ao lado do arquivo. Para começar do zero, feche o app e esvazie a pasta.
- **WEB:** em **👤 Conta → Exportar tudo**, baixe um `.zip` com todos os seus mundos. Para apagar tudo, use **Excluir conta** no mesmo menu.

<br>

## 🚀 Desenvolver

Você precisa do **[Node.js](https://nodejs.org/) 22+** e, para a versão WEB, do **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** aberto. Nenhuma conta em serviço externo é necessária.

```bash
git clone https://github.com/Gabe-Soares/MyTable.git
cd MyTable
npm run setup      # instala, sobe o backend local e cria um usuário de teste
npm run dev:web    # http://localhost:5174
```

Só o Portable, sem Docker: `npm install` e `npm run dev:portable`.

| Comando | O que faz |
|---|---|
| `npm run dev:web` | MyTable WEB com backend local |
| `npm run dev:portable` | MyTable Portable em janela própria |
| `npm run dev:portable:browser` | Portable no navegador, em `http://localhost:5173` |
| `npm run build:web` | Site, em `apps/web/dist/` |
| `npm run build:portable` | Os dois `.exe`, em `apps/portable/release/` (no Windows) |
| `npm run lint` · `npm test` | Lint · testes de unidade |
| `npm run test:db` · `npm run test:e2e` | Banco e permissões · navegador e Electron |
| `npm run db:reset` · `npm run db:stop` | Recria · desliga o backend local |

Antes de `test:e2e`, rode `npm run build -w @mytable/portable` e feche o `dev:web`, que usa a mesma porta.

- **Publicar, fazer backup do servidor e lançar versões:** [docs/PUBLICAR.md](docs/PUBLICAR.md)
- **Arquitetura e convenções do código:** [CLAUDE.md](CLAUDE.md)

<br>

<div align="center">
Feito com 🤖 + 🎲
</div>
