import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Scale, FileText, UserCheck, AlertTriangle, Mail, Phone } from 'lucide-react';

export default function KVKKCompliance() {
  const sections = [
    {
      icon: FileText,
      title: '1. Veri Sorumlusu (Data Controller)',
      content: `BYZAS Chauffeur Driven olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusu sıfatıyla hareket etmekteyiz.

      Şirket Bilgileri:
      • Ticaret Unvanı: BYZAS Chauffeur Driven
      • Adres: Elmadag District, Istanbul, Turkey
      • E-posta: info@chauffeurdrive.info
      • Telefon: +90 (543) 480 8877`,
    },
    {
      icon: UserCheck,
      title: '2. İşlenen Kişisel Veriler (Personal Data Processed)',
      content: `Hizmetlerimizi sunmak amacıyla aşağıdaki kişisel verilerinizi işlemekteyiz:

      Kimlik Bilgileri:
      • Ad, soyad
      • T.C. Kimlik Numarası (gerekli durumlarda)
      • Pasaport numarası (yabancı müşteriler için)

      İletişim Bilgileri:
      • Telefon numarası
      • E-posta adresi
      • Adres bilgileri

      Rezervasyon Bilgileri:
      • Alış-bırakış noktaları
      • Tarih ve saat bilgileri
      • Seyahat tercihleri

      Finansal Bilgiler:
      • Ödeme bilgileri (güvenli üçüncü taraf ödeme sistemleri aracılığıyla)
      • Fatura bilgileri

      Teknik Veriler:
      • IP adresi
      • Çerez verileri
      • Tarayıcı bilgileri`,
    },
    {
      icon: Scale,
      title: '3. Kişisel Verilerin İşlenme Amaçları (Processing Purposes)',
      content: `Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:

      • Rezervasyon işlemlerinin gerçekleştirilmesi
      • Müşteri memnuniyeti ve hizmet kalitesinin artırılması
      • Yasal yükümlülüklerin yerine getirilmesi
      • İletişim faaliyetlerinin yürütülmesi
      • Ödeme işlemlerinin güvenli şekilde yapılması
      • Acil durumlarda iletişim sağlanması
      • Hizmet güvenliğinin sağlanması
      • Ticari ve iş stratejilerinin belirlenmesi ve uygulanması
      • Müşteri şikayetlerinin ve sorunlarının çözümlenmesi`,
    },
    {
      icon: AlertTriangle,
      title: '4. Veri Saklama Süreleri (Data Retention)',
      content: `Kişisel verileriniz, işleme amacının gerekli kıldığı süre boyunca ve ilgili mevzuatta öngörülen süreler dahilinde saklanmaktadır:

      • Rezervasyon Kayıtları: Hizmet tamamlandıktan sonra 10 yıl
      • Finansal Kayıtlar: Vergi mevzuatı gereği 10 yıl
      • İletişim Kayıtları: İlgili olduğu süre boyunca
      • Pazarlama İzinleri: İzin geri alınıncaya kadar
      • Güvenlik Kayıtları: 6 ay

      Saklama süreleri sona erdiğinde, kişisel verileriniz güvenli şekilde imha edilir.`,
    },
  ];

  const rights = [
    {
      title: 'Bilgi Talep Etme',
      description: 'Kişisel verilerinizin işlenip işlenmediğini öğrenme hakkı',
    },
    {
      title: 'Bilgi İsteme',
      description: 'İşlenmişse buna ilişkin bilgi talep etme hakkı',
    },
    {
      title: 'Amaç Öğrenme',
      description: 'Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme',
    },
    {
      title: 'Aktarım Bilgisi',
      description: 'Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme',
    },
    {
      title: 'Düzeltme',
      description: 'Kişisel verilerin eksik veya yanlış işlenmiş olması halinde bunların düzeltilmesini isteme',
    },
    {
      title: 'Silme/İmha',
      description: 'İşlenme şartlarının ortadan kalkması halinde kişisel verilerin silinmesini veya yok edilmesini isteme',
    },
    {
      title: 'Bildirim Talep',
      description: 'Düzeltme, silme veya yok edilme işlemlerinin kişisel verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme',
    },
    {
      title: 'İtiraz',
      description: 'İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonuç doğması halinde itiraz etme',
    },
    {
      title: 'Tazminat',
      description: 'Kanuna aykırı veri işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme',
    },
  ];

  return (
    <div className="pt-20">
      <Helmet>
        <title>KVKK Aydınlatma Metni | BYZAS Chauffeur Driven</title>
        <meta
          name="description"
          content="BYZAS KVKK Aydınlatma Metni - 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerinizin işlenmesi hakkında bilgilendirme."
        />
        <link rel="canonical" href="https://byzas.co/kvkk-compliance" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-midnight-blue via-darker-blue to-midnight-blue">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="flex justify-center mb-6">
            <Scale className="h-16 w-16 text-brushed-gold" />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            KVKK Aydınlatma Metni
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            6698 Sayılı Kişisel Verilerin Korunması Kanunu Kapsamında Bilgilendirme
          </p>
          <p className="text-sm text-gray-400 mt-4">Son Güncelleme: 25 Aralık 2025</p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-darker-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">Giriş</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              BYZAS Chauffeur Driven olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu
              ("KVKK") kapsamındaki yükümlülüklerimizi en üst seviyede yerine getirmek için azami
              hassasiyeti göstermekteyiz. Bu aydınlatma metni, kişisel verilerinizin nasıl
              toplandığı, işlendiği, saklandığı ve korunduğu hakkında sizi bilgilendirmek amacıyla
              hazırlanmıştır.
            </p>
            <p className="text-gray-300 leading-relaxed">
              KVKK'nın 10. maddesi uyarınca, veri sorumlusu sıfatıyla, kişisel verilerinizin
              işlenmesine ilişkin olarak sizleri bilgilendirmek isteriz.
            </p>
          </motion.div>

          {/* Policy Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <section.icon className="h-8 w-8 text-brushed-gold flex-shrink-0 mt-1" />
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white mb-4">
                      {section.title}
                    </h2>
                    <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Rights Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <div className="flex items-start space-x-4 mb-6">
              <UserCheck className="h-8 w-8 text-brushed-gold flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-display font-bold text-white mb-4">
                  5. Veri Sahibi Olarak Haklarınız (Your Rights as Data Subject)
                </h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  KVKK'nın 11. maddesi uyarınca, aşağıdaki haklara sahipsiniz:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rights.map((right, index) => (
                    <div
                      key={index}
                      className="bg-darker-blue border border-gray-700 rounded-lg p-4"
                    >
                      <h3 className="text-brushed-gold font-semibold mb-2">{right.title}</h3>
                      <p className="text-gray-300 text-sm">{right.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Application Procedure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              6. Başvuru Yöntemi (Application Method)
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              KVKK kapsamındaki haklarınızı kullanmak için aşağıdaki yöntemlerle başvurabilirsiniz:
            </p>
            <div className="space-y-4">
              <div className="bg-darker-blue border border-gray-700 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-3 flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-brushed-gold" />
                  <span>E-posta ile Başvuru</span>
                </h3>
                <p className="text-gray-300 mb-2">
                  Kayıtlı Elektronik Posta (KEP) adresi veya şirketimize daha önce bildirdiğiniz ve
                  sistemimizde kayıtlı bulunan elektronik posta adresinizi kullanarak:
                </p>
                <a
                  href="mailto:info@chauffeurdrive.info"
                  className="text-brushed-gold hover:text-brushed-gold/80 transition-default"
                >
                  info@chauffeurdrive.info
                </a>
              </div>

              <div className="bg-darker-blue border border-gray-700 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-3 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-brushed-gold" />
                  <span>Yazılı Başvuru</span>
                </h3>
                <p className="text-gray-300 mb-2">
                  Başvuru formunu doldurarak ıslak imzalı bir nüshasını aşağıdaki adrese
                  iletebilirsiniz:
                </p>
                <p className="text-white">BYZAS Chauffeur Driven</p>
                <p className="text-gray-300">Elmadag District, Istanbul, Turkey</p>
              </div>

              <div className="bg-darker-blue border border-gray-700 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-3 flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-brushed-gold" />
                  <span>Telefon ile Bilgi Alımı</span>
                </h3>
                <p className="text-gray-300 mb-2">
                  Başvuru prosedürü hakkında bilgi almak için:
                </p>
                <a
                  href="tel:+905434808877"
                  className="text-brushed-gold hover:text-brushed-gold/80 transition-default"
                >
                  +90 (543) 480 8877
                </a>
              </div>
            </div>
          </motion.div>

          {/* Response Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              7. Başvuru Değerlendirme Süresi (Response Time)
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Başvurularınız, talebin niteliğine göre en kısa sürede ve en geç 30 (otuz) gün içinde
              ücretsiz olarak sonuçlandırılacaktır. Ancak, işlemin ayrıca bir maliyeti
              gerektirmesi halinde, Kişisel Verileri Koruma Kurulu tarafından belirlenen tarifedeki
              ücret alınabilir.
            </p>
          </motion.div>

          {/* Data Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              8. Veri Güvenliği (Data Security)
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Kişisel verilerinizin güvenliğini sağlamak için gerekli teknik ve idari tedbirleri
              almaktayız:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>SSL/TLS şifreleme protokolleri kullanımı</li>
              <li>Güvenli sunucularda veri saklama</li>
              <li>Düzenli güvenlik denetimleri ve güncellemeleri</li>
              <li>Yetkili personel tarafından sınırlı erişim</li>
              <li>Çalışan eğitimleri ve gizlilik taahhütnameleri</li>
              <li>Fiziksel güvenlik önlemleri</li>
            </ul>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <div className="flex items-start space-x-4">
              <Mail className="h-8 w-8 text-brushed-gold flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-display font-bold text-white mb-4">
                  9. İletişim (Contact)
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  KVKK kapsamındaki haklarınız veya kişisel verilerinizin işlenmesi ile ilgili
                  sorularınız için bizimle iletişime geçebilirsiniz:
                </p>
                <div className="space-y-2 text-gray-300">
                  <p>
                    <strong className="text-white">E-posta:</strong>{' '}
                    <a
                      href="mailto:info@chauffeurdrive.info"
                      className="text-brushed-gold hover:text-brushed-gold/80 transition-default"
                    >
                      info@chauffeurdrive.info
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Telefon:</strong>{' '}
                    <a
                      href="tel:+905434808877"
                      className="text-brushed-gold hover:text-brushed-gold/80 transition-default"
                    >
                      +90 (543) 480 8877
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">WhatsApp:</strong>{' '}
                    <a
                      href="https://wa.me/905332262326"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brushed-gold hover:text-brushed-gold/80 transition-default"
                    >
                      +90 (533) 226 2326
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Adres:</strong> Elmadag District, Istanbul,
                    Turkey
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
