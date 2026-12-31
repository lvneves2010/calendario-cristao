# Calendário Cristão

App Android da **Help Soluções em Informática (HSI)** que calcula a Páscoa e as celebrações móveis de qualquer ano. Offline, sem backend e sem dados gravados.

- Repo: https://github.com/lvneves2010/calendario-cristao (público). E-mail dos commits: o pessoal (config local do repositório).
- applicationId: `br.com.hsi.calendariocristao`. **Não pode mudar depois de publicado na Play.**
- Projetos irmãos em `C:\repos\HSI`: `planevento` (serviu de modelo para abertura, rodapé, AdMob e assinatura), `kira`, `marcador-jogos`.

## Stack

- Ionic 8 + Angular 20 (NgModules, como no planevento) + Capacitor 8.
- Node 22: `export PATH=/c/nvm/v22.23.2:$PATH` (o Node global da máquina é o 20).
- Gradle: `export JAVA_HOME="/c/Program Files/Android/Android Studio/jbr"`.

## Estrutura

- `src/app/services/pascoa.ts`: cálculo (porte do programa original em Python) e lista das celebrações. Sem imports, para o teste carregar direto no Node. Datas em UTC. Anos de 1583 a 4099.
- `src/app/home`: tela única (seletor de ano, próxima celebração, lista).
- `src/app/abertura`: abertura (~3 s) com o rodapé completo da HSI.
- `src/app/compartilhado/rodape-empresa`: logo HSI + versão.
- `src/app/services/anuncios.service.ts`: AdMob, igual ao planevento (consentimento UMP, banner só na home).

## Versão

Fonte única: `"version"` do `package.json` (rodapé e `android/app/build.gradle`). Suba antes de cada envio à Play.

## Comandos

```bash
npm start
npm test
npm run lint
npm run build:android
cd android && ./gradlew assembleDebug      # APK de debug
cd android && ./gradlew bundleRelease      # AAB (exige key.properties)
```

Ícone: `python assets/gerar_icone.py && npx capacitor-assets generate --android`.

Celular de testes: Xiaomi (25080RABDG), que pede confirmação na tela a cada `adb install`. O atalho fica na pasta "Meus apps" da tela inicial, junto dos outros apps da HSI.

## Play Store (pendências)

- Upload key (`.jks`) e `android/key.properties` (ignorados pelo git).
- App no AdMob: `admobAppId` em `android/gradle.properties` e `admobBannerAndroid` em `environment.prod.ts`. Até lá, usa os IDs de teste.
- Política de privacidade citando o AdMob; marcar "Contém anúncios" e preencher o Data safety.
- Ícone 512×512: `assets/icone_playstore_512.png`.
