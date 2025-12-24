# Инструкция по созданию APK

## Шаг 1: Установка зависимостей Capacitor

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
```

## Шаг 2: Инициализация Capacitor

```bash
npx cap init "Data Format Converter" "com.dataconverter.app"
```

## Шаг 3: Сборка Next.js проекта

```bash
npm run build
```

Это создаст папку `out` со статическими файлами.

## Шаг 4: Добавление Android платформы

```bash
npx cap add android
```

## Шаг 5: Синхронизация файлов

```bash
npx cap sync android
```

## Шаг 6: Открыть проект в Android Studio

```bash
npx cap open android
```

## Шаг 7: Сборка APK в Android Studio

1. В Android Studio выберите **Build > Build Bundle(s) / APK(s) > Build APK(s)**
2. Дождитесь завершения сборки
3. APK будет находиться в `android/app/build/outputs/apk/debug/app-debug.apk`

## Альтернатива: Сборка через командную строку

```bash
cd android
./gradlew assembleDebug
```

APK будет в `android/app/build/outputs/apk/debug/app-debug.apk`

## Для продакшн APK (подписанный)

1. Создайте keystore:
```bash
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. Настройте `android/app/build.gradle` для подписи
3. Запустите:
```bash
cd android
./gradlew assembleRelease
```

## Быстрая команда для разработки

```bash
npm run android
```

Это автоматически соберет проект и откроет Android Studio.
