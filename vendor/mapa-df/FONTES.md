# Dados do mapa do Dom Francisco

Baixados do IBGE em 29/12/2026 e reduzidos por `ferramentas/mapa_df.py`. Nenhum dado de cliente entra nestes arquivos.

| Arquivo | Conteúdo | Fonte |
|---|---|---|
| `regioes.json` | Limites de 12 regiões, simplificados em cerca de 13 m | Malha de subdistritos e malha de setores do Censo Demográfico 2022 |
| `ceps.json` | Ponto central de 26.069 CEPs do Distrito Federal, com precisão de 11 m | Cadastro Nacional de Endereços para Fins Estatísticos (CNEFE), Censo 2022 |

## Regras

- 9 regiões são subdistritos do IBGE, iguais às regiões administrativas: Águas Claras, Guará, Jardim Botânico, Lago Norte, Lago Sul, Park Way, Sobradinho, Sudoeste (com a Octogonal) e Vicente Pires.
- Asa Sul, Asa Norte e Noroeste ficam no Plano Piloto, que o IBGE não divide. O limite de cada uma junta os setores censitários em que a maioria dos endereços do CNEFE traz esse nome de localidade.
- O ponto do CEP é a mediana das coordenadas dos endereços dele. 223 CEPs ficaram de fora: os endereços estão espalhados por mais de 2 km, e 1 ponto não os representa.

## Endereços

- CNEFE: https://ftp.ibge.gov.br/Cadastro_Nacional_de_Enderecos_para_Fins_Estatisticos/Censo_Demografico_2022/Arquivos_CNEFE/CSV/UF/53_DF.zip
- Subdistritos e setores: https://geoftp.ibge.gov.br/organizacao_do_territorio/malhas_territoriais/malhas_de_setores_censitarios__divisoes_intramunicipais/censo_2022/ (pastas `subdistritos/shp/UF` e `setores/shp/UF`)

## Uso

Dados públicos do IBGE. O uso é livre, com a citação da fonte, que aparece no mapa. O fundo do mapa é do OpenStreetMap (licença ODbL), com o crédito à vista: https://www.openstreetmap.org/copyright

A folha de estilo do Leaflet (`vendor/leaflet-1.9.4.css`) é a original com o fim de linha trocado de CRLF para LF, que é o do repositório. O SRI no `index.html` é o do arquivo com LF.
