# FitTrack – Fiziksel Aktivite Takip Uygulaması

## Uygulamanın amacı

Kullanıcıların fiziksel aktivitelerini gerçek zamanlı takip edebilecekleri, hareket sensörlerinden veri alabilecekleri, GPS ile katettikleri mesafeyi hesaplayabilecekleri ve aktivite geçmişlerini bulut ortamında saklayabilecekleri bir mobil uygulamadır.

Kullanıcılar kendi hesaplarını oluşturabilir, günlük hedeflerini belirleyebilir, yürüyüş, koşu ve bisiklet aktivitelerini kaydedebilir, başarılarına göre rozetler kazanabilir ve belirledikleri saatlerde aktivite hatırlatmaları alabilir.

| Modül | Özellikler |
|---|---|
| Kullanıcı yönetimi | Kayıt, giriş, çıkış, şifre sıfırlama, oturum kalıcılığı |
| Dashboard | Günlük adım hedefi, mesafe, süre, tahmini kalori |
| Aktivite takibi | Yürüyüş, koşu, bisiklet, kronometre |
| Aktivite kontrolü | Başlat, duraklat, devam et, bitir |
| GPS | Sürekli konum takibi, mesafe ve ortalama hız |
| Harita | Canlı hareket rotası, başlangıç ve bitiş noktaları |
| Sensörler | Pedometer, Accelerometer, Gyroscope |
| Aktivite geçmişi | Listeleme, filtreleme, düzenleme, silme |
| İstatistikler | Günlük, haftalık, aylık grafikler |
| Başarı sistemi | Otomatik rozet kazanma ve Firestore kaydı |
| Bildirimler | Günlük hatırlatma, hedef ve rozet bildirimi |
| Profil | Kullanıcı bilgileri, hedefler, bildirim ayarları |
| Güvenlik | Kullanıcı bazlı Firestore erişim kontrolü |

## Kullanılan teknolojiler

| Kütüphane | Kullanım amacı |
|---|---|
| expo-router | Sayfalar arası geçiş |
| firebase | Authentication ve Cloud Firestore |
| @react-native-async-storage/async-storage | Oturum kalıcılığı |
| expo-location | GPS ve konum takibi |
| react-native-maps | Harita ve rota çizimi |
| expo-sensors | Pedometer, Accelerometer, Gyroscope |
| expo-notifications | Yerel bildirimler |
| expo-haptics | Dokunsal geri bildirim |
| expo-font | Özel font yükleme |
| react-native-svg | Grafik ve ilerleme göstergeleri |
| @expo/vector-icons | Arayüz ikonları |

- Programlama dili: JavaScript
- Framework: React Native – Expo
- Kimlik doğrulama: Firebase Authentication
- Veritabanı: Cloud Firestore
- Test ortamı: Expo Go – Fiziksel cihaz
- Başlık yazı tipi: Marck Script, genel yazı tipi: Andika

## Kurulum komutları

```bash
npx create-expo-app@latest fittrack --template blank
cd fittrack

npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
npx expo install firebase @react-native-async-storage/async-storage
npx expo install expo-location expo-sensors expo-haptics expo-notifications
npx expo install react-native-maps react-native-svg
npx expo install expo-font @expo/vector-icons
npx expo install @expo-google-fonts/marck-script @expo-google-fonts/andika

npx expo-doctor
```

Uygulamayı çalıştırma:

```bash
npx expo start --go --clear
```

Telefon ve bilgisayar arasında ağ bağlantısı kurulamıyorsa:

```bash
npx expo start --go --tunnel
```

Paket sürümleri arasında uyumsuzluk oluşursa:

```bash
npx expo install --fix
```

## Firebase bağlantı adımları

1. Firebase Console'da **Create a project** ile `FitTrack` adlı bir proje oluşturun (Google Analytics devre dışı bırakılabilir).
2. Projeye **Web** uygulaması ekleyin, takma ad olarak `FitTrack Mobile` yazın ve **Register app** butonuna tıklayın. Oluşturulan `firebaseConfig` nesnesini kopyalayın.
3. **Build → Authentication → Get started → Sign-in method** bölümünden **Email/Password** sağlayıcısını etkinleştirip kaydedin.
4. **Build → Firestore Database → Create database** ile standart sürümü, uygun bir Avrupa sunucu bölgesini ve **Production mode** seçeneğini kullanarak veritabanını oluşturun. Koleksiyonlar uygulama ilk kayıtları yaptığında otomatik oluşur.
5. `config/firebase.js` dosyasındaki örnek değerleri kendi Firebase projenizden aldığınız yapılandırma bilgileriyle değiştirin.

## Güvenlik kuralları

**Firestore Database → Rules** sekmesindeki kurallar aşağıdaki kod ile değiştirilir ve **Publish** edilir.

```
rules_version = '2';

service cloud.firestore {
    match /databases/{database}/documents {

        function isOwner(uid) {
            return request.auth != null
                && request.auth.uid == uid;
        }

        match /users/{uid} {

            allow read, create, update:
                if isOwner(uid);

            match /activities/{activityId} {
                allow read, create, update, delete:
                    if isOwner(uid);
            }

            match /achievements/{badgeId} {
                allow read, create:
                    if isOwner(uid);
            }
        }
    }
}
```

Kullanıcılar yalnızca kendilerine ait profil, aktivite ve rozet verilerine erişebilir. Rozetler eğitim amaçlı istemci tarafında hesaplandığı için gerçek bir ödül veya rekabet sisteminde sunucu tarafı doğrulama da gerekir.

## Geliştirilen ek özellikler

### Görev 2 – Aktivite paylaşma

Aktivite geçmişi ekranındaki her kayıtta bir **Paylaş** butonu bulunur. React Native `Share` API'si ile aktivite özeti (tür, tarih, süre, adım, mesafe, ortalama hız, tahmini kalori) diğer uygulamalarla paylaşılır.

GPS koordinatları varsayılan olarak paylaşım metnine eklenmez. Rotası olan bir aktivite paylaşılırken kullanıcıya sorulur; yalnızca **Konumla birlikte** seçilirse başlangıç ve bitiş koordinatları metne eklenir.

- Değiştirilen dosya: `app/(main)/gecmis.js` (`paylasimMetni`, `metniPaylas`, `paylas` fonksiyonları ve Paylaş butonu)
- Ek kütüphane: yok (`Share`, `react-native` içindedir)

### Görev 3 – Kişisel rekorlar

Dashboard'daki **Kişisel Rekorlar** butonuyla açılan ekran şu rekorları gösterir:

- En uzun süreli aktivite
- En uzun mesafe
- En yüksek günlük adım sayısı
- En uzun aktivite serisi (arka arkaya aktivite kaydedilen gün sayısı)

Veriler mevcut `useActivities()` Hook'u ile Firestore'dan canlı alınır. En uzun seri için rozet sisteminde kullanılan `enUzunSeri()` fonksiyonu yeniden kullanılmıştır.

- Yeni dosya: `app/(main)/rekorlar.js`
- Değiştirilen dosyalar: `app/(main)/_layout.js` (alt menüde gizli `rekorlar` ekranı), `app/(main)/dashboard.js` (Kişisel Rekorlar butonu), `constants/badges.js` (`enUzunSeri` dışa aktarıldı)
- Ek kütüphane: yok
- Firestore veri modeli ve güvenlik kuralları değiştirilmemiştir.
