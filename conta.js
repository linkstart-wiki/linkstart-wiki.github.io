/* Login do site próprio (fora do Claude). O passo a passo está em 2 - COMO LIGAR O LOGIN.txt
   url:    endereço do seu projeto no Supabase. Exemplo: https://abcdefgh.supabase.co
   chave:  a chave pública, que começa com sb_publishable_ (pode ficar no site).
           NUNCA coloque aqui a chave que começa com sb_secret_.
   entrar: os botões que aparecem. Opções: 'discord', 'google', 'roblox' */
const CONTA={url:'https://dcqgsoozrzzynkpwngdw.supabase.co',chave:'sb_publishable_Ln0RxaycxccUIFRu7x0pEg_1an1T0zS',entrar:['discord']};

/* Apoio e anúncios. Vazio = desligado, e nada aparece no site.
   kofi:    sua página do Ko-fi, para quem é de fora do Brasil. Exemplo: https://ko-fi.com/seunome
   livepix: sua página do LivePix, para brasileiros. Exemplo: https://livepix.gg/seunome
   adsense: o código da sua conta do AdSense, que começa com ca-pub- (é público, pode ficar aqui)
   fim e lado: os números dos dois blocos de anúncio (o data-ad-slot que o AdSense mostra)
   idade:   '1' pede anúncios próprios para crianças, '2' para adolescentes, '0' sem pedido especial */
const GANHO={kofi:'',livepix:'',adsense:'',fim:'',lado:'',idade:'1'};
