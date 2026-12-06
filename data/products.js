/* ============================================================
   ÜRÜNLER — yeni ürün eklemek için bir blok kopyalayıp çoğaltın.
   - price: null ise fiyat gösterilmez, "Fiyat için sorun" yazar.
   - variants: gramaj/boyut seçenekleri. Her birinin kendi fiyatı ve stoğu olur.
   - image: "assets/img/urun-adi.jpg" yazarsanız fotoğraf görünür; boşsa emoji görünür.
   - inStock: false yapılırsa "Tükendi" görünür ve sepete eklenemez.
   NOT: Aşağıdaki gramajlar ve açıklamalar ÖRNEKTİR; gerçek bilgilerinizle güncelleyin.
   ============================================================ */
window.BM_PRODUCTS = [
  {
    id: "puren-bali",
    name: "Püren Balı",
    category: "bal",
    emoji: "🍯",
    image: "",
    featured: true,
    badge: "Öne çıkan",
    short: "Koyu renkli, yoğun aromalı, doğal süzme püren balı.",
    description:
      "Püren çalısı çiçeklerinden elde edilen, koyu kehribar renkli, kendine has aromalı bal. Kahvaltıda, ekmeğin üzerinde ya da sıcak içeceklerle tüketebilirsiniz. Ürün ayrıntılarını (hasat dönemi, süzme/petek bilgisi) bu alandan güncelleyebilirsiniz.",
    tags: ["Doğal", "Süzme"],
    variants: [
      { id: "450", label: "450 g", price: null, inStock: true },
      { id: "900", label: "900 g", price: null, inStock: true },
    ],
  },
  {
    id: "ev-yapimi-manti",
    name: "Ev Yapımı Mantı",
    category: "ev-yapimi",
    emoji: "🥟",
    image: "",
    featured: true,
    badge: "El yapımı",
    short: "El açması hamurla hazırlanan, dondurulmuş ev mantısı.",
    description:
      "El açması hamur ve yöresel iç harçla hazırlanan ev yapımı mantı. Dondurulmuş olarak gönderilir. İçerik ve saklama bilgilerini bu alandan güncelleyebilirsiniz.",
    tags: ["Ev yapımı", "Dondurulmuş"],
    variants: [
      { id: "500", label: "500 g", price: null, inStock: true },
      { id: "1000", label: "1 kg", price: null, inStock: true },
    ],
  },
  {
    id: "biber-salcasi",
    name: "Ev Yapımı Biber Salçası",
    category: "salca",
    emoji: "🌶️",
    image: "",
    featured: true,
    badge: "",
    short: "Güneşte kurutulmuş, katkısız geleneksel biber salçası.",
    description:
      "Mevsiminde toplanan biberlerden geleneksel yöntemle hazırlanan salça. Tatlı ya da acı seçenekleri eklemek için varyant bölümünü kullanabilirsiniz.",
    tags: ["Ev yapımı", "Geleneksel"],
    variants: [
      { id: "tatli-700", label: "Tatlı · 700 g", price: null, inStock: true },
      { id: "aci-700", label: "Acı · 700 g", price: null, inStock: true },
    ],
  },
  {
    id: "domates-salcasi",
    name: "Ev Yapımı Domates Salçası",
    category: "salca",
    emoji: "🍅",
    image: "",
    featured: true,
    badge: "",
    short: "Yoğun kıvamlı, doğal tadında geleneksel domates salçası.",
    description:
      "Olgun domateslerden geleneksel yöntemle hazırlanan, yoğun kıvamlı salça. Yemeklerinize ev tadı katar.",
    tags: ["Ev yapımı", "Geleneksel"],
    variants: [
      { id: "700", label: "700 g", price: null, inStock: true },
      { id: "1500", label: "1,5 kg", price: null, inStock: true },
    ],
  },
];

window.BM_CATEGORIES = [
  { id: "bal", name: "Bal", emoji: "🍯", text: "Püren balı ve doğal bal çeşitleri" },
  { id: "ev-yapimi", name: "Ev Yapımı", emoji: "🥟", text: "Mantı ve el emeği lezzetler" },
  { id: "salca", name: "Salça", emoji: "🍅", text: "Biber ve domates salçaları" },
];
