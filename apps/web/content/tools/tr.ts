import type { ToolPagesContent } from './types.ts';

export const tr: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'Ücretsiz logolu QR kod oluşturucu',
    description:
      'Logonuzu QR kodun ortasına yerleştirin ve hâlâ tarandığını hemen görün. Ücretsiz, üyeliksiz, filigransız; görseliniz cihazınızda kalır.',
    h1: 'Logolu QR kod oluşturucu',
    name: 'Logolu QR kod',
    card: 'Logonuz ortada, anında kontrol edilir.',
    intro:
      'Logonuzu aşağıya bırakın, kodun ortasına yerleşsin. Oluşturucu, logoya yer açmak için kodu güçlendirir, ardından sonucu geri okuyup telefonların tarayıp tarayamayacağını söyler.',
    how: {
      title: 'Logomu QR koda nasıl eklerim?',
      steps: [
        'Bağlantınızı yapıştırın veya başka bir içerik türü seçin.',
        'Logo sekmesinde görselinizi ekleyin ya da bir simge seçin, sonra boyutunu ayarlayın.',
        '“Kontrol edildi: taranıyor” yazısını bekleyin, ardından kodu PNG, SVG veya PDF olarak indirin.',
      ],
    },
    tips: {
      title: 'Dosya, boyut ve kontrol başarısız olursa yapılacaklar',
      items: [
        'Dosya: PNG, JPEG, WebP, GIF veya SVG. Önce logonun çevresindeki boşluğu kırpın: kodu daha fazla kapatmadan daha büyük görünür.',
        'Boyut: başlangıç değeri olan genişliğin %22’si ile başlayın. Kaydırıcı %30’da durur, çünkü daha büyük bir logo çok fazla noktayı kapatır.',
        'Kontrol başarısız mı? Önerilen düzeltmeye tıklayın. Öneri yoksa bağlantıyı kısaltın: daha az noktalı bir kod logoyu daha iyi kaldırır.',
      ],
    },
    faq: [
      {
        q: 'Logom bir yere yükleniyor mu?',
        a: 'Hayır. Görseli tarayıcınız açar ve kodun içine çizer. Ne logo ne de bağlantı bir sunucuya gönderilir.',
      },
      {
        q: 'Hata düzeltmeyi kendim mi ayarlamalıyım?',
        a: 'Hayır. Logo eklediğinizde en güçlü düzey olan H’ye geçer, logoyu kaldırdığınızda normale döner. Gelişmiş seçeneklerden yine de bir düzey seçebilirsiniz.',
      },
      {
        q: 'Geniş bir logo veya şirketin tam adını kullanabilir miyim?',
        a: 'Evet, ancak bir kareye sığacak şekilde küçültülür ve harfler ufalır. Simge veya baş harfler daha kolay tanınır; tam ad çerçeveye yazılabilir.',
      },
    ],
  },
};
