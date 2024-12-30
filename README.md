# dhanpemobile



## Getting started
- [ ] Installation
```
npm install -g @ionic/cli
npm install
```

## Execution in browser
```
ionic serve
```

## Keystore Generation for debug
```
keytool -exportcert -alias dhanpedebug -keystore dhanpe_debug.keystore | openssl sha1 -binary | openssl base64
```
