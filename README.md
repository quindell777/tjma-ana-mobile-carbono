# Sistema ANA — mobile · Carbono

Proposta de interface **para celular, tablet e computador** do assistente de IA do TJMA. Uma das versões
mobile, cada uma com esqueleto, tipografia, cores e cena 3D próprios, em repositórios separados.

- Site: https://quindell777.github.io/tjma-ana-mobile-carbono/
- Esqueleto: três painéis deslizantes (PJe, ANA, Apps) com indicador fino, faixa de status da ANA, lâminas de fibra de carbono em 3D
- Visual: Hanken Grotesk leve + Geist Mono · trama de carbono, preto e um único acento laranja · cantos de 3px
- Código da versão: `src/mobile/m7-carbono` · cena 3D: `src/mobile/scenes/CarbonScene.tsx`

Todas as ferramentas têm tela própria e funcionam localmente: Assistente, Minutadora, Multi-Agent,
Synapses, Analisador em Lotes, Anonimizações, Meus prompts, Prompts do TJMA, Painel de indicadores,
Alertas, Credenciais e Meu status.

```bash
npm install
npm run dev
```

O login é fictício (qualquer usuário e senha) e o Assistente responde sempre "Teste concluído.".
No computador, o app aparece numa coluna de celular centralizada.

A partir de 768px de largura (tablet e computador) a versão troca o esqueleto de celular por abas no topo,
menu de ferramentas em colunas e layouts largos (conversa com painéis laterais, índice fixo nas ferramentas).
