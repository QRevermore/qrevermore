import type { StudyContent } from './types.ts';

export const tr: StudyContent = {
  title: 'Ücretsiz denemeden sonra QR kodlar: test',
  description:
    'Yedi araç, her ücretsiz denemede oluşturulan ve deneme bitince yeniden taranan birer QR kod: yöntem, tarihler, sonuç tablosu ve ham veriler.',
  h1: 'Ücretsiz deneme bitince QR koda ne olur?',
  intro:
    'Bazı araçlar ücretsiz deneme sunar ve bu sürede oluşturulan kodlar deneme bitince değişebilir. Bir kişinin ne gördüğünü öğrenmek için her araçta bir kod oluşturuyor ve denemeden sonra yeniden tarıyoruz.',
  disclosure:
    'Yalnızca statik kod oluşturan ücretsiz QRevermore’u biz yapıyoruz: bu sayfayı bunu bilerek okuyun. Burada puan değil, bilgi ve tarih var. Kodları çalışmaya devam eden araçlar diğerleriyle tamamen aynı şekilde gösterilir.',
  pending: 'Hazırlanıyor: henüz hiçbir kod yeniden taranmadı, bu yüzden bu sayfada sonuç yok.',
  chosen: {
    title: 'Hangi araçlar, nasıl seçildi?',
    paragraphs: [
      'Liste, hiçbir kod oluşturulmadan önce 28 Aralık 2026’da kesinleşti. Bir araç, o gün okuduğumuz kendi sitesinde dinamik kodlu ücretsiz deneme sunuyor ve kart gerekmediğini ya da abone olmadan ücret alınmadığını söylüyorsa listeye girer.',
      'QR.io listede yok: okuduğumuz sayfalar ikisini de söylemiyor. Kayıt sırasında kart isteyen bir araç listeden çıkarılır ve bu sayfada belirtilir.',
    ],
  },
  method: {
    title: 'Test nasıl yapılıyor?',
    items: [
      'Her araçta ücretsiz denemede, ödemesiz yeni bir hesap. Her araçta varsayılan ayarlarla bir dinamik kod.',
      'Her kod, adresinde aracın adı bulunan ana sayfamıza gider: https://qrevermore.com/?trial=…',
      'İlk gün kodun ne içerdiğini, yani bizim adresimizi mi yoksa oraya yönlendiren araca ait bir adresi mi taşıdığını okur, sayfamızı açtığını doğrularız. Hesapta görünen deneme bitiş tarihi not edilir.',
      'Kodlar en geç 5 Ocak 2027’de oluşturulur ve tüm denemeler bittikten sonra 20 Ocak 2027’de aynı telefonla yeniden taranır. Bir deneme daha geç biterse kodu ertesi gün taranır.',
      'Telefonun gösterdiğini tarihiyle not eder, hesabın ve her taramanın tarihli ekran görüntülerini saklarız. İstek üzerine paylaşılır.',
    ],
  },
  results: {
    title: 'Sonuçlar',
    tool: 'Araç',
    trial: 'Belirtilen deneme',
    says: 'Araca göre sonrasında ne olur',
    kind: 'Kodun içeriği',
    created: 'Oluşturulma',
    scanned: 'Yeniden tarama',
    outcome: 'Telefonun gösterdiği',
    unknown: 'Henüz bilinmiyor',
    source: 'Kaynak',
    checked: 'okunma: {date}',
    csv: 'Ham sonuçları indir (CSV)',
  },
  limits: {
    title: 'Bu test neyi göstermez?',
    items: [
      'Araç başına bir kod, bir telefon, bir ülke: başka bir hesap veya başka bir gün farklı sonuç verebilir.',
      'Yalnızca tarama günündeki durum. O gün çalışan bir kod sonra durabilir, bir araç kurallarını değiştirebilir.',
      'Yalnızca denemeler: ücretli planlar ve denemesiz ücretsiz planlar test edilmez.',
      'Statik kod adresin kendisini içerir ve hiçbir hizmete ihtiyaç duymaz: bu durum onu etkilemez.',
    ],
  },
  corrections: {
    title: 'Bir hata mı var?',
    text: 'Hatayı gösteren sayfa veya ekran görüntüsüyle {email} adresine yazın. Her düzeltme tarihiyle burada listelenir.',
    none: 'Şimdiye kadar düzeltme yok.',
  },
  says: {
    stops: 'Abone olunmazsa dinamik kodlar çalışmaz.',
    screen: 'Kodlar, yaklaşık 3 saniyelik bir araç ekranından sonra çalışmaya devam eder.',
    limited: 'Hesap ücretsiz plana geçer. İzin verilenden fazla kod varsa en yeniler duraklatılır.',
    twoWithAds: 'En fazla iki dinamik kod, reklamla birlikte etkin kalır.',
  },
  kind: {
    static: 'Bizim adresimiz',
    redirect: 'Araca ait, yönlendiren bir adres',
  },
  outcome: {
    opens: 'Bizim sayfamız',
    screenFirst: 'Önce aracın sayfası, sonra bizimki',
    toolPage: 'Bizimki yerine aracın sayfası',
    nothing: 'Hata ya da hiçbir şey',
  },
};
