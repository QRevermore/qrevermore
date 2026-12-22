import type { CompareContent } from './types.ts';

export const tr: CompareContent = {
  title: 'Ücretsiz QR kod oluşturucu karşılaştırması',
  description:
    'Hesap, süre, dosya biçimleri, değiştirilebilir bağlantı: QRevermore ve altı ücretsiz oluşturucunun sundukları, her bilgi resmî sayfasına bağlı.',
  h1: 'Ücretsiz QR kod oluşturucu karşılaştırması',
  intro:
    'Hesap gerektirmeyen ve süresi dolmayan bir kod için statik kod yeterlidir ve birçok araç bunu ücretsiz yapar. Fark, aldığınız dosyalarda, içeriğinizin nereye gittiğinde ve ücretli müşterilere ayrılanlardadır.',
  disclosure:
    'QRevermore’u biz yapıyoruz; bu sayfayı bunu bilerek okuyun. Yalnızca her ürünün kendi sitesinde söylediklerini, bağlantısı ve kontrol tarihiyle yazıyoruz. Doğrulayamadıklarımızı eklemedik.',
  source: 'Kaynak',
  checked: 'kontrol tarihi: {date}',
  ours: {
    title: 'QRevermore ne yapar, ne yapmaz',
    items: [
      'Ücretsiz; hesap, filigran ve kod sayısı sınırı yok.',
      'Yalnızca statik kodlar: bağlantınız yönlendirme olmadan kodun içindedir, yani süresi dolacak bir şey yoktur.',
      'PNG, JPEG, WebP, SVG, PDF ve EPS; hepsi renkleriniz, logonuz ve çerçevenizle.',
      'Kod tarayıcınızda oluşturulur: yazdıklarınız bir sunucuya gönderilmez. Kaynak kodu herkese açıktır.',
      'Yapamadığı: basılmış bir kodun hedefini değiştirmek veya kaç kez tarandığını göstermek.',
    ],
  },
  choose: {
    title: 'Ne zaman başka bir araç daha iyi?',
    items: [
      'Baskıdan sonra bağlantıyı değiştirmeniz gerekiyorsa: Canva veya ücretli bir Bitly planı gibi dinamik kod sunan bir araç seçin ve ödemeyi bırakırsanız kodlara ne olacağına bakın.',
      'Tarama istatistiği istiyorsanız: Bitly’nin ücretli planlarında ve Canva Business veya Enterprise’da vardır.',
      'Afişin veya el ilanının tamamını tasarlıyorsanız: Adobe Express ve Canva kodu doğrudan tasarıma yerleştirir.',
      'İçeriğiniz değişmiyorsa veya kendi sayfanıza gidiyorsa: QRevermore’dan veya başka bir araçtan ücretsiz bir statik kod yeterlidir.',
    ],
  },
  others: 'Diğer oluşturucular ne sunuyor',
  cta: 'Ücretsiz QR kod oluştur',
  facts: {
    'adobe-free':
      'Ücretsizdir ve kodlarının süresi dolmaz. Statiktirler: yeni adres için yeni kod gerekir.',
    'adobe-files': 'Renkleriniz ve logonuzla PNG, JPEG veya PDF olarak indirilir.',
    'bitly-free': 'Ücretsiz plan ayda 2 QR kod ve sınırsız tarama verir.',
    'bitly-paid':
      'Ücretsiz kodlar PNG, JPEG veya SVG olarak indirilir. Logo eklemek, hedefi değiştirmek ve tarama istatistikleri ücretli plan ister.',
    'canva-dynamic': 'Statik kodlar ve bağlantısı sonradan değiştirilebilen dinamik kodlar yapar.',
    'canva-files': 'Kodu PNG, JPG, SVG veya PDF olarak kaydeder.',
    'canva-paid':
      'Canva logosu yerine kendi simgenizi koymak ve tarama istatistikleri Canva Business veya Enterprise ister.',
    'goqr-files': 'PNG, JPG, GIF, SVG, EPS veya PDF olarak indirilir.',
    'goqr-data':
      'Sitesinde yapılan kodları analiz etmediğini ve görselleri yaklaşık 30 saniye tuttuğunu belirtir.',
    'qrcg-static': 'Temel statik kodlar ücretsizdir, hesap istemez ve süresi dolmaz.',
    'qrcg-files': 'Hesapsız indirme JPG’dir. PNG, SVG ve EPS için hesap gerekir.',
    'qrcg-trial':
      'Dinamik kodlar 14 günlük denemeyle gelir. Deneme bitince devre dışı kalır ve sayfanıza götürmez.',
    'monkey-free': 'Statik kodlar işletmeler için de ücretsizdir ve süresi dolmaz.',
    'monkey-files':
      'PNG, SVG, PDF veya EPS olarak indirilir. PDF ve EPS dosyalarında logo ve tasarım bulunmaz.',
  },
};
