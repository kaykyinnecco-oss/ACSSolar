# Verificação da entrega local

Testes realizados em 11 de dezembro de 2026 sobre a saída de produção em servidor local, com Chrome 159 e Playwright. O build, o ESLint e a verificação de tipos do TypeScript sobre os módulos JavaScript passaram.

## Experiência e conversão

A página manteve sua largura nas resoluções de 320, 360, 375, 390, 414, 430, 768, 1024, 1366, 1440 e 1920 px. As capturas de página inteira permitiram revisar a hierarquia dos títulos, o recorte do banner, as grades de obras, os vídeos verticais, a legibilidade e o espaçamento do formulário. [Desktop](capturas/desktop.png) · [Celular](capturas/mobile.png).

Foram exercitados o menu, o carrossel, o lightbox, a navegação entre fotos, o fechamento por Escape, as pausas do banner e da faixa de fabricantes, o FAQ e os quatro vídeos. O simulador foi testado por digitação e controle deslizante. Para uma conta de R$ 1.000, as hipóteses configuradas resultaram em R$ 637 por mês e R$ 7.644 por ano.

O formulário rejeitou campos vazios, aplicou a máscara de telefone e gerou a mensagem com os dados de teste. O destino oficial do WhatsApp foi interceptado no navegador para validar o texto. Os links de telefone, e-mail, Instagram e avaliações foram comparados com o briefing. A página de privacidade abriu normalmente. O navegador carregou os recursos locais sem erros de console ou HTTP. [Resultados do Playwright](verificacao.json).

## Lighthouse móvel

| Medição | Resultado |
| --- | ---: |
| Performance | 100/100 |
| Acessibilidade | 100/100 |
| SEO | 100/100 |
| LCP | 1,58 s |
| CLS | 0,00015 |
| TBT | 0 ms |

Medição de laboratório com perfil móvel simulado e compressão Brotli. A auditoria apontou a política de cache do servidor local de desenvolvimento como impedimento ao cache de retorno e avanço do navegador. O INP de campo depende de interações de visitantes após a publicação. A pontuação automática de acessibilidade cobre os critérios auditados pela ferramenta. [Auditoria completa](lighthouse.html) · [Métricas em JSON](lighthouse.json).



## Revisão do FAQ e das mídias

O separador usado para concatenar as seções inseria um título de FAQ e um caractere n em cada transição. O gerador agora usa apenas uma quebra de linha. O teste de regressão verifica a contagem de títulos, os nós de texto isolados e a posição das seções em onze larguras.

O banner recebeu uma edição dos módulos no telhado. Os cartões industrial, manutenção e sistemas híbridos utilizam imagens ilustrativas identificadas. As imagens das obras e da seção Sobre vêm do acervo da ACS. A ampliação da foto central do portfólio foi testada até o fechamento por teclado. O Chrome mediu 97,27 s para o vídeo integral de sistemas híbridos. A comparação de áudio e vídeo com o arquivo original está no [inventário](../media-inventory.md).
