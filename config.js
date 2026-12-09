// ============================================================
//  CONFIGURAÇÃO DA LOJA: é só este arquivo que você edita.
//  1. Crie os 2 produtos na Kiwify (veja PASSO-A-PASSO-KIWIFY.md).
//  2. Cole o link de checkout de cada um no campo "checkout".
//     Onde achar: Kiwify → Produtos → "..." do produto → Ver Links.
//  3. Os preços aqui são só os que aparecem no site: deixe iguais aos da Kiwify.
// ============================================================
window.LOJA = {
  suporte: 'umclaudepordia@gmail.com',
  garantiaDias: 14,
  promoHoras: 6,   // duração do cronômetro de oferta (reinicia sozinho ao zerar)

  produtos: [
    {
      id: 'kit',
      checkout: 'https://pay.kiwify.com.br/SXxaeGz',
      nome: 'Kit de Criação de Reels com IA',
      preco: 27.90,
      precoDe: 139.50,
      destaque: true,
      resumo: 'Todas as skills, programas e prompts que uso para fazer vídeo. Você só preenche 4 campos (nicho, produto, personagem e como são os vídeos) e o Claude entrega projeto, roteiros e plano de 30 dias.',
      itens: [
        '6 skills para Claude Code (briefing, roteiro, voz, montagem, marca e revisão)',
        'Prompt mestre: você preenche a ficha e o Claude faz o resto',
        '10 prompts prontos: roteiro, personagem, cenário, voz, legenda e postagem',
        'Guias de instalação: Claude Code, ffmpeg, edge-tts, VoxCPM2 e Remotion',
        'Voz grátis no seu computador, com tratamento de estúdio',
        'Guia de licenças e uso comercial das ferramentas'
      ]
    },
    {
      id: 'automacao',
      checkout: 'https://pay.kiwify.com.br/jvbztL6',
      nome: 'Automação de Postagem e Monetização',
      preco: 37.90,
      precoDe: 189.50,
      resumo: 'Vem junto com todo o Kit de Criação do Produto 1. Além dele: como agendar 30 dias de vídeos com o Buffer, conectar as APIs oficiais do Instagram, TikTok e YouTube e transformar o conteúdo em renda de forma honesta.',
      itens: [
        'Tudo do Produto 1 incluso: o Kit de Criação de Reels com IA completo',
        'Programa postflow: agenda o lote inteiro com um comando',
        'Guia do Buffer, passo a passo',
        'Guia do Meta for Developers (Instagram)',
        'Guia do TikTok for Developers',
        'Guia da YouTube Data API (Google Cloud)',
        'Monetização: afiliados, produto próprio, UGC e parcerias',
        'Plano de 90 dias e planilha de métricas'
      ]
    }
  ]
};
