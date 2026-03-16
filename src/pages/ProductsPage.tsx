import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/layouts/Navigation';
import { Footer } from '@/components/layouts/Footer';
import { ASSETS } from '@/config/assets';
import { ChevronRight, Shield, Eye, Zap, Radio, Crosshair, Cpu } from 'lucide-react';

const PRODUCTS = [
  {
    id: "thermal",
    category: "Algılama",
    name: "Termal Hedef Sistemi T-9X",
    tagline: "Gece Görmede Sınır Tanımaz",
    desc: "Yüksek çözünürlüklü soğutmasız termal kamera dizisi ve yapay zeka destekli hedef tanıma motoruyla donatılmış, gece ve olumsuz hava koşullarında kesintisiz gözetleme sağlayan saha çözümü.",
    img: ASSETS.products.thermal,
    icon: Eye,
    specs: [
      { l: "Algılama Menzili", v: "12 KM" },
      { l: "Çözünürlük", v: "1280×1024" },
      { l: "Yenileme Hızı", v: "60 Hz" },
      { l: "Çalışma Sıcaklığı", v: "-40°C / +70°C" },
    ],
    tags: ["Termal", "Gece Görüş", "AI Hedefleme"],
  },
  {
    id: "armor",
    category: "Koruma",
    name: "Modüler Zırh Kiti MAK-5",
    tagline: "Sahaya Hazır Ballistik Koruma",
    desc: "STANAG 4569 Seviye 4 balistik koruma sunan, hafif kompozit panel sistemiyle mevcut araçlara 4 saatte monte edilebilen modüler zırh çözümü. IED ve RPG tehditlerine karşı optimize edilmiştir.",
    img: ASSETS.products.armor,
    icon: Shield,
    specs: [
      { l: "Koruma Seviyesi", v: "STANAG L4" },
      { l: "Panel Ağırlığı", v: "28 kg/m²" },
      { l: "Montaj Süresi", v: "4 Saat" },
      { l: "Uyumlu Araç", v: "MRAP / 4x4 / 6x6" },
    ],
    tags: ["Ballistik", "IED", "Modüler"],
  },
  {
    id: "surveillance",
    category: "Gözetleme",
    name: "Saha Gözetleme Ağı SGN-360",
    tagline: "360° Sürekli Alan Hakimiyeti",
    desc: "Çoklu sensör füzyonuyla çalışan, yapay zeka anomali tespiti ve otomatik alarm sistemiyle donatılmış dağıtık gözetleme ağı. Komuta merkezine şifreli gerçek zamanlı görüntü aktarımı sağlar.",
    img: ASSETS.products.surveillance,
    icon: Radio,
    specs: [
      { l: "Kapsama Açısı", v: "360°" },
      { l: "Sensör Füzyonu", v: "Optik + LIDAR + IR" },
      { l: "İletişim", v: "AES-256 Şifreli" },
      { l: "Özerk Süre", v: "72 Saat" },
    ],
    tags: ["Gözetleme", "Sensör Füzyonu", "Ağ"],
  },
  {
    id: "uav",
    category: "İHA",
    name: "Otonom İHA Platformu UAX-7",
    tagline: "Keşiften Müdahaleye Tek Platform",
    desc: "Hibrit dikey kalkış kapasiteli, yapay zeka güdümlü otonom insansız hava aracı. Uzun menzilli keşif, elektronik harp ve gerektiğinde manevra kabiliyetiyle çok görevli operasyon profili sunar.",
    img: ASSETS.products.uav,
    icon: Zap,
    specs: [
      { l: "Uçuş Süresi", v: "8 Saat" },
      { l: "Menzil", v: "250 KM" },
      { l: "Tavan", v: "5.000 m" },
      { l: "Yük Kapasitesi", v: "15 KG" },
    ],
    tags: ["İHA", "Otonom", "Hibrit VTOL"],
  },
  {
    id: "weapon",
    category: "Silah Sistemleri",
    name: "Uzaktan Kumandali Silah İstasyonu UKSI-12",
    tagline: "Personel Riske Atmadan Ateş Üstünlüğü",
    desc: "Tam stabilize, açık istasyonlu uzaktan kumandalı silah sistemi. Milimetrik hedefleme radarı, termal kanal ve çoklu silah konfigürasyonuyla düşük yoğunluklu çatışmadan yüksek yoğunluklu ortamlara kadar etkin çözüm.",
    img: ASSETS.products.weapon,
    icon: Crosshair,
    specs: [
      { l: "Kalibre", v: "7.62 / 12.7 / 40mm" },
      { l: "Hedefleme", v: "Termal + Radar" },
      { l: "Tepki Süresi", v: "< 1.2 sn" },
      { l: "Uzak Kontrol", v: "2 KM" },
    ],
    tags: ["UKSS", "Termal", "Çift Kanal"],
  },
  {
    id: "c2",
    category: "Komuta & Kontrol",
    name: "Taktik Komuta Sistemi TKS-X",
    tagline: "Sahayı Gerçek Zamanlı Yönet",
    desc: "Tüm Neosis platformlarını tek ekrandan yöneten taktik komuta ve kontrol yazılımı. AI destekli durum değerlendirmesi, otonom görev planlama ve güvenli çok kanallı iletişim altyapısıyla saha hakimiyeti sağlar.",
    img: ASSETS.products.c2,
    icon: Cpu,
    specs: [
      { l: "Platform Desteği", v: "256 Eş Zamanlı" },
      { l: "Gecikme", v: "< 50 ms" },
      { l: "Şifreleme", v: "AES-256 / NATO" },
      { l: "Çalışma Ortamı", v: "Çevrimdışı Destekli" },
    ],
    tags: ["C2", "Yazılım", "Otonom"],
  },
];

const CATEGORIES = ["Tümü", "Algılama", "Koruma", "Gözetleme", "İHA", "Silah Sistemleri", "Komuta & Kontrol"];

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [activeProduct, setActiveProduct] = useState<string | null>(null);

  const filtered = activeCategory === "Tümü"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  const detail = PRODUCTS.find(p => p.id === activeProduct);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <header className="relative pt-32 pb-20 overflow-hidden min-h-[55vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={ASSETS.products.thermal} alt="Ürünler" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">
              Savunma Sistemleri
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-[0.9]">
              Ürün <br /><span className="text-primary italic">Kataloğu</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Termal sistemlerden zırhlı korumaya, insansız platformlardan komuta çözümlerine kadar tam spektrum savunma teknolojileri.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Kategori filtresi */}
      <section className="py-6 border-b border-border/30 sticky top-20 bg-background/90 backdrop-blur-md z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-xs uppercase tracking-widest font-bold border transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border/50 text-muted-foreground hover:border-primary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Ürün grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setActiveProduct(activeProduct === product.id ? null : product.id)}
                className="group cursor-pointer border border-border/50 bg-card overflow-hidden hover:border-primary/50 transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary/90 text-primary-foreground text-[9px] uppercase tracking-widest">
                      {product.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="w-10 h-10 bg-primary/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-primary border border-primary/30">
                      <product.icon size={20} />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{product.tagline}</p>
                  <h3 className="text-lg font-black uppercase tracking-tight mb-3">{product.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">{product.desc}</p>

                  {/* Expand: specs */}
                  <motion.div
                    initial={false}
                    animate={{ height: activeProduct === product.id ? 'auto' : 0, opacity: activeProduct === product.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border/50 pt-4 mt-2 grid grid-cols-2 gap-3 mb-4">
                      {product.specs.map((s, si) => (
                        <div key={si}>
                          <p className="text-[9px] uppercase tracking-widest text-muted-foreground">{s.l}</p>
                          <p className="text-sm font-bold text-primary">{s.v}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {product.tags.map(t => (
                        <span key={t} className="text-[9px] px-2 py-0.5 border border-border/50 text-muted-foreground uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                    <ChevronRight
                      size={16}
                      className={`text-primary transition-transform ${activeProduct === product.id ? 'rotate-90' : ''}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary/5 border-t border-border/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
            Özel <span className="text-primary italic">Konfigürasyon</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
            Operasyonel ihtiyaçlarınıza özel ürün konfigürasyonu ve entegrasyon çözümleri için teknik ekibimizle iletişime geçin.
          </p>
          <Button size="lg" className="rounded-none px-10 py-7 font-bold uppercase tracking-widest text-lg">
            Teklif İste <ChevronRight className="ml-2" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductsPage;
