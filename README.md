# Lua Nova · Sorocaba

Agora são só **2 arquivos**: `index.html` e `sw.js`. Suba os dois, mantendo os dois na mesma pasta (a raiz do repositório, por exemplo), e pronto.

## Por que não dá pra ser 1 arquivo só

Consegui juntar tudo num arquivo só — CSS, JavaScript, ícones e o manifest de instalação — dentro do próprio `index.html`. A única peça que **nenhum navegador permite** embutir é o `sw.js` (o *service worker*): é a regra de segurança de todo PWA, em todo site, não uma limitação deste app específico. Ele precisa ser um arquivo separado, do mesmo tamanho de qualquer domínio. Sem ele, os avisos em segundo plano não funcionam.

## Como publicar no GitHub Pages

1. No seu repositório, suba **`index.html`** e **`sw.js`** na raiz (não precisam de nenhuma pasta).
2. Vá em **Settings → Pages**, escolha a branch e a pasta raiz (`/`).
3. Abra o link gerado pelo **Chrome no Android**.

Continua valendo: precisa estar em HTTPS (GitHub Pages já entrega isso pronto). Abrir o `index.html` direto do computador não ativa instalação nem avisos.

## O que foi corrigido

**1. Ícone não aparecia ao instalar**
Antes, o ícone era um arquivo separado (`icons/icon-192.png` etc.) — se a estrutura de pastas mudasse ao subir pro GitHub, o caminho quebrava e o Android não achava a imagem. Agora os ícones estão embutidos diretamente no código (como uma "foto em texto", técnica chamada *data URI*), então não existe mais caminho de arquivo pra quebrar.

**2. Adicionar à agenda não carregava**
O método antigo de baixar o arquivo `.ics` é pouco confiável dentro de um app já instalado no Android (o sistema restringe downloads nesse contexto). Troquei por:
- Um botão **"Adicionar próxima à agenda"** — abre direto o Google Agenda com o evento da próxima Lua Nova, sem precisar baixar nada. Esse é o mais confiável.
- O botão de baixar todas as 26 datas (`.ics`) continua disponível, mas agora com uma mensagem na tela confirmando o download e avisando pra abrir pelas notificações do Android caso não abra sozinho.

## Sobre a confiabilidade dos avisos (continua valendo)

Sem servidor próprio por trás, o app não consegue garantir 100% que o Android vai acordá-lo sozinho, meses no futuro, só pra mandar a notificação — isso vale pra qualquer PWA feito assim. Ele tenta cobrir isso com sincronização periódica em segundo plano + verificação toda vez que você abre o app. Para garantia total, use os botões de agenda: o alarme do calendário é do sistema operacional e não depende do app estar aberto, nem instalado.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Tudo: visual, lógica, ícones e configuração de instalação |
| `sw.js` | Service worker — funcionamento offline e aviso em segundo plano |

## Sobre os cálculos

As 26 datas de Lua Nova (julho/2026 a julho/2028) foram calculadas astronomicamente (posição geocêntrica real Sol–Terra–Lua) e conferidas contra fontes públicas de efemérides. Horários no fuso de Sorocaba (UTC−3 fixo).
