# Acervo audiovisual da ACS Solar

## Originais e derivados

Os seis JPEGs em `Instalações/`, os cinco MP4 e o PNG da marca na raiz são os originais fornecidos pela empresa. Os arquivos utilizados no site ficam em `public/media/`. Os tamanhos em MB abaixo usam base decimal. As peças do acervo fornecido foram inspecionadas por dimensões, amostragem visual e, para os vídeos, por duração e trilhas.

### Marca

O PNG transparente de 1254 × 1254 px contém o símbolo e a assinatura vertical. A versão `logo.webp` elimina as margens transparentes externas, preserva as proporções e usa WebP sem perda. O favicon `favicon.png`, de 64 × 64 px, é um recorte do sol da mesma marca.

### Fotografias

Os arquivos têm 1440 × 1440 px. Os derivados de galeria `projeto-N-640.webp`, `projeto-N-1080.webp` e `projeto-N-1440.webp` preservam a composição integral. A ordem dos sufixos abaixo corresponde à ordem crescente dos identificadores originais. A coluna “grupo” representa uma instalação distinta.

| Foto | Identificador após SaveClip.App_ | Grupo | Elementos observados |
| --- | --- | --- | --- |
| 1 | 762688839 | A | Módulos em cobertura junto à piscina retangular |
| 2 | 764006268 | A | Mesmo conjunto, piscina e edifício, em ângulo superior |
| 3 | 775468608 | B | Fileiras de painéis sobre cobertura metálica clara |
| 4 | 796270339 | C | Conjuntos distribuídos pelas águas de telhado cerâmico, jardim ao lado |
| 5 | 861592209 | D | Cobertura clara com pátio e pequeno telhado adjacente |
| 6 | 864352307 | D | Mesma geometria de módulos e pátio em outra orientação |

As imagens de serviço combinam recortes do acervo real e três ilustrações geradas para representar categorias de solução. As ilustrações ficam fora do portfólio de obras executadas. A classificação econômica e o uso específico dos imóveis das fotografias não foram informados.

### Vídeos

Todos os originais usam H.264, AAC e proporção vertical de 9:16. Os quatro vídeos usados na página são MP4 H.264 de 360 × 640 px, com índice no início para streaming progressivo. Os arquivos `*-poster.webp` são frames dos próprios derivados. A faixa de texto de cada vídeo está no arquivo VTT com o mesmo nome.

| Origem | Dimensão | Duração e tamanho originais | Derivado | Tratamento |
| --- | --- | --- | --- | --- |
| André CEO ACS - Garantia Equipamentos | 360 × 640 | 22,54 s · 0,87 MB | garantias | Fala e imagem integrais, com remultiplexação sem recodificar |
| Bruno Moraes - Obra | 720 × 1280 | 70,33 s · 22,10 MB | obra-1 | Detalhe do inversor de 43 a 53 s |
| Itaipava - Instalação | 360 × 640 | 45,93 s · 3,15 MB | fotografia | O cartão de obra-2 passa a exibir uma fotografia real. O MP4 original fica no acervo de trabalho |
| Somos Especialistas - Projetos Híbridos | 360 × 640 | 97,38 s · 3,19 MB | hibridos | Vídeo integral, áudio AAC a 44,1 kHz e imagem em proporção original. Pôster no segundo 78 |
| Vet Clinique - Obra | 720 × 1280 | 127,75 s · 29,43 MB | obra-3 | Detalhes dos cabos e do inversor de 76,8 a 94 s |

Os trechos obra-1 e obra-3 usam reenquadramento vertical, títulos genéricos e apresentação sem áudio. Suas faixas de texto descrevem as cenas dos equipamentos. O arquivo de Itaipava está preservado entre os originais. A galeria e o cartão fotográfico usam imagens reais fornecidas pela ACS.

O vídeo de sistemas híbridos mantém a visita narrada à residência, a apresentação das baterias e as sequências aéreas e noturnas em silêncio do próprio original. A remultiplexação com FFmpeg manteve todos os quadros e amostras de áudio, com hashes SHA-256 idênticos por trilha decodificada. O MP4 para web indica 97,27 s após a normalização do contêiner. O VTT em português combina transcrição local, revisão das divergências entre dois modelos e conferência visual. Um trecho curto com especificação pouco inteligível foi sinalizado, para revisão pelo narrador.

O vídeo de André tem áudio e legendas embutidas no original. O VTT do CEO foi elaborado com reconhecimento local de voz e revisado com as legendas visíveis no arquivo da ACS. Ele explica o atendimento técnico, as medições e o encaminhamento de um laudo ao fabricante. Condições de cobertura e prazos dependem do equipamento e da proposta.

### Manutenção

As fotografias foram redimensionadas com Lanczos e codificadas em WebP com qualidade 82. Os vídeos de detalhes foram cortados e recodificados com FFmpeg, `libx264`, CRF 23, `yuv420p` e `+faststart`. A proporção do recorte deve ser 9:16 antes da redução para 360 × 640. Ao trocar um vídeo, reexporte seu pôster e ajuste o VTT e o texto do cartão.

### Aprovação da empresa antes de publicação

A autorização formal para exposição pública de obras, imóveis e pessoas identificáveis não acompanha os arquivos. A prévia usa títulos genéricos, trechos selecionados e fotografias aéreas sem dados de localização publicados. A empresa precisa aprovar a seleção de fotos e o uso da imagem e fala do CEO. O vídeo integral de sistemas híbridos mostra a fachada, um veículo na rua e um profissional em serviço. Confirme a liberação dessas imagens para publicação ou aprove uma versão com ocultação dos elementos identificáveis.
