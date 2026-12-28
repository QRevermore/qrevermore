import type { MorePagesContent } from './types.ts';

export const tr: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'Konuşma balonu biçimli çerçevede “Bize yazın” yazan yeşil QR kod.',
      caption: 'Balon çerçevesinde bir WhatsApp kodu; bu araçla yapıldı.',
    },
    start: 'Bu tasarım ve çıkartma sayfasıyla başlayın',
    uses: {
      title: 'WhatsApp QR kodu nerede işe yarar?',
      items: [
        {
          name: 'Paket servis',
          text: 'Poşetin veya kutunun üstünde: “Merhaba, yine sipariş vermek istiyorum”. Müdavimler telefonda beklemez.',
        },
        {
          name: 'Vitrin',
          text: 'Dükkân kapalıyken biri fiyat veya beden sorar, siz sabah yanıtlarsınız.',
        },
        {
          name: 'Usta ve servisler',
          text: 'Araçta veya faturada: müşteri, siz yola çıkmadan arızanın fotoğrafını gönderir.',
        },
        {
          name: 'Günlük kiralık ev',
          text: 'Buzdolabının üstünde: misafir tek taramayla size ulaşır, evin adı mesajda hazırdır.',
        },
      ],
    },
    detail: {
      title: 'İlk mesaja ne yazmalı?',
      items: [
        {
          name: 'Sipariş almak için',
          text: '“Merhaba, gelip almak üzere sipariş vermek istiyorum, saat…”',
        },
        {
          name: 'Fiyat teklifi için',
          text: '“Merhaba, … için fiyat almak istiyorum. Fotoğrafı ekliyorum.”',
        },
        {
          name: 'Sizi nerede gördüklerini bilmek için',
          text: '“Merhaba, istasyondaki afişinizi gördüm.” Her yer için ayrı mesajlı ayrı bir kod yapın.',
        },
      ],
    },
    faq: [
      {
        q: 'Kod taranınca mesaj kendiliğinden gider mi?',
        a: 'Hayır. WhatsApp hazır metinle açılır ve kişi metni değiştirebilir. Gönder’e basılana kadar hiçbir şey gitmez.',
      },
      {
        q: 'QR kod bir WhatsApp grubunu açabilir mi?',
        a: 'Evet, ama Bağlantı türüyle: grup ayarlarından davet bağlantısını kopyalayıp yapıştırın. Kodu tarayan herkes katılmak isteyebilir, bu yüzden yalnızca güvendiğiniz yerlere asın.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'Çerçevesinde “Kişiyi kaydetmek için tarayın” yazan koyu renkli QR kod.',
      caption: 'Kartvizite hazır bir kişi kodu; bu araçla yapıldı.',
    },
    start: 'Bu tasarım ve baskıya hazır kartvizitle başlayın',
    uses: {
      title: 'İletişim bilgisi QR kodu nereye konur?',
      items: [
        {
          name: 'Kartvizit',
          text: 'Arka yüze koyun, ön yüz sade kalsın. Kart kaybolsa bile numaranız telefonda durur.',
        },
        {
          name: 'Fuar yaka kartı',
          text: 'Ziyaretçiler yaka kartını veya standı tarar, gürültüde kimse e-posta adresi hecelemez.',
        },
        {
          name: 'E-posta imzası',
          text: 'Sizi bilgisayarda okuyan kişi ekranı tarar ve bilgileriniz telefonuna geçer.',
        },
        { name: 'Resepsiyon', text: 'Şirketin santrali, adresi ve web sitesi tek kodda.' },
      ],
    },
    detail: {
      title: 'Hangi bilgileri eklemeliyim?',
      items: [
        { name: 'Her zaman', text: 'Ad, soyad, cep telefonu ve e-posta.' },
        {
          name: 'İş için',
          text: 'Şirket, unvan ve web sitesi: sizi nereden tanıdıklarını hatırlatır.',
        },
        {
          name: 'Yalnızca gerekiyorsa',
          text: 'Posta adresi ve not. Her bilgi yeni noktalar ekler, sık bir kod da kartta daha çok yer ister.',
        },
      ],
    },
    faq: [
      {
        q: 'Kişi kartına fotoğrafımı ekleyebilir miyim?',
        a: 'Kodun içine olmaz: fotoğraf çok büyüktür. Bunun yerine profil sayfanızın bağlantısını web sitesi alanına yazın.',
      },
      {
        q: 'iPhone ve Android’de çalışır mı?',
        a: 'Evet. Kamera kişiyi tanır ve kaydetmeyi önerir, uygulama yüklemek gerekmez.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'Beş yıldızlı çerçevede “Yorum yapmak için tarayın” yazan QR kod.',
      caption: 'Yıldızlar çerçevesinde bir yorum kodu; bu araçla yapıldı.',
    },
    start: 'Bu tasarım ve çıkartma sayfasıyla başlayın',
    uses: {
      title: 'Yorum kodunu nereye koymalıyım?',
      items: [
        { name: 'Restoran', text: 'Hesapla birlikte, yemeğin tadı hâlâ damaktayken.' },
        {
          name: 'Kuaför',
          text: 'Aynanın veya kasanın yanında, “Beğendiniz mi?” sorusunun hemen ardından.',
        },
        { name: 'Oto servis', text: 'Faturada, “Sorun çözüldü mü?” gibi kısa bir cümleyle.' },
        {
          name: 'İnternet mağazası',
          text: 'Hiç yüz yüze gelmediğiniz müşteriler için paketin içindeki kartta.',
        },
      ],
    },
    detail: {
      title: 'Google yorum bağlantımı nasıl bulurum?',
      ordered: true,
      items: [
        {
          name: 'Profilinizi açın',
          text: 'Bilgisayarda, işletmenizi yöneten Google hesabıyla oturum açın ve İşletme Profilinize gidin.',
        },
        {
          name: 'Yorumları açın',
          text: '“Yorumları oku”yu, ardından “Daha fazla yorum alın”ı seçin.',
        },
        {
          name: 'Bağlantıyı kopyalayın',
          text: 'Bağlantının yanındaki “Kopyala”yı seçin ve yukarıdaki forma yapıştırın.',
        },
      ],
    },
    faq: [
      {
        q: 'Google zaten bir QR kod veriyor. Neden yenisini yapayım?',
        a: 'Google’ın kodu aynı sayfayı açar ve iyi çalışır. Burada kendi renklerinizi, ne yapılacağını söyleyen bir çerçeveyi ve baskıya hazır bir sayfayı eklersiniz.',
      },
      {
        q: 'Yorum karşılığında indirim yapabilir miyim?',
        a: 'Hayır. Google, bir yorumun yazılması, değiştirilmesi veya silinmesi için ödül vermeyi sahte etkileşim sayar ve profilinizi kısıtlayabilir.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'Bilet biçimli çerçevede “Etkinlik için tarayın” yazan QR kod.',
      caption: 'Bilet çerçevesinde bir etkinlik kodu; bu araçla yapıldı.',
    },
    start: 'Bu tasarım ve masa kartıyla başlayın',
    uses: {
      title: 'QR kod bir etkinlikte ne işe yarar?',
      items: [
        {
          name: 'Öncesinde',
          text: 'Afişte: insanlar tarihi kaydeder veya ilgilendikleri anda bilet sayfasını açar.',
        },
        {
          name: 'Girişte',
          text: 'Panoda: program, plan veya Wi-Fi; kâğıt dağıtmaya gerek kalmaz.',
        },
        { name: 'Sırasında', text: 'Masalarda: konuklar fotoğraflarını ortak albüme ekler.' },
        { name: 'Sonrasında', text: 'Son slaytta: sunumun kendisi veya görüş toplama formu.' },
      ],
    },
    detail: {
      title: 'Hangi türü seçmeliyim?',
      items: [
        {
          name: 'Tarihi kaydettirmek için: Etkinlik',
          text: 'Gün, saat ve yer kodun içindedir ve internet olmasa da telefonun takvimine eklenir.',
        },
        { name: 'Bilet için: Bağlantı', text: 'Bilet veya kayıt sayfanızın adresini yapıştırın.' },
        {
          name: 'Program için: Bağlantı',
          text: 'Bir sayfanın veya çevrim içi PDF’in adresini yapıştırın. Adres aynı kaldıkça baskıdan sonra da düzeltebilirsiniz.',
        },
        {
          name: 'Fotoğraf toplamak için: Bağlantı',
          text: 'Konukların fotoğraf ekleyebildiği ortak bir albüm oluşturun ve davet bağlantısını yapıştırın.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: 'Tek kod hem tarihi kaydedip hem bilet satabilir mi?',
        a: 'Doğrudan olmaz: bir kod tek iş yapar. İki düğmeyi etkinlik sayfanıza koyun veya altında açık bir yazı olan iki kod basın.',
      },
      {
        q: 'Her konuk için ayrı bilet yapabilir miyim?',
        a: 'Toplu oluşturucu benzersiz kodlardan bir liste yapar, ama QRevermore bunları kapıda denetlemez. Ücretli giriş için bir bilet hizmeti kullanın.',
      },
    ],
  },
};
