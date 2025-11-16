# React Sudoku Uygulamasını APK'ya Dönüştürme Rehberi

Bu rehber, mevcut React projesini [Capacitor](https://capacitorjs.com/) kullanarak bir Android (APK) uygulamasına nasıl dönüştüreceğinizi adım adım açıklamaktadır.

## Ön Gereksinimler

Bu adımları uygulamadan önce yerel geliştirme ortamınızda aşağıdakilerin kurulu olduğundan emin olun:

1.  **Node.js ve Yarn:** Projeyi yönetmek için gereklidir.
2.  **Android Studio:** Android uygulamalarını derlemek ve test etmek için resmi IDE. [Resmi web sitesinden](https://developer.android.com/studio) indirin ve kurun. Kurulum sırasında Android SDK'nın da yüklendiğinden emin olun.

---

## Adım 1: Projeyi Başlatma ve Capacitor'ı Yapılandırma

Projenize Capacitor CLI (Komut Satırı Arayüzü) ve Android platformu zaten eklendi. Şimdi projenizi Capacitor için yapılandırmanız gerekiyor.

Terminalinizde proje kök dizinindeyken aşağıdaki komutu çalıştırın:

```bash
npx cap init "Sudoku Oyunu" "com.sudoku.react.app"
```

Bu komut, Capacitor'ı projenizde başlatır. `capacitor.config.ts` dosyasını kullanacaktır.

Ardından, Android platformunu projenize ekleyin:

```bash
npx cap add android
```

Bu komut, projenizin içinde bir `android` klasörü oluşturacaktır. Bu klasör, yerel bir Android projesidir.

---

## Adım 2: Web Uygulamasını Derleme (Build)

Capacitor'ın paketleyebilmesi için React uygulamanızın üretim versiyonunu oluşturmanız gerekir.

```bash
yarn build
```

Bu komut, projenizin optimize edilmiş ve statik dosyalarını içeren bir `dist` klasörü oluşturur. `capacitor.config.ts` dosyamız, Capacitor'a bu klasörü kullanmasını söyler.

---

## Adım 3: Projeyi Senkronize Etme

Web projenizdeki değişiklikleri (yeni `dist` klasörünü) yerel Android projesine kopyalamak için `sync` komutunu kullanın.

```bash
npx cap sync
```

Bu komut, `dist` klasörünün içeriğini Android projesinin içine kopyalar ve gerekli bağımlılıkları günceller.

---

## Adım 4: Android Studio'da Projeyi Açma

Artık yerel Android projesini Android Studio'da açmaya hazırsınız.

```bash
npx cap open android
```

Bu komut, Android Studio'yu otomatik olarak başlatacak ve `android` klasöründeki projeyi yükleyecektir.

---

## Adım 5: APK Oluşturma

Android Studio'da projeniz açıldıktan ve tüm senkronizasyon işlemleri (Gradle Sync) bittikten sonra APK'yı oluşturabilirsiniz:

1.  Üst menüden **Build**'e tıklayın.
2.  Açılan menüden **Build Bundle(s) / APK(s)** seçeneğine gelin.
3.  **Build APK(s)** seçeneğine tıklayın.

Derleme işlemi tamamlandığında, Android Studio size APK dosyasının konumunu bildiren bir bildirim gösterecektir. Genellikle `android/app/build/outputs/apk/debug/app-debug.apk` yolunda bulunur.

Bu `app-debug.apk` dosyasını bir Android cihaza yükleyerek uygulamanızı test edebilirsiniz.
