/* MarTune katalog. Satır: Başlık|Sanatçı veya besteci|Makam   ("=" ile başlayan satır var olan kaydı bu kategoriye de ekler)
   Liste bir derleme önerisidir, resmî sıralama değildir. İçerik (akor/söz/TAB) yalnızca CONTENT bölümünde olanlarda vardır. */
(function(g){
const AR=g.MT_ARSIV,CATS=AR?AR.cats:{y20:'2020 sonrası pop',y10:'2010’lar pop',y00:'2000’ler pop',y90:'90’lar pop',y78:'70’ler ve 80’ler pop',tsm:'Türk sanat müziği',rock:'Türkçe rock',thm:'Türk halk müziği',arab:'Arabesk ve fantezi',fasil:'Fasıl ve meyhane',arsiv:'Grup arşivi'};
const RAW={
y20:`Antidepresan|Mabel Matiz, Mert Demir
Ateşe Düştüm|Mert Demir
Pişman Değilim|Doğu Swag, Semicenk
Martılar|Edis
Diva Yorgun|Melike Şahin
Ne Zamandır Sendeyim|Madrigal
Bi' Tek Ben Anlarım|KÖFN
Yakışıklı|KÖFN
Saygımdan|Bengü
Hileli|manifest, Ajda Pekkan
Zamansızdık|manifest
Ara Beni|Hadise
Sen Kaldın|Semicenk
Canın Sağ Olsun|Semicenk, Rast
Yana Yana|Reynmen, Semicenk
Unutmak Öyle Kolay Mı Sandın|Semicenk
Herkes Gibisin|Semicenk
Batık Gemi|Semicenk
Çıkmaz Bir Sokakta|Semicenk
Belki|Dedublüman
Sakladığın Bir Şeyler Var|Dedublüman
Kor|Emir Can İğrek
Sevmek Yüzünden|Simge
Kanunlar Gibi|Derya Uluğ
Yansıma|Derya Uluğ
Alaz Alaz|Buray
Kaybolurum Gülüşünde|İkilem
Ah Ellerim Kırılaydı|Tuğçe Kandemir
Sır|Aleyna Tilki
Sevmedim Deme|Kurtuluş Kuş
Kahrettim|Mabel Matiz
Hay Hay|Hadise
Hepsi Geçiyor|Oğuzhan Koç
Marlon Brando|Zeynep Bastık
Pusulam Rüzgar|Melike Şahin, Mert Demir
Arıyorum|Edis
Canın Beni Çekti|Melike Şahin
Ortak|Melike Şahin
Uykumun Boynunu Bükme|Melike Şahin
Durma Yürüsene|Melike Şahin
Düldül|Melike Şahin, Mabel Matiz
Kehribar|Burak Bulut
Hasbelkader|Bilal Sonses, Yıldız Tilbe
Öptüm Nefesinden|Mustafa Ceceli, Ekin Uzunlar
Şerefine|Gökhan Türkmen
Hayatım Kaymış|Melek Mosso
Celladına Aşık|Kubilay Karça
Bilmem Mi?|Sefo
Efkarım Var|Ziynet Sali
Ateşle Barut|Sertab Erener`,
y10:`Yankı|Simge
Aşkın Olayım|Simge
Öyle Kolaysa|Mabel Matiz
Gel|Mabel Matiz
Sarmaşık|Mabel Matiz
İstersen|Buray
Sahiden|Buray
Kabahat Bende|Buray
Seni Sevmiyorum Artık|Buray
İncir|İlyas Yalçıntaş
İçimdeki Duman|İlyas Yalçıntaş
Bağdat|Ayla Çelik
Yolla|Tarkan
Beni Çok Sev|Tarkan
Öp|Tarkan
Sevdanın Son Vuruşu|Tarkan
Bangır Bangır|Gülşen
Yatcaz Kalkcaz Ordayım|Gülşen
İltimas|Gülşen
Yakar Geçerim|Ajda Pekkan
Yan Benimle|Sıla
Vaziyetler|Sıla
Kafa|Sıla
Acısa da Öldürmez|Sıla
Yabancı|Sıla
Sıfır Tolerans|Hadise
Superman|Hadise
Prenses|Hadise
Hayat Öpücüğü|Murat Boz
Özledim|Murat Boz
Janti|Murat Boz
Geri Dönüş Olsa|Murat Boz
Kalamam Arkadaş|Murat Boz
Saat 03:00|Bengü
Aşkım|Bengü
Bulutlara Esir Olduk|Oğuzhan Koç
Kalbimin Tek Sahibine|İrem Derici
Zorun Ne Sevgilim|İrem Derici
Dantel|İrem Derici
Cevapsız Çınlama|Aleyna Tilki, Emrah Karaduman
Sen Olsan Bari|Aleyna Tilki
Çok Çok|Edis
Benim Ol|Edis
Okyanus|Derya Uluğ
Bitmesin|Gökhan Türkmen
Sen İstanbul'sun|Gökhan Türkmen
Acıyor|Göksel
Türkan|Demet Akalın
Naber|Hande Yener
Araftayım|Ebru Gündeş`,
y00:`Kuzu Kuzu|Tarkan
Dudu|Tarkan
İnsaf|Özgün
Lale Devri|Sezen Aksu
Hüp|Tarkan
Verme|Tarkan
Gülümse Kaderine|Tarkan
Ay|Tarkan
Pare Pare|Tarkan
Çakkıdı|Kenan Doğulu
Baş Harfi Ben|Kenan Doğulu
Kırmızı|Hande Yener
Sen Yoluna Ben Yoluma|Hande Yener
Kelepçe|Hande Yener
Romeo|Hande Yener
Yalanın Batsın|Hande Yener
Aşk Kadın Ruhundan Anlamıyor|Hande Yener
Of Of|Gülşen
Nazar Değmesin|Gülşen
Bi An Gel|Gülşen
Zalim|Yalın
Küçücüğüm|Yalın
Her Şey Sensin|Yalın
Depresyondayım|Göksel
Keskin Bıçak|Sezen Aksu
Sarı Odalar|Sezen Aksu
Oh Oh|Sezen Aksu
Şanıma İnanma|Sezen Aksu
Perişanım Şimdi|Sezen Aksu
Elbette|Candan Erçetin
Neden|Candan Erçetin
Melek|Candan Erçetin
Aşk Ölmez Biz Ölürüz|Sertab Erener
Bu Böyle|Sertab Erener
Bütün Kızlar Toplandık|Nil Karaibrahimgil
Seviyorum Sevmiyorum|Nil Karaibrahimgil
İsyankar|Mustafa Sandal
Aya Benzer|Mustafa Sandal
Cennet|Ferhat Göçer
Takvim|Ferhat Göçer
Dan Sonra|Sıla
Kenar Süsü|Sıla
Sevişmeden Uyumayalım|Sıla
Aşkı Bulamam Ben|Murat Boz
Püf|Murat Boz
Vitrin|Ajda Pekkan
Aynen Öyle|Ajda Pekkan
Kalbine Sürgün|Rafet El Roman
Afedersin|Demet Akalın
Tatil|Demet Akalın`,
y90:`İkimizin Yerine|Tarkan
Şımarık|Tarkan
Kış Güneşi|Tarkan
Unutmamalı|Tarkan
Gül Döktüm Yollarına|Tarkan
İnci Tanem|Tarkan
Ölürüm Sana|Tarkan
Kıl Oldum|Tarkan
Hadi Bakalım|Sezen Aksu
Gülümse|Sezen Aksu
Tutuklu|Sezen Aksu
Masum Değiliz|Sezen Aksu
Kalbim Ege'de Kaldı|Sezen Aksu
Küçüğüm|Sezen Aksu
Sakin Ol|Sertab Erener
Sevdam Ağlıyor|Sertab Erener
Lal|Sertab Erener
Yanarım|Sertab Erener
Zor Kadın|Sertab Erener
Medcezir|Levent Yüksel
Tuana|Levent Yüksel
Yeter ki Onursuz Olmasın Aşk|Levent Yüksel
Serserim Benim|Aşkın Nur Yengi
Gir Kanıma|Harun Kolçak
Abone|Yonca Evcimik
Ateşteyim|Çelik
Hercai|Çelik
Özledim|İzel Çelik Ercan
Benimle Oynama|Burak Kut
Yaşandı Bitti|Burak Kut
Her Gece|Mirkelam
Tavla|Mirkelam
Araba|Mustafa Sandal
Yaparım Bilirsin|Kenan Doğulu
Divane|Yaşar
Kumralım|Yaşar
Birtanem|Yaşar
Yemin Ettim|Kayahan
Odalarda Işıksızım|Kayahan
Gönül Sayfam|Kayahan
Ali Desidero|MFÖ
Yalan|Candan Erçetin
Gitme Kal Bu Şehirde|Nazan Öncel
Geceler Kara Tren|Nazan Öncel
Delice Bir Sevda|Ege
Karam|Hakan Peker
Delikanlım|Yıldız Tilbe
Sevdik Sevdalandık|Reyhan Karaca
Karabiberim|Serdar Ortaç
Yaz Yaz Yaz|Ajda Pekkan`,
y78:`Firuze|Sezen Aksu
Kaybolan Yıllar|Sezen Aksu
Olmaz Olsun|Sezen Aksu
Sen Ağlama|Sezen Aksu
Geri Dön|Sezen Aksu
Tükeneceğiz|Sezen Aksu
Haydi Gel Benimle Ol|Sezen Aksu
Git|Sezen Aksu
Belalım|Sezen Aksu
Ne Kavgam Bitti Ne Sevdam|Sezen Aksu
Palavra Palavra|Ajda Pekkan
Kimler Geldi Kimler Geçti|Ajda Pekkan
Bambaşka Biri|Ajda Pekkan
Hoş Gör Sen|Ajda Pekkan
Sana Neler Edeceğim|Ajda Pekkan
Petrol|Ajda Pekkan
Uykusuz Her Gece|Ajda Pekkan
Dünya Dönüyor|Nilüfer
Göreceksin Kendini|Nilüfer
Geceler|Nilüfer
Esmer Günler|Nilüfer
Beni Benimle Bırak|Nükhet Duru
Ben Sana Vurgunum|Nükhet Duru
Anılar|Nükhet Duru
Melankoli|Nükhet Duru
İşte Öyle Bir Şey|Erol Evgin
Bir de Bana Sor|Erol Evgin
Ateşle Oynama|Erol Evgin
Söyle Canım|Erol Evgin
Sevdan Olmasa|Erol Evgin
Öyle Sarhoş Olsam Ki|Tanju Okan
Kadınım|Tanju Okan
Hasret|Tanju Okan
Eylül'de Gel|Alpay
Ayrılanlar İçin|Timur Selçuk
İspanyol Meyhanesi|Timur Selçuk
Anlasana|İlhan İrem
Konuşamıyorum|İlhan İrem
Yarınlar Bizim|Ali Rıza Binboğa
Ah Nerede|Füsun Önal
Benimle Oynar mısın|Bülent Ortaçgil
Ele Güne Karşı Yapayalnız|MFÖ
Bu Sabah Yağmur Var İstanbul'da|MFÖ
Güllerin İçinden|MFÖ
Gurbet|Özdemir Erdoğan
İkinci Bahar|Özdemir Erdoğan
Seninle Bir Dakika|Semiha Yankı
Anlamazdın|Ayla Dikmen
Delisin|Cici Kızlar
Alla Beni Pulla Beni|Barış Manço`,
tsm:`Kimseye Etmem Şikâyet|Kemani Serkis Efendi|Nihavend
Bir İhtimal Daha Var|Osman Nihat Akın|Nihavend
Elbet Bir Gün Buluşacağız|Mustafa Seyran|Nihavend
Üsküdar'a Gider İken|Anonim|Nihavend
Benzemez Kimse Sana|Fehmi Tokay|Hicaz
Gamzedeyim Deva Bulmam|Tatyos Efendi|Uşşak
Fikrimin İnce Gülü|
Dalgalandım da Duruldum|
Geceler Yârim Oldu|
Nihansın Dideden|
Sevmekten Kim Usanır|
Huysuz ve Tatlı Kadın|Selahattin İçli
Agora Meyhanesi|İsmet Nedim
Elveda Meyhaneci|
Ada Sahillerinde Bekliyorum|Anonim
Veda Busesi|Yusuf Nalkesen
Aziz İstanbul|Münir Nurettin Selçuk
Kalamış|Münir Nurettin Selçuk
Dönülmez Akşamın Ufkundayız|Münir Nurettin Selçuk
Beni Kör Kuyularda Merdivensiz Bıraktın|Münir Nurettin Selçuk
Bekledim de Gelmedin|Yesari Asım Arsoy
Biz Heybeli'de Her Gece|Yesari Asım Arsoy
Çile Bülbülüm Çile|Sadettin Kaynak
Enginde Yavaş Yavaş|Sadettin Kaynak
Gönül Nedir Bilene|Sadettin Kaynak
Bir Esmer Dilberin Vuruldum Hüsnüne|Sadettin Kaynak
İncecikten Bir Kar Yağar|Sadettin Kaynak
Kalplerden Dudaklara|Sadettin Kaynak|Nihavend
Menekşelendi Sular|Sadettin Kaynak
Dertliyim Ruhuma Hicranımı|Sadettin Kaynak
Nereden Sevdim O Zalim Kadını|Selahattin Pınar
Bir Bahar Akşamı Rastladım Size|Selahattin Pınar
Gecenin Matemini Aşkıma Örtüp Sarayım|Selahattin Pınar
Anladım Sevmeyeceksin|Selahattin Pınar
Beni de Alın Koynunuza Hatıralar|Selahattin Pınar
Ah Bu Şarkıların Gözü Kör Olsun|Avni Anıl
Öyle Dudak Büküp Hor Gözle Bakma|Avni Anıl
Bir Kızıl Goncaya Benzer Dudağın|Amir Ateş
Kalbe Dolan O İlk Bakış|Erol Sayan
Eski Dostlar|Gültekin Çeki
Mazi|Necip Celal
Yine Bir Gülnihal|Dede Efendi|Rast
Ey Büt-i Nev Eda|Dede Efendi|Hicaz
Olmaz İlaç Sine-i Sad Pareme|Hacı Arif Bey|Segâh
Yıldızların Altında|Kaptanzade Ali Rıza Bey
Akşam Oldu Hüzünlendim Ben Yine|Semahat Özdenses
Duydum ki Unutmuşsun|
Akasyalar Açarken|
Avuçlarımda Hâlâ Sıcaklığın Var|
Ben Gamlı Hazan Sense Bahar|`,
rock:`Paramparça|Teoman
Bir Derdim Var|Mor ve Ötesi
Sil Baştan|Şebnem Ferah
Belki Bir Gün Özlersin|Emre Aydın
Papatya|Teoman
Senden Daha Güzel|Duman
Her Şeyi Yak|Duman
Aman Aman|Duman
Haberin Yok Ölüyorum|Duman
Bu Akşam|Duman
Seni Kendime Sakladım|Duman
Köprüaltı|Duman
Halimiz Duman|Duman
Cambaz|Mor ve Ötesi
Deli|Mor ve Ötesi
İstanbul'da Sonbahar|Teoman
On Yedi|Teoman
Gemiler|Orhan Atasoy, Teoman
Senden Önce Senden Sonra|Teoman
Serseri|Teoman
Bu Aşk Fazla Sana|Şebnem Ferah
Mayın Tarlası|Şebnem Ferah
Can Kırıkları|Şebnem Ferah
Çakıl Taşları|Şebnem Ferah
Yağmurlar|Şebnem Ferah
Dünyanın Sonuna Doğmuşum|maNga
Bir Kadın Çizeceksin|maNga
Cevapsız Sorular|maNga
Böyle Kahpedir Dünya|Gripin
Durma Yağmur Durma|Gripin
Aşk Nerden Nereye|Gripin
Afili Yalnızlık|Emre Aydın
Değmesin Ellerimiz|Model
Mey|Model
Pembe Mezarlık|Model
Gülpembe|Barış Manço
Dağlar Dağlar|Barış Manço
Dönence|Barış Manço
Sarı Çizmeli Mehmet Ağa|Barış Manço
Kol Düğmeleri|Barış Manço
Tamirci Çırağı|Cem Karaca
Islak Islak|Cem Karaca
Resimdeki Gözyaşları|Cem Karaca
Namus Belası|Cem Karaca
Fesuphanallah|Erkin Koray
Öyle Bir Geçer Zaman Ki|Erkin Koray
Yollarda Bulurum Seni|Haluk Levent
Elfida|Haluk Levent
Bu Sabahların Bir Anlamı Olmalı|Vega
Belki Üstümüzden Bir Kuş Geçer|Yüksek Sadakat`,
thm:`Uzun İnce Bir Yoldayım|Âşık Veysel
Kara Toprak|Âşık Veysel
Güzelliğin On Para Etmez|Âşık Veysel
Dostlar Beni Hatırlasın|Âşık Veysel
Gönül Dağı|Neşet Ertaş
Neredesin Sen|Neşet Ertaş
Yalan Dünya|Neşet Ertaş
Mühür Gözlüm|Neşet Ertaş
Zülüf Dökülmüş Yüze|Neşet Ertaş
Ahirim Sensin|Neşet Ertaş
Cahildim Dünyanın Rengine Kandım|Neşet Ertaş
Haydar Haydar|Ali Ekber Çiçek
Mihriban|Musa Eroğlu
Zahidem|Anonim
Gesi Bağları|Anonim
Sarı Gelin|Anonim
Çökertme|Anonim
Drama Köprüsü|Anonim
Vardar Ovası|Anonim
Çanakkale İçinde|Anonim
Yemen Türküsü|Anonim
Urfa'nın Etrafı|Anonim
Misket|Anonim
Evlerinin Önü Mersin|Anonim
Evlerinin Önü Boyalı Direk|Anonim
Ah Bir Ataş Ver|Anonim
Deniz Üstü Köpürür|Anonim
İzmir'in Kavakları|Anonim
Kütahya'nın Pınarları|Anonim
Karahisar Kalesi|Anonim
Hekimoğlu|Anonim
Ordu'nun Dereleri|Anonim
Çayelinden Öteye|Anonim
Ben Seni Sevduğumi|Anonim
Divane Aşık Gibi|Anonim
Bitlis'te Beş Minare|Anonim
Kara Üzüm Habbesi|Anonim
Yüksek Yüksek Tepelere|Anonim
Alişimin Kaşları Kara|Anonim
Bülbülüm Altın Kafeste|Anonim
Telgrafın Tellerine|Anonim
Çarşambayı Sel Aldı|Anonim
Çemberimde Gül Oya|Anonim
Odam Kireç Tutmuyor|Anonim
Hastane Önünde İncir Ağacı|Anonim
Pencereden Kar Geliyor|Anonim
Burçak Tarlası|Anonim
Köprüden Geçti Gelin|Anonim
Suda Balık Oynuyor|Anonim
Kırmızı Gülün Alı Var|Anonim`,
arab:`Affet|Müslüm Gürses
Nilüfer|Müslüm Gürses
Kaç Kadeh Kırıldı|Müslüm Gürses
İtirazım Var|Müslüm Gürses
Hangimiz Sevmedik|Müslüm Gürses
Tutamıyorum Zamanı|Müslüm Gürses
Yaranamadım|Müslüm Gürses
Unutamadım|Müslüm Gürses
Seni Yazdım|Müslüm Gürses
Küskünüm|Müslüm Gürses
Batsın Bu Dünya|Orhan Gencebay
Hatasız Kul Olmaz|Orhan Gencebay
Dil Yarası|Orhan Gencebay
Bir Teselli Ver|Orhan Gencebay
Kaderimin Oyunu|Orhan Gencebay
Beni Böyle Sev|Orhan Gencebay
Ya Evde Yoksan|Orhan Gencebay
Akşam Güneşi|Orhan Gencebay
Aşkı Ben Yaratmadım|Orhan Gencebay
Huzurum Kalmadı|Ferdi Tayfur
Emmoğlu|Ferdi Tayfur
Hatıran Yeter|Ferdi Tayfur
Bana Sor|Ferdi Tayfur
Çeşme|Ferdi Tayfur
Ben de Özledim|Ferdi Tayfur
Postacılar|Ferdi Tayfur
Haydi Söyle|İbrahim Tatlıses
Mavi Mavi|İbrahim Tatlıses
Ayağında Kundura|İbrahim Tatlıses
Leylim Ley|İbrahim Tatlıses
Bir Kulunu Çok Sevdim|İbrahim Tatlıses
Aramam|İbrahim Tatlıses
Acıların Kadını|Bergen
Sen Affetsen Ben Affetmem|Bergen
Kader Diyemezsin|Bergen
Elimde Fotoğrafın|Bergen
Kimbilir|Kibariye
Annem|Kibariye
Tanrı Misafiri|Ebru Gündeş
Fırtınalar|Ebru Gündeş
Yorgun Yıllarım|Cengiz Kurtoğlu
Duyanlara Duymayanlara|Cengiz Kurtoğlu
Gelin Olmuş|Cengiz Kurtoğlu
Nikâh Masası|Ümit Besen
Doktor|Hakan Taşıyan
Aman Güzel Yavaş Yürü|Azer Bülbül
Seninle Başım Dertte|Selami Şahin
Gitme Sana Muhtacım|Selami Şahin
Dilek Taşı|Gülden Karaböcek
Sürünüyorum|Gülden Karaböcek`,
fasil:`=Kimseye Etmem Şikâyet
=Bir İhtimal Daha Var
=Elbet Bir Gün Buluşacağız
=Üsküdar'a Gider İken
=Benzemez Kimse Sana
=Gamzedeyim Deva Bulmam
=Fikrimin İnce Gülü
=Dalgalandım da Duruldum
=Huysuz ve Tatlı Kadın
=Agora Meyhanesi
=Elveda Meyhaneci
=Ada Sahillerinde Bekliyorum
=Biz Heybeli'de Her Gece
=Çile Bülbülüm Çile
=Ah Bu Şarkıların Gözü Kör Olsun
=Yıldızların Altında
=Akşam Oldu Hüzünlendim Ben Yine
=Vardar Ovası
=Telgrafın Tellerine
=Kırmızı Gülün Alı Var
=Ah Bir Ataş Ver
Kadifeden Kesesi|Anonim
Yemenimde Hare Var|
İndim Havuz Başına|Anonim
Ada Vapuru Yandan Çarklı|
Darıldın mı Cicim Bana|
Entarisi Ala Benziyor|Anonim
Kız Sen İstanbul'un Neresindensin|
Bu Akşam Bütün Meyhanelerini Dolaştım İstanbul'un|
Rampi Rampi|Anonim
Mastika|Anonim
Makber|
Bir Demet Yasemen|
Ağlama Değmez Hayat|
Samanyolu|Metin Bükey, Berkant
Kapın Her Çalındıkça|
Sigaramın Dumanı|
Ayrılık Yaman Kelime|
Senede Bir Gün|
Arım Balım Peteğim|
Sarmaşık Gülleri|
Kara Gözlüm Efkarlanma Gül Gayri|
Manolyam|
Ömrümüzün Son Demi|
Gülü Susuz Seni Aşksız Bırakmam|
Şarap Mahzende Yıllanır|
Unutturamaz Seni Hiçbir Şey|
Mavilim|
Çadırımın Üstüne Şıp Dedi Damladı|Anonim
İçin İçin Yanıyor|`
};
/* V1'deki müzikal veriler (ChordPro ızgara). Her biri tek bir açık kaynaktan alınmıştır, eksik bölüm olabilir. */
const U='https://tabs.ultimate-guitar.com/',G=(n,...l)=>`{start_of_grid: ${n}}\n${l.map(x=>'| '+x+' |').join('\n')}\n{end_of_grid}\n`;
const CONTENT={
'kuzu-kuzu':['Bm',G('Kıta','Bm | F# | G | Bm','Bm | E | G | F#')+G('Nakarat','Bm | Bm | F# E | Bm'),U+'tab/tarkan/kuzu-kuzu-chords-87339'],
'dudu':['Am',G('Giriş','Am | Dm | G | Am')+G('Kıta','Am | F | C | E','Am | F | C | E','F | Am')+G('Nakarat','Am Dm | G E | Am','Am Dm | G E | Am','Am Dm | G E | F','E | Am')+G('Tema','Am | Dm | G | Am'),U+'t/tarkan/dudu_ver2_crd.htm'],
'ikimizin-yerine':['Dm',G('Kıta','Dm | Bb | C | Gm Am','Gm | F | A | Dm')+G('Nakarat','Am | Dm | Bb | A')+G('Köprü','Am | Bb | Am | Bb'),U+'tab/3369206'],
'insaf':['Am',G('Giriş','Am Dm | E Am | Dm | Dm','Am | F | E')+G('Kıta','Am | F | Dm | E','Am | F | Dm | E Am')+G('Köprü','E | Am Dm | E | Am')+G('Nakarat','Am | Dm E | Am | Dm','Dm | Am | F | E'),'https://www.e-chords.com/acordes/ozgun/insaf'],
'lale-devri':['Am',G('Kıta','Am | Gm | Am','Gm | Dm | Bb','Bb | Am | Gm | Am'),'https://www.guitartabsexplorer.com/aksu-sezen/lale-devri-chords'],
'paramparca':['Bm',G('Kıta','Bm | Em | Bm | F# Bm'),'https://www.geocities.ws/hskizilcik2/T/Teoman/paramparca.htm','Yalnızca kıta girildi.'],
'bir-derdim-var':['Bm',G('Kıta','Bm | A | Em','G | A | Bm')+G('Ara','Bm | G | Bm | G')+G('Nakarat','Em | G | Em | G','A | A#dim')+G('Son','Em | G | A A#dim | Bm'),'https://www.guitartabsexplorer.com/mor-ve-otesi/bir-derdim-var-chords'],
'sil-bastan':['Em',G('Nakarat','Em | B7 | Em | B7','Am | Em | B7 | Em')+G('Kıta','Em | B7 | Am | Em','Em | B7 | Am | Em','Em | B7'),'https://www.geocities.ws/hskizilcik2/S/SebnemFerah/silbastan.htm'],
'belki-bir-gun-ozlersin':['Am',G('Giriş ve kıta','Am7 | F | Am | G')+G('Nakarat','F | Am | F | Am','F | Am | G F | G'),U+'tab/5662686'],
'papatya':['Am',G('Kıta','Am | G | F | E'),U+'t/teoman/papatya_crd.htm','Yalnızca kıta girildi.']
};
/* Makam için genel eşlik. Esere ait akor DEĞİLDİR; ekranda ayrı ve etiketli gösterilir. */
const ESLIK={Nihavend:{key:'Dm',cp:G('Nihavend eşlik iskeleti','Dm | Gm | A7 | Dm','Dm | C | Bb | A7')},Hicaz:{key:'E',cp:G('Hicaz eşlik iskeleti','E | F | Dm | E','Am | Dm | F | E')}};
const ALIAS={'elbet-bir-gun-bulusacagiz':'elbet-bir-gun'};
const slug=s=>String(s).toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’?]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const list=[],by={},count={};
if(AR)for(const[id,t,a,c,key,cp,src]of AR.songs){const s={id,t,a,cats:[c],key,makam:'',bpm:0,ritim:'',diff:0,cp,tab:{},mel:'',melOff:0,src,url:'',ver:'bekliyor',arr:'',min:4,base:true};by[id]=s;list.push(s);count[c]=(count[c]||0)+1}
else for(const c in RAW){count[c]=0;for(const ln of RAW[c].split('\n')){const ref=ln[0]=='=',[t,a='',m='']=ln.replace(/^=/,'').split('|').map(x=>x.trim());let id=slug(t);id=ALIAS[id]||id;
 if(ref){const s=by[id];if(!s)throw Error('katalog başvurusu yok: '+t);if(!s.cats.includes(c)){s.cats.push(c);count[c]++}continue}
 if(by[id])id+='-'+slug(a||c);if(by[id])throw Error('mükerrer: '+t);
 const k=CONTENT[id],s={id,t,a,cats:[c],key:k?k[0]:'',makam:m,bpm:0,ritim:'',diff:0,cp:k?k[1]:'',tab:{},mel:'',melOff:0,melKey:'',src:k?'Tek açık kaynak':'',url:k?k[2]:'',ver:'bekliyor',arr:k&&k[3]||'',min:4,base:true};
 by[id]=s;list.push(s);count[c]++}}
/* Arşivden gelen kaydın katalogdaki karşılığı: ad aynı ve sanatçı uyumluysa aynı eser sayılır. */
const sq=s=>slug(s).replace(/-/g,''),cleanT=t=>String(t).replace(/\s*-\s*akor(lar[ıi])?\s*$/i,'').trim(),tx={};for(const s of list)(tx[sq(s.t)]??=[]).push(s);
const match=(t,a)=>{const x=sq(a);return(tx[sq(cleanT(t))]||[]).find(s=>{const y=sq(s.a);return y&&x&&(x==y||(y=='anonim'&&x.startsWith('anonim'))||s.a.split(',').some(p=>sq(p)==x)||String(a).split(/,|&|\bft\b|\bfeat\b/i).some(p=>sq(p)==y))})?.id||null};
const C={CATS,match,cleanT,list,by,count,ESLIK,slug,CONTENT};
if(typeof module!='undefined')module.exports=C;else g.Catalog=C;
})(typeof self!='undefined'?self:this);
