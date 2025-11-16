# React Sudoku Oyununu APK'ya Dönüştürme Rehberi

Bu rehber, oluşturduğumuz React tabanlı Sudoku web uygulamasını, Android cihazlarda çalıştırılabilir bir APK dosyasına dönüştürmek için gereken adımları açıklamaktadır. Bu işlemlerin tamamı sizin **kendi bilgisayarınızda** yapılmalıdır.

---

### 1. Gereksinimler (Önce Kurulması Gerekenler)

Bu adımlara başlamadan önce bilgisayarınızda aşağıdaki yazılımların kurulu olduğundan emin olun:

- **Node.js ve Yarn:** Projeyi geliştirdiğimiz için bu zaten sisteminizde muhtemelen kuruludur.
- **Android Studio:** Google'ın resmi Android geliştirme ortamıdır. APK'yı derlemek için bu programa ihtiyacımız var.
  - [Android Studio'yu İndirin](https://developer.android.com/studio)
  - Kurulum sırasında "Android SDK", "Android SDK Platform-Tools" ve "Android Virtual Device" seçeneklerinin işaretli olduğundan emin olun.
- **Java Development Kit (JDK):** Android geliştirme için gereklidir. Genellikle Android Studio ile birlikte gelir ancak sorun yaşarsanız ayrıca kurmanız gerekebilir (Sürüm 17 veya üstü tavsiye edilir).

---

### 2. Adım Adım APK Oluşturma

#### Adım 1: Proje Dosyalarını Hazırlama

1.  Uygulamanın en güncel halini ZIP olarak indirin.
2.  İndirdiğiniz ZIP dosyasını bilgisayarınızda kolayca erişebileceğiniz bir klasöre çıkartın (Örn: `C:\projeler\sudoku-oyunu`).

#### Adım 2: Gerekli Paketleri Yükleme

1.  Projeyi çıkarttığınız klasörün içinde bir terminal veya komut istemcisi açın. (Klasörde sağ tıklayıp "Terminalde Aç" veya "PowerShell penceresini burada aç" seçeneğini kullanabilirsiniz).
2.  Açılan terminal ekranına aşağıdaki komutu yazıp `Enter`'a basın. Bu komut, projenin ihtiyaç duyduğu tüm paketleri yükleyecektir.

    ```bash
    yarn install
    ```

#### Adım 3: Web Uygulamasını Derleme (Build)

1.  Aynı terminalde, web uygulamamızın üretim (optimize edilmiş) versiyonunu oluşturmak için aşağıdaki komutu çalıştırın. Bu komut, projenizde `dist` adında bir klasör oluşturacaktır.

    ```bash
    yarn build
    ```

#### Adım 4: Capacitor'u Projeye Ekleme

1.  Şimdi, web projemizi bir mobil uygulama kabuğuna sarmak için Capacitor'u başlatacağız. Aşağıdaki komutu çalıştırın:

    ```bash
    npx cap add android
    ```

    Bu komut, projenize `android` adında bir klasör ekleyecektir. Bu klasör, Android Studio projesinin kendisidir.

#### Adım 5: Web Dosyalarını Android Projesine Kopyalama

1.  `dist` klasöründeki derlenmiş web dosyalarımızı `android` projesinin içine kopyalamamız gerekiyor. Bunun için aşağıdaki komutu kullanın:

    ```bash
    npx cap sync
    ```

#### Adım 6: Projeyi Android Studio'da Açma

1.  Her şey hazır! Şimdi Android projesini Android Studio programında açmak için son komutumuzu çalıştırıyoruz:

    ```bash
    npx cap open android
    ```

    Bu komut, Android Studio'yu otomatik olarak açacak ve Sudoku projenizi yükleyecektir.

---

### 3. Android Studio İçinde APK Derleme

1.  Proje Android Studio'da açıldıktan ve tüm dosyalar yüklendikten sonra (birkaç dakika sürebilir), üst menüden aşağıdaki yolu izleyin:
    `Build` > `Build Bundle(s) / APK(s)` > `Build APK(s)`

2.  Android Studio, APK dosyasını sizin için derleyecektir. İşlem bittiğinde ekranın sağ alt köşesinde bir bildirim göreceksiniz.

3.  Bu bildirimdeki `locate` (veya "bul") linkine tıklayarak APK dosyasının bulunduğu klasörü açabilirsiniz. Genellikle dosya şu yolda bulunur:
    `proje-klasorunuz\android\app\build\outputs\apk\debug\app-debug.apk`

Artık bu `app-debug.apk` dosyasını bir Android telefona kopyalayıp kurabilir ve oyununuzu oynayabilirsiniz!
