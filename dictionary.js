'use strict';
const extraDictionary=`كَتَبَ|Yazmak|ketebe|ك ت ب||كَتَبَ / يَكْتُبُ / اُكْتُبْ / كِتَابَة
قَرَأَ|Okumak|karae|ق ر أ||قَرَأَ / يَقْرَأُ / اِقْرَأْ / قِرَاءَة
ذَهَبَ|Gitmek
جَاءَ|Gelmek
أَكَلَ|Yemek
شَرِبَ|İçmek
نَامَ|Uyumak
جَلَسَ|Oturmak
وَقَفَ|Durmak
فَتَحَ|Açmak
أَغْلَقَ|Kapatmak
سَمِعَ|Duymak
رَأَى|Görmek
عَلِمَ|Bilmek
فَهِمَ|Anlamak
دَرَسَ|Ders çalışmak
عَمِلَ|Çalışmak
لَعِبَ|Oynamak
سَأَلَ|Sormak
أَجَابَ|Cevap vermek
حَفِظَ|Ezberlemek
نَسِيَ|Unutmak
أَحَبَّ|Sevmek
بَاعَ|Satmak
اِشْتَرَى|Satın almak
دَخَلَ|Girmek
خَرَجَ|Çıkmak
رَجَعَ|Dönmek
سَافَرَ|Seyahat etmek
مَشَى|Yürümek
رَكَضَ|Koşmak
طَبَخَ|Yemek pişirmek
غَسَلَ|Yıkamak
لَبِسَ|Giymek
سَكَنَ|İkamet etmek
صَدِيق|Arkadaş|sadîk|ص د ق|أَصْدِقَاء
أَخ|Erkek kardeş
زَوْج|Eş (erkek)
زَوْجَة|Eş (kadın)
أُسْرَة|Aile
مَدِينَة|Şehir
قَرْيَة|Köy
بَلَد|Ülke
طَرِيق|Yol
مَطَار|Havalimanı
طَائِرَة|Uçak
قِطَار|Tren
حَافِلَة|Otobüs
بَحْر|Deniz
نَهْر|Nehir
جَبَل|Dağ
شَجَرَة|Ağaç
زَهْرَة|Çiçek
مَطَر|Yağmur
ثَلْج|Kar
رِيح|Rüzgâr
خُبْز|Ekmek
أَرُزّ|Pirinç
جُبْن|Peynir
زَيْت|Yağ
مِلْح|Tuz
عَسَل|Bal
تَمْر|Hurma
مَوْز|Muz
بُرْتُقَال|Portakal
لَيْمُون|Limon
عِنَب|Üzüm
سَمَك|Balık
صَبَاح|Sabah
مَسَاء|Akşam
لَيْل|Gece
أُسْبُوع|Hafta
شَهْر|Ay (zaman)
سَنَة|Yıl
غَدًا|Yarın
أَمْس|Dün
وَقْت|Vakit
دَقِيقَة|Dakika
جَمِيل|Güzel
قَبِيح|Çirkin
سَعِيد|Mutlu
حَزِين|Üzgün
قَوِيّ|Güçlü
ضَعِيف|Zayıf
بَطِيء|Yavaş
كَثِير|Çok
قَلِيل|Az
أَبْيَض|Beyaz
أَسْوَد|Siyah
أَحْمَر|Kırmızı
أَخْضَر|Yeşil
أَزْرَق|Mavi
أَصْفَر|Sarı
عِلْم|İlim
إِيمَان|İman
صَبْر|Sabır
شُكْر|Şükür
رَحْمَة|Merhamet
سَلَام|Barış, selam
حَقّ|Hak
عَدْل|Adalet
خَيْر|İyilik
نُور|Işık
قَلْب|Kalp
عَقْل|Akıl
دُعَاء|Dua
صَلَاة|Namaz
صَوْم|Oruç
مَعْرِفَة|Bilgi, tanıma
سُؤَال|Soru
جَوَاب|Cevap
دَرْس|Ders
كَلِمَة|Kelime
جُمْلَة|Cümle
حَرْف|Harf
صَوْت|Ses
مَعْنًى|Anlam
صَفْحَة|Sayfa`.split('\n').map(l=>{let [a,t,r='',root='',plural='',verbs='']=l.split('|');return {a,t,r,root,plural,verbs}});
const dictionaryKey='miray-arabic-dictionary-v4';let imported=[];try{imported=JSON.parse(localStorage.getItem(dictionaryKey)||'[]');if(!Array.isArray(imported))imported=[]}catch{}let selectedDict=new Set(),limitDict=40,visibleDict=[];const dictNorm=searchNorm;const dictId=w=>w.a+'\u0000'+w.t;function dictionaryRows(){return [...new Map([...base.map(w=>({...w,...(lex[norm(w.a)]||{})})),...extraDictionary,...imported].map(w=>[dictId(w),w])).values()]}
function renderDictionary(){let target=$('dictBook'),prev=target.value;target.replaceChildren(...state.books.map(b=>new Option(b.name,b.id)));target.value=state.books.some(b=>b.id===prev)?prev:current==='all'?'main':current;let all=dictionaryRows(),q=dictNorm($('dictSearch').value),rows=all.filter(w=>[w.a,w.t,w.r,w.root,w.plural,w.verbs].some(v=>dictNorm(v).includes(q)));visibleDict=rows.slice(0,limitDict);$('dictCount').textContent=all.length+' sözlük kaydı · '+rows.length+' sonuç';let el=$('dictResults');el.replaceChildren();for(let w of visibleDict){let box=document.createElement('div');box.className='panel';let title=document.createElement('h2');title.dir='rtl';title.textContent=ar(w);let meaning=document.createElement('p');meaning.textContent=w.t+(w.r?' · '+w.r:'');box.append(title,meaning);for(let [k,label] of [['root','Kök'],['plural','Çoğul'],['verbs','Fiil biçimleri'],['example','Örnek']])if(w[k]){let p=document.createElement('small');p.style.display='block';p.textContent=label+': '+w[k];box.append(p)}let row=document.createElement('div');row.className='row';let exists=state.words.some(x=>x.book===target.value&&dictNorm(x.a)===dictNorm(w.a)&&dictNorm(x.t)===dictNorm(w.t));let b=btn(exists?'Defterde ✓':selectedDict.has(dictId(w))?'Seçildi ✓':'Seç',()=>{let id=dictId(w);selectedDict.has(id)?selectedDict.delete(id):selectedDict.add(id);renderDictionary()});b.disabled=exists;let single=btn('Ekle',()=>{if(add(w,target.value)){save();refresh();$('dictStatus').textContent='Kelime eklendi.'}renderDictionary()},'primary');single.disabled=exists;row.append(btn('Dinle',()=>speak(w)),b,single);box.append(row);el.append(box)}$('dictMore').hidden=rows.length<=limitDict;$('dictAdd').textContent='Seçilenleri ekle ('+selectedDict.size+')'}
$('dictSearch').oninput=()=>{limitDict=40;renderDictionary()};$('dictBook').onchange=()=>{selectedDict.clear();renderDictionary()};$('dictMore').onclick=()=>{limitDict+=40;renderDictionary()};$('dictSelect').onclick=()=>{visibleDict.forEach(w=>selectedDict.add(dictId(w)));renderDictionary()};$('dictAdd').onclick=()=>{let n=0;for(let w of dictionaryRows())if(selectedDict.has(dictId(w))&&!state.words.some(x=>x.book===$('dictBook').value&&dictNorm(x.a)===dictNorm(w.a)&&dictNorm(x.t)===dictNorm(w.t)))n+=Number(add(w,$('dictBook').value));selectedDict.clear();save();refresh();renderDictionary();$('dictStatus').textContent=n+' kelime eklendi.'};$('dictImport').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;let raw=await f.text(),rows=f.name.endsWith('.json')?JSON.parse(raw):parseCSV(raw).map(([a,t,r])=>({a,t,r}));if(!Array.isArray(rows))throw Error();rows=rows.filter(w=>validWord(w)&&/[\u0600-\u06ff]/.test(w.a)&&w.t.trim()).map(w=>Object.fromEntries(['a','t','r','root','plural','verbs','example'].filter(k=>typeof w[k]==='string').map(k=>[k,w[k].trim()])));if(!rows.length)throw Error();let next=[...new Map([...imported,...rows].map(w=>[dictId(w),w])).values()];localStorage.setItem(dictionaryKey,JSON.stringify(next));imported=next;renderDictionary();$('dictStatus').textContent=rows.length+' sözlük kaydı işlendi.'}catch{$('dictStatus').textContent='Sözlük yüklenemedi; dosya biçimini veya cihaz depolamasını kontrol et.'}};

function formSuggestions(){let el=$('wordSuggestions');el.replaceChildren();let a=searchNorm($('ar').value),t=searchNorm($('tr').value);if(!a&&!t)return;let rows=dictionaryRows().filter(w=>(!a||searchNorm(w.a).includes(a))&&(!t||searchNorm(w.t).includes(t))).slice(0,8);for(let w of rows){let b=btn(w.a+' — '+w.t,()=>{for(let [k,id] of Object.entries(fields))if(w[k])$(id).value=w[k];el.replaceChildren()});b.type='button';el.append(b)}}
for(let id of ['ar','tr'])$(id).addEventListener('input',formSuggestions);$('suggest').onclick=formSuggestions;$('form').addEventListener('reset',()=>$('wordSuggestions').replaceChildren());
