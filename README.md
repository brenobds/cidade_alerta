# Cidade Alerta 📣

App mobile React Native + Expo para registrar problemas urbanos (buracos, vazamentos, iluminação, lixo, árvores caídas etc.).

## Tecnologias

- React Native + Expo (SDK 51)
- React Navigation (native-stack)
- AsyncStorage (persistência local)
- Axios + ViaCEP
- Expo Image Picker (câmera/galeria)
- Expo Location (geolocalização opcional)
- Context API

## Como rodar

```bash
cd mobile
npm install      # ou: yarn / bun install
npx expo start
```

Abra no Expo Go (Android/iOS) escaneando o QR code, ou pressione `a` / `i` para emulador.

## Estrutura

```
mobile/
├── App.js
├── app.json
├── package.json
└── src/
    ├── components/    (Button, Input, OcorrenciaCard)
    ├── constants/     (tipos e status)
    ├── context/       (Auth, Ocorrências, Theme)
    ├── screens/       (Login, Home, NovaOcorrencia, Detalhes)
    └── services/      (cep.js - ViaCEP)
```

## Funcionalidades

- ✅ Login simples (persistido)
- ✅ Lista de ocorrências com filtro por tipo
- ✅ Cadastro com busca automática de CEP (ViaCEP)
- ✅ Foto via câmera ou galeria
- ✅ Geolocalização opcional
- ✅ Editar / excluir
- ✅ Alterar status (pendente → andamento → resolvido)
- ✅ Modo claro/escuro
- ✅ Persistência com AsyncStorage
- ✅ Validação de campos e feedback visual
