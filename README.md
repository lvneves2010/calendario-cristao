# Calendário Cristão

A Páscoa de qualquer ano e as celebrações móveis que dependem dela: Carnaval, Cinzas, Semana Santa, Ascensão, Pentecostes, Corpus Christi e outras. Funciona sem internet e sem conta.

Um app da **Help Soluções em Informática (HSI)**, feito com Ionic + Angular + Capacitor.

## Rodando

Requer Node 22+ e, para Android, JDK 21 e o Android SDK.

```bash
npm install
npm start                               # navegador
npm test                                # cálculo da Páscoa
npm run build:android                   # build + sincroniza o projeto Android
cd android && ./gradlew assembleDebug   # APK de debug
```

Detalhes de arquitetura, anúncios e publicação: [CLAUDE.md](CLAUDE.md).
