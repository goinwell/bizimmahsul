# Bizim Mahsul — bizimmahsul.com

Püren balı, ev yapımı mantı ve salça gibi doğal ürünler için katalog sitesi.
Şu an **katalog + WhatsApp sipariş**; yapı ileride e-ticarete geçişe hazır.

## Yapı

```
index.html          Ana sayfa
urunler.html        Ürün listesi (kategori filtresi + arama)
urun.html?id=...    Ürün detay
assets/js/config.js Telefon, adres, sipariş modu, fiyat göster/gizle
data/products.js    TÜM ÜRÜNLER burada
assets/js/app.js    Sepet, WhatsApp sipariş, sayfa mantığı
assets/css/style.css Tasarım
```

Derleme/kurulum gerekmez. `index.html`'i tarayıcıda açmanız yeterli
(ya da `python3 -m http.server` ile yerelde çalıştırın).

## Sık yapılacak güncellemeler

- **Ürün ekle/düzenle/fiyat gir:** `data/products.js`. `price: null` → "Fiyat için sorun" görünür; sayı yazarsanız (örn. `price: 450`) fiyat görünür.
- **Ürün fotoğrafı:** resmi `assets/img/` içine koyun, üründe `image: "assets/img/puren-bali.jpg"` yazın. Boşsa emoji görünür.
- **Telefon, adres, e-posta, Instagram:** `assets/js/config.js`.
- **Yeni ürün eklenince** `sitemap.xml`'e de satır ekleyin (SEO için).

> `data/products.js` içindeki gramaj ve açıklamalar **örnektir**; gerçek bilgilerle değiştirin.

## GitHub + bizimmahsul.com yayınlama

1. GitHub'da boş bir repo açın (örn. `bizimmahsul`), sonra:
   ```
   git remote add origin https://github.com/KULLANICI/bizimmahsul.git
   git push -u origin main
   ```
2. Repo → **Settings → Pages → Source: GitHub Actions** seçin. Her `main` push'u siteyi otomatik yayınlar.
3. **Alan adı (DNS)** — alan adı sağlayıcınızda:
   - `A` kayıtları (@): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` (www): `KULLANICI.github.io`
4. Settings → Pages → Custom domain: `bizimmahsul.com` → **Enforce HTTPS**'i açın (`CNAME` dosyası repoda hazır).

## E-ticarete geçiş yol haritası

Mevcut yapıda sepet, ürün varyantları ve stok alanı zaten var.

1. `config.js` içinde `checkoutMode: "online"` yapın.
2. `app.js` içindeki `checkoutOnline()` fonksiyonuna ödeme sağlayıcısını bağlayın (iyzico, PayTR, Shopier, Stripe Checkout veya Shopify Buy Button).
3. Ürünleri `products.js` yerine bir API/CMS'ten çekin (Shopify, Snipcart, Supabase vb.) — kartlar aynı veriyi kullanır.
4. Yasal sayfalar ekleyin: Mesafeli Satış Sözleşmesi, KVKK, Gizlilik, İade Koşulları.
