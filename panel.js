(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var TL=function(n){return n.toLocaleString('tr-TR')+' ₺'};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

var D={
  dukkan:{ad:'Evrensel Kebap Evi', ilce:'Kadıköy', durum:'acik', saat:'11:00 – 23:30'},
  ozet:{yeni:3, hazirlanan:2, bugun:38},
  siparisler:[
    {id:'#4821', musteri:'Zeynep A.', adres:'Caferağa Mah. Şair Nefi Sk. No:7 D:4',
     urunler:[['2','Adana Kebap'],['1','Mercimek Çorbası'],['1','Ayran']],
     tutar:285, dk:3, asama:'yeni', odeme:'online', not:'Acı az olsun lütfen', sure:25},
    {id:'#4820', musteri:'Mehmet T.', adres:'Osmanağa Mah. Söğütlü Çeşme Cd. No:8 D:2',
     urunler:[['1','İskender'],['1','Künefe']],
     tutar:210, dk:7, asama:'yeni', odeme:'nakit', not:'', sure:25},
    {id:'#4819', musteri:'Deniz Y.', adres:'Caferağa Mah. Moda Cd. No:41',
     urunler:[['3','Lahmacun'],['2','Şalgam']],
     tutar:150, dk:11, asama:'yeni', odeme:'online', not:'Zili çalmayın, bebek uyuyor', sure:20},
    {id:'#4818', musteri:'Can B.', adres:'Bahariye Cd. No:47 D:9',
     urunler:[['1','Beyti Sarma'],['1','Künefe'],['1','Çay']],
     tutar:265, dk:16, asama:'hazirlanan', odeme:'online', not:'', sure:30},
    {id:'#4817', musteri:'Elif D.', adres:'Moda Cd. No:91',
     urunler:[['2','Urfa Kebap'],['1','Ayran']],
     tutar:240, dk:22, asama:'hazirlanan', odeme:'nakit', not:'', sure:25},
    {id:'#4816', musteri:'Burak S.', adres:'Kadıköy Çarşı İçi No:12',
     urunler:[['1','Adana Kebap'],['1','Baklava']],
     tutar:195, dk:28, asama:'yolda', odeme:'online', not:'', sure:25}
  ],
  menu:[
    {kat:'Kebaplar', ad:'Adana Kebap', fiyat:145, emoji:'🍢', stok:true},
    {kat:'Kebaplar', ad:'Urfa Kebap', fiyat:145, emoji:'🍢', stok:true},
    {kat:'Kebaplar', ad:'İskender', fiyat:175, emoji:'🍽️', stok:true},
    {kat:'Kebaplar', ad:'Beyti Sarma', fiyat:190, emoji:'🌯', stok:true},
    {kat:'Kebaplar', ad:'Lahmacun', fiyat:45, emoji:'🥙', stok:false},
    {kat:'Çorbalar', ad:'Mercimek Çorbası', fiyat:55, emoji:'🥣', stok:true},
    {kat:'Tatlılar', ad:'Künefe', fiyat:95, emoji:'🍮', stok:true},
    {kat:'Tatlılar', ad:'Baklava', fiyat:80, emoji:'🍯', stok:true},
    {kat:'İçecekler', ad:'Ayran', fiyat:20, emoji:'🥛', stok:true},
    {kat:'İçecekler', ad:'Şalgam', fiyat:20, emoji:'🥤', stok:true},
    {kat:'İçecekler', ad:'Çay', fiyat:15, emoji:'☕', stok:true}
  ],
  hafta:[4200,5100,3900,6300,5800,7400,4820],
  gunAd:['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],
  kazanc:{bugun:4820, hafta:37520, komisyon:4878, net:32642},
  sekme:'panel'
};

var IK={
  tik:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  ok:'<path d="M9 6l6 6-6 6"/>'
};
function ik(a){return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+IK[a]+'</svg>'}
var LOGO='<svg class="logo" viewBox="0 0 320 90" fill="currentColor" aria-hidden="true"><use href="#mustache"/></svg>';

var tz=null;
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');
  clearTimeout(tz);tz=setTimeout(function(){t.classList.remove('on')},1900)}

function bas(alt){
  return '<div class="bas"><div class="basSol">'+LOGO+
    '<div style="min-width:0"><div class="basAd">'+esc(D.dukkan.ad)+'</div>'+
    '<div class="basAlt">'+esc(alt)+'</div></div></div>'+
    '<div class="avatar">EK</div></div>';
}

function durumKarti(){
  var d=D.dukkan.durum;
  var et={acik:'Sipariş alıyorsun',yogun:'Yoğun moddasın',kapali:'Sipariş almıyorsun'}[d];
  return '<div class="durum"><div class="durumUst">'+
    '<span class="nokta '+(d==='acik'?'':d)+'"></span>'+
    '<span class="durumYazi">'+et+'</span></div>'+
    '<div class="durumSeg" role="group" aria-label="Dükkan durumu">'+
    [['acik','Açık'],['yogun','Yoğun'],['kapali','Kapalı']].map(function(x){
      return '<button type="button" data-d="'+x[0]+'" aria-pressed="'+(d===x[0])+'">'+x[1]+'</button>';
    }).join('')+'</div></div>';
}

function ozetSerit(){
  var o=D.ozet;
  return '<div class="ozet">'+
    '<div class="ozetKutu"><div class="ozetSayi">'+o.yeni+'</div><div class="ozetEt">Yeni</div></div>'+
    '<div class="ozetKutu"><div class="ozetSayi">'+o.hazirlanan+'</div><div class="ozetEt">Hazırlanıyor</div></div>'+
    '<div class="ozetKutu"><div class="ozetSayi">'+o.bugun+'</div><div class="ozetEt">Bugün</div></div></div>';
}

function sipKart(s){
  var yeni=s.asama==='yeni';
  var h='<div class="sip'+(yeni?' yeni':'')+'">'+
    '<div class="sipUst"><span class="sipNo">'+esc(s.id)+'</span>'+
      (yeni?'<span class="rozet">Yeni</span>':
        '<span class="rozet gri">'+({hazirlanan:'Hazırlanıyor',yolda:'Yolda'}[s.asama])+'</span>')+
      '<span class="sipSure">'+s.dk+' dk</span></div>'+
    '<div class="sipGovde">'+
      '<div class="sipMusteri">'+esc(s.musteri)+
        '<span class="odeme'+(s.odeme==='nakit'?' nakit':'')+'">'+
        (s.odeme==='nakit'?'Nakit':'Online')+'</span></div>'+
      '<div class="sipAdres">'+esc(s.adres)+'</div>'+
      (s.not?'<div class="sipNot">“'+esc(s.not)+'”</div>':'')+
      '<div class="sipUrunler">'+s.urunler.map(function(u){
        return '<div class="sipUrun"><b>'+u[0]+'×</b><span>'+esc(u[1])+'</span></div>';
      }).join('')+'</div></div>';

  if(yeni){
    h+='<div class="sureSec"><span>Hazırlık</span>'+
      [15,20,25,30,40].map(function(m){
        return '<button type="button" data-sure="'+m+'" aria-pressed="'+(s.sure===m)+'">'+m+' dk</button>';
      }).join('')+'</div>';
    h+='<div class="sipAlt"><span class="sipTutar">'+TL(s.tutar)+'</span>'+
      '<button class="btn ik tehliye" type="button" data-red="'+s.id+'">Reddet</button>'+
      '<button class="btn" type="button" data-kabul="'+s.id+'">Kabul et</button></div>';
  } else {
    var btnEt=s.asama==='hazirlanan'?'Hazır':'Kuryeye ver';
    h+='<div class="sipAlt"><span class="sipTutar">'+TL(s.tutar)+'</span>'+
      '<button class="btn'+(s.asama==='yolda'?' ik':'')+'" type="button" data-ilerle="'+s.id+'">'+btnEt+'</button></div>';
  }
  return h+'</div>';
}

function panelSayfa(){
  var yeni=D.siparisler.filter(function(s){return s.asama==='yeni'});
  return bas('Dükkan paneli · '+D.dukkan.saat)+
    durumKarti()+ozetSerit()+
    '<div class="sec"><h2>Yeni siparişler</h2>'+
      (yeni.length?'<button type="button" data-git="siparisler">Tümü</button>':'')+'</div>'+
    (yeni.length?yeni.map(sipKart).join(''):
      '<div class="bos">'+ik('tik')+'<b>Yeni sipariş yok</b>'+
      '<span>Dükkan açık. Sipariş geldiğinde burada görünecek.</span></div>');
}

var filtre='hepsi';
function siparislerSayfa(){
  var say=function(a){return D.siparisler.filter(function(s){return s.asama===a}).length};
  var liste=filtre==='hepsi'?D.siparisler:D.siparisler.filter(function(s){return s.asama===filtre});
  return '<div class="bas"><div class="sayfaAd">Siparişler</div><div class="avatar">EK</div></div>'+
    '<div class="sekmeler">'+
    [['hepsi','Hepsi',D.siparisler.length],['yeni','Yeni',say('yeni')],
     ['hazirlanan','Hazırlık',say('hazirlanan')],['yolda','Yolda',say('yolda')]]
    .map(function(x){
      return '<button class="sekme" type="button" data-filtre="'+x[0]+'" aria-pressed="'+(filtre===x[0])+'">'+
        x[1]+'<i>'+x[2]+'</i></button>';
    }).join('')+'</div>'+
    (liste.length?liste.map(sipKart).join(''):
      '<div class="bos">'+ik('tik')+'<b>Burada sipariş yok</b><span>Başka sekmeye bakabilirsin.</span></div>');
}

function menuSayfa(){
  var fasla=D.menu.filter(function(m){return !m.stok}).length;
  var katlar=[];
  D.menu.forEach(function(m){ if(katlar.indexOf(m.kat)<0) katlar.push(m.kat) });
  var h='<div class="bas"><div class="sayfaAd">Menü</div><div class="avatar">EK</div></div>'+
    '<div class="altBilgi">'+D.menu.length+' ürün · '+fasla+' tükendi</div>';
  katlar.forEach(function(k){
    var urunler=D.menu.map(function(m,i){return {m:m,i:i}}).filter(function(x){return x.m.kat===k});
    h+='<div class="kat"><h3>'+esc(k)+'</h3><span>'+urunler.length+'</span></div>';
    h+=urunler.map(function(x){
      var m=x.m,i=x.i;
      return '<div class="menu'+(m.stok?'':' fasla')+'">'+
        '<div class="menuImg">'+m.emoji+'</div>'+
        '<div class="menuOrta"><div class="menuAd">'+esc(m.ad)+'</div>'+
        '<div class="menuFiyat">'+TL(m.fiyat)+'</div>'+
        '<div class="menuDurum'+(m.stok?'':' fasla')+'">'+(m.stok?'Satışta':'Tükendi')+'</div></div>'+
        '<button class="anahtar" type="button" data-stok="'+i+'" aria-pressed="'+m.stok+'" '+
        'aria-label="'+esc(m.ad)+' satışta"></button></div>';
    }).join('');
  });
  return h;
}

function kazancSayfa(){
  var k=D.kazanc, maks=Math.max.apply(null,D.hafta);
  var W=300,H=90,nokta=[];
  D.hafta.forEach(function(v,i){
    var x=(i/(D.hafta.length-1))*W, y=H-(v/maks)*H*0.86-6;
    nokta.push([x,y]);
  });
  var cizgi=nokta.map(function(p,i){return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' ');
  var alan=cizgi+' L'+W+' '+H+' L0 '+H+' Z';
  var son=nokta[nokta.length-1];

  return '<div class="bas"><div class="sayfaAd">Kazanç</div><div class="avatar">EK</div></div>'+
    '<div class="kazanc"><div class="kazancEt">Bugünkü ciro</div>'+
      '<div class="kazancTutar">'+TL(k.bugun)+'</div>'+
      '<div class="kazancAlt">'+
        '<div><b>'+TL(k.hafta)+'</b><small>bu hafta</small></div>'+
        '<div><b>'+TL(k.net)+'</b><small>elimize geçen</small></div>'+
      '</div></div>'+
    '<div class="sec"><h2>Son 7 gün</h2></div>'+
    '<div class="grafik"><svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">'+
      '<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0" stop-color="#E8431C" stop-opacity=".26"/>'+
      '<stop offset="1" stop-color="#E8431C" stop-opacity="0"/></linearGradient></defs>'+
      '<path d="'+alan+'" fill="url(#g1)"/>'+
      '<path d="'+cizgi+'" fill="none" stroke="#E8431C" stroke-width="2.4" '+
      'stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>'+
      '<circle cx="'+son[0].toFixed(1)+'" cy="'+son[1].toFixed(1)+'" r="3.4" fill="#1E1E24"/></svg>'+
      '<div class="gunler">'+D.gunAd.map(function(g,i){
        return '<span class="'+(i===6?'bugun':'')+'">'+g+'</span>';
      }).join('')+'</div></div>'+
    '<div class="sec"><h2>Hesap dökümü</h2></div>'+
    '<div class="dokum">'+
      '<div class="dokumSatir"><span>Haftalık ciro</span><b>'+TL(k.hafta)+'</b></div>'+
      '<div class="dokumSatir"><span>Komisyon (%13)</span><b class="eksi">−'+TL(k.komisyon)+'</b></div>'+
      '<div class="dokumSatir"><span>Eline geçen</span><b>'+TL(k.net)+'</b></div>'+
      '<div class="dokumSatir"><span>Ödeme günü</span><b>Pazartesi</b></div></div>';
}

function ayarlarSayfa(){
  return '<div class="bas"><div class="sayfaAd">Ayarlar</div><div class="avatar">EK</div></div>'+
    '<div class="ayar">'+
      '<button class="ayarSatir" type="button" data-ayar="saat"><div class="sol">'+
        '<div class="et">Çalışma saati</div><div class="al">'+D.dukkan.saat+'</div></div>'+
        '<span class="ok">'+ik('ok')+'</span></button>'+
      '<button class="ayarSatir" type="button" data-ayar="adres"><div class="sol">'+
        '<div class="et">Adres</div><div class="al">Caferağa Mah. Moda Cd. No:12, Kadıköy</div></div>'+
        '<span class="ok">'+ik('ok')+'</span></button>'+
      '<button class="ayarSatir" type="button" data-ayar="iban"><div class="sol">'+
        '<div class="et">Ödeme hesabı</div><div class="al">TR•• 4471 · Her pazartesi</div></div>'+
        '<span class="ok">'+ik('ok')+'</span></button>'+
    '</div>'+
    '<div class="sec"><h2>Bildirim</h2></div>'+
    '<div class="ayar">'+
      '<button class="ayarSatir" type="button" data-ayar="ses"><div class="sol">'+
        '<div class="et">Sipariş sesi</div><div class="al">Yeni siparişte çal</div></div>'+
        '<span class="anahtar" aria-pressed="true" style="pointer-events:none"></span></button>'+
    '</div>'+
    '<div class="sec"><h2>Hesap</h2></div>'+
    '<div class="ayar">'+
      '<button class="ayarSatir" type="button" data-ayar="cikis"><div class="sol">'+
        '<div class="et tehliye">Çıkış yap</div></div></button>'+
    '</div>'+
    '<div class="surum">Sezer Abi · Dükkan Paneli · v1.0</div>';
}

var SAYFALAR={panel:panelSayfa,siparisler:siparislerSayfa,menu:menuSayfa,kazanc:kazancSayfa,ayarlar:ayarlarSayfa};

function ciz(){
  var g=$('#govde');
  g.innerHTML=SAYFALAR[D.sekme]();
  g.scrollTop=0;
  document.querySelectorAll('#nav .navb').forEach(function(b){
    b.setAttribute('aria-current', b.dataset.git===D.sekme?'page':'false');
  });
}

document.addEventListener('click',function(e){
  var t=e.target.closest('[data-git],[data-d],[data-filtre],[data-stok],[data-kabul],[data-red],[data-ilerle],[data-sure],[data-ayar]');
  if(!t) return;

  if(t.dataset.git){D.sekme=t.dataset.git;ciz();return}

  if(t.dataset.d){
    D.dukkan.durum=t.dataset.d;
    toast({acik:'Sipariş almaya başladın',yogun:'Yoğun moda geçtin',kapali:'Sipariş almayı durdurdun'}[t.dataset.d]);
    ciz();return;
  }

  if(t.dataset.filtre){filtre=t.dataset.filtre;ciz();return}

  if(t.dataset.stok!==undefined){
    var i=+t.dataset.stok;
    D.menu[i].stok=!D.menu[i].stok;
    toast(D.menu[i].ad+(D.menu[i].stok?' satışa açıldı':' tükendi'));
    ciz();return;
  }

  if(t.dataset.sure){
    var kart=t.closest('.sip');
    kart.querySelectorAll('[data-sure]').forEach(function(b){
      b.setAttribute('aria-pressed', b===t?'true':'false');
    });
    kart.dataset.seciliSure=t.dataset.sure;
    return;
  }

  if(t.dataset.kabul){
    var s1=D.siparisler.filter(function(x){return x.id===t.dataset.kabul})[0];
    if(!s1) return;
    var kart1=t.closest('.sip');
    if(kart1 && kart1.dataset.seciliSure) s1.sure=+kart1.dataset.seciliSure;
    s1.asama='hazirlanan';
    D.ozet.yeni--; D.ozet.hazirlanan++;
    toast(s1.id+' kabul edildi · '+s1.sure+' dk hazırlık');
    ciz();return;
  }

  if(t.dataset.red){
    var s2=D.siparisler.filter(function(x){return x.id===t.dataset.red})[0];
    if(!s2) return;
    D.siparisler=D.siparisler.filter(function(x){return x.id!==t.dataset.red});
    D.ozet.yeni--;
    toast(s2.id+' reddedildi');
    ciz();return;
  }

  if(t.dataset.ilerle){
    var s3=D.siparisler.filter(function(x){return x.id===t.dataset.ilerle})[0];
    if(!s3) return;
    if(s3.asama==='hazirlanan'){
      s3.asama='yolda'; D.ozet.hazirlanan--; toast(s3.id+' kuryeye verildi');
    } else {
      D.siparisler=D.siparisler.filter(function(x){return x.id!==s3.id});
      D.ozet.bugun++; toast(s3.id+' teslim edildi');
    }
    ciz();return;
  }

  if(t.dataset.ayar){toast('Bu bölüm yakında');return}
});

ciz();
})();
