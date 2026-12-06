/* ============================================================
   BİZİM MAHSUL — SİTE AYARLARI
   Telefon, adres, sipariş modu gibi her şey buradan değişir.
   ============================================================ */
window.BM_CONFIG = {
  brand: "Bizim Mahsul",
  tagline: "Biga'dan doğal ve ev yapımı lezzetler",
  domain: "https://bizimmahsul.com",

  phoneDisplay: "0 505 487 2601",
  phoneTel: "+905054872601",
  whatsappNumber: "905054872601", // başında + veya 0 olmadan, ülke kodu ile
  email: "", // varsa doldurun: "info@bizimmahsul.com"
  instagram: "", // varsa: "https://instagram.com/kullaniciadi"

  address: "Sakarya Mahallesi, Harmanlı Caddesi No: 18 Daire: 8, Biga / Çanakkale",

  currency: "₺",

  // Fiyatları sitede göster: false iken ürün kartında "Fiyat için sorun" yazar.
  showPrices: true,

  // Sipariş modu:
  //  "whatsapp" -> sepet WhatsApp mesajına dönüşür (şu anki mod)
  //  "online"   -> ileride ödeme altyapısı bağlanınca kullanılacak (assets/js/app.js -> checkoutOnline)
  checkoutMode: "whatsapp",

  // Sipariş mesajının başına eklenecek metin
  orderGreeting: "Merhaba, Bizim Mahsul'dan sipariş vermek istiyorum:",
};
