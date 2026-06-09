# Cidadania Lusoitaliana — Site

Landing page de página única (single-page) para a **Cidadania Lusoitaliana**, escritório de três irmãs advogadas especializado em cidadania italiana e portuguesa.

Site estático (HTML + CSS + JavaScript puro), **mobile-first**, sem build e sem dependências de Node. As fontes vêm do Google Fonts; todo o resto roda local.

## Estrutura do projeto

```
cidadania-lusoitaliana/
├── index.html              # marcação da página (todas as seções)
├── serve.py                # servidor de desenvolvimento em Python (stdlib)
├── README.md
├── .gitignore
└── assets/
    ├── css/
    │   └── styles.css      # estilos (tokens, layout, componentes)
    ├── js/
    │   └── main.js         # menu mobile, FAQ acordeão, reveal no scroll
    └── img/
        ├── equipe-hero.png   # foto das irmãs (hero)
        ├── equipe-sobre.png  # foto da equipe (seção "Quem somos")
        └── logo-branco.png   # logotipo
```

## Como rodar localmente

Requer apenas Python 3 (já vem instalado na maioria dos Linux/Mac).

```bash
cd cidadania-lusoitaliana
python3 serve.py
```

O navegador abre sozinho em `http://localhost:8000/`.
Para usar outra porta: `python3 serve.py 3000`.

> Alternativa rápida sem o script: `python3 -m http.server 8000`.

## Seções da página

1. **Hero** — chamada principal + foto das irmãs + CTA WhatsApp
2. **Faixa de confiança** — diferenciais em destaque
3. **Quem somos** — as três advogadas (Marina, Fernanda e Marcella Sant'Anna)
4. **Serviços** — Cidadania Italiana, Portuguesa e Documentação/Processo
5. **Benefícios** — por que reconhecer a cidadania
6. **Como funciona** — processo em 4 passos
7. **Depoimentos**
8. **FAQ** — perguntas frequentes em acordeão
9. **Contato** — escritórios de Santos/SP e Milão + CTA final
10. **Rodapé**

## Personalização rápida

- **Cores:** editar as variáveis em `:root` no topo de `assets/css/styles.css`
  (paleta inspirada nas bandeiras de Itália e Portugal: verde, vermelho e dourado).
- **Conteúdo/textos:** direto no `index.html`.
- **WhatsApp:** o número `5513996618731` aparece nos links `https://wa.me/...`.
- **Imagens:** substituir os arquivos em `assets/img/` (ideal: ensaio fotográfico
  próprio das três irmãs em alta resolução).

## Pendências antes de publicar

- [ ] **Depoimentos:** hoje estão genéricos/anônimos. Para usar nomes e fotos de
      clientes (inclusive figuras públicas), é preciso autorização de uso de imagem.
- [ ] **Redes sociais:** os links de Instagram/Facebook/TikTok no rodapé estão como
      `#` — preencher com as URLs reais.
- [ ] **Imagens definitivas:** trocar as fotos atuais por um ensaio em alta resolução.
- [ ] **SEO:** revisar `<title>`/`<meta description>` e adicionar favicon e Open Graph.
