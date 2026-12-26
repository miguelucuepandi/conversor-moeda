# Conversor de Moeda

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![Plataformas](https://img.shields.io/badge/plataformas-Android%20%7C%20Web-blue)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

Aplicação para converter moedas, feita com React Native e Expo. Funciona no Android e no navegador.

**[Abrir a versão web](https://cmoeda.vercel.app)** · **[Descarregar o APK](https://github.com/miguelucuepandi/conversor-moeda/releases/latest)**

## Funcionalidades

- Conversão entre moedas
- Interface simples, em modo retrato
- Versão Android (APK) e versão web, a partir do mesmo código

## Instalação

### Android

1. Abre a [página de releases](https://github.com/miguelucuepandi/conversor-moeda/releases/latest).
2. Descarrega o ficheiro `.apk` mais recente.
3. Abre o ficheiro no telemóvel e permite a instalação de apps de fontes desconhecidas.
4. Se o Google Play Protect avisar, toca em **Instalar mesmo assim**. O aviso aparece porque o app não vem da Play Store.

### Web

Acede a [cmoeda.vercel.app](https://cmoeda.vercel.app).

## Desenvolvimento

### Requisitos

- Node.js 22.13 ou superior
- npm
- Expo Go no telemóvel (para testar durante o desenvolvimento)

### Executar localmente

```bash
git clone https://github.com/miguelucuepandi/conversor-moeda.git
cd conversor-moeda
npm install
npx expo start
```

Lê o código QR com o Expo Go, ou carrega em `w` no terminal para abrir a versão web.

### Gerar a versão web

```bash
npx expo export --platform web
```

O resultado fica na pasta `dist/`. O deploy é feito na Vercel com este mesmo comando e `dist` como diretório de saída.

### Gerar o APK (build local)

Requisitos adicionais: JDK 17, Android SDK (platform 37.0 e build-tools 37.0.0), `eas-cli` e uma conta Expo.

```bash
eas login
eas build -p android --profile preview --local
```

O perfil `preview` do `eas.json` está configurado para gerar um `.apk`.

## Estrutura do projeto

```
.
├── assets/        # ícones, splash e favicon
├── app.json       # configuração do Expo
├── eas.json       # perfis de build (EAS)
├── index.js       # ponto de entrada
└── package.json
```

## Tecnologias

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [Vercel](https://vercel.com/) (versão web)

## Contribuir

Sugestões e correções são bem-vindas.

1. Faz um fork do repositório.
2. Cria uma branch: `git checkout -b minha-alteracao`.
3. Faz commit das alterações: `git commit -m "Descrição da alteração"`.
4. Envia a branch: `git push origin minha-alteracao`.
5. Abre um Pull Request.

## Licença

Distribuído sob a licença MIT. Consulta o ficheiro [LICENSE](LICENSE).

## Autor

**Miguel Ucuepandi** · [@miguelucuepandi](https://github.com/miguelucuepandi)
