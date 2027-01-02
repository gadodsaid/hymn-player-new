"use strict";
/* مساعد عازف الترانيم — نسخة مستقلة قابلة للتثبيت */
const NOTES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const FLAT = {Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"};
const BANNED = ["العذراء","عذراء","العدرا","عدرا","القديسين","قديسين","القديسة","قديسة","القديس","شفاعة","شفاعتك","شفيعة","أم النور","والدة الإله","أم الله","مريم العذراء","أم المخلص","البتول","بتول","الأنبا","انبا","ذكصولوجية","مارجرجس","مارمينا","البابا شنودة","افرحي يا مريم","السلام لك يا مريم","أمنا مريم","طوباك يا مريم","طوباكي يا مريم","يا مريم البكر","يا مريم يا أمنا","مجد مريم","في حضن مريم","شكرا يا مريم","ave maria","hail mary","virgin mary","our lady"];
const SOURCES = [
 {id:"zamar",name:"زامار",url:"https://zamarapp.com/",role:"الكوردات المضمونة ونقل المفتاح",grade:"موثّقة",cls:"verified",search:"https://zamarapp.com/",searchQuery:false},
 {id:"praisewithus",name:"سبّح معنا",url:"https://www.praisewithus.com/",role:"مقارنة وتحقّق — كلمات وكوردات PDF بإذن أصحاب الترانيم",grade:"موثّقة",cls:"verified",search:"https://www.praisewithus.com/?s=",searchQuery:true},
 {id:"taranim",name:"ترانيم عربية",url:"https://taranimarabia.org/allsongschords",role:"مقارنة وتحقّق — كوردات مُراجَعة بعناية",grade:"موثّقة",cls:"verified",search:"https://taranimarabia.org/allsongschords",searchQuery:false},
 {id:"chordat",name:"كوردات",url:"https://chordat.com/",role:"أرشيف احتياطي — يحتاج مراجعة سمعية",grade:"أرشيف",cls:"archive",search:"https://chordat.com/",searchQuery:false},
 {id:"tasbe7na",name:"تسبيحنا",url:"https://tasbe7na.com/",role:"الكلمات والعرض والمقامات",grade:"كلمات وعرض",cls:"archive",search:"https://tasbe7na.com/web/"},
 {id:"annamu",name:"النمو في المسيح",url:"https://annamu-fi-almassih.com/",role:"اكتشاف وإحالة فقط",grade:"إحالة",cls:"archive",search:"https://annamu-fi-almassih.com/?s="},
 {id:"arabicbible",name:"صوتيات الخدمة العربية",url:"https://audio.arabicbible.com/songs.php",role:"اكتشاف واستماع وإحالة فقط",grade:"إحالة",cls:"archive",search:"https://audio.arabicbible.com/songs.php"},
 {id:"almsa",name:"اللمسة الشافية",url:"https://almsa-one.blogspot.com/",role:"اكتشاف عناوين وكلمات فقط مع فرز يدوي",grade:"إحالة",cls:"archive",search:"https://almsa-one.blogspot.com/search?q="}
];
const VERSES = {
 "تسبيح وعبادة":{text:"اعْبُدُوا الرَّبَّ بِفَرَحٍ. ادْخُلُوا إِلَى حَضْرَتِهِ بِتَرَنُّمٍ.",ref:"المزمور 100: 2"},
 "شكر وحمد":{text:"كُلُّ نَسَمَةٍ فَلْتُسَبِّحِ الرَّبَّ. هَلِّلُويَا.",ref:"المزمور 150: 6"},
 "صلاة وتكريس":{text:"هَلُمَّ نَسْجُدُ وَنَرْكَعُ وَنَجْثُو أَمَامَ الرَّبِّ خَالِقِنَا.",ref:"المزمور 95: 6"},
 "خلاص ونعمة":{text:"الرَّبُّ رَاعِيَّ فَلاَ يُعْوِزُنِي شَيْءٌ.",ref:"المزمور 23: 1"},
 "ميلاد":{text:"فَقَالَ لَهُمُ الْمَلاَكُ: «لاَ تَخَافُوا! فَهَا أَنَا أُبَشِّرُكُمْ بِفَرَحٍ عَظِيمٍ يَكُونُ لِجَمِيعِ الشَّعْبِ: أَنَّهُ وُلِدَ لَكُمُ الْيَوْمَ فِي مَدِينَةِ دَاوُدَ مُخَلِّصٌ هُوَ الْمَسِيحُ الرَّبُّ.»",ref:"لوقا 2: 10-11"},
 "قيامة":{text:"لَيْسَ هُوَ ههُنَا، لكِنَّهُ قَامَ! اُذْكُرْنَ كَيْفَ كَلَّمَكُنَّ وَهُوَ بَعْدُ فِي الْجَلِيلِ.",ref:"لوقا 24: 6"},
 "أطفال":{text:"مِنْ أَفْوَاهِ الأَطْفَالِ وَالرُّضَّعِ أَسَّسْتَ حَمْدًا بِسَبَبِ أَضْدَادِكَ، لِتَسْكِيتِ عَدُوٍّ وَمُنْتَقِمٍ.",ref:"المزمور 8: 2"},
 "مناسبات":{text:"مَعُونَتِي مِنْ عِنْدِ الرَّبِّ، صَانِعِ السَّمَاوَاتِ وَالأَرْضِ.",ref:"المزمور 121: 2"},
 "أخرى":{text:"اَللهُ لَنَا مَلْجَأٌ وَقُوَّةٌ. عَوْنًا فِي الضِّيقَاتِ وُجِدَ شَدِيدًا.",ref:"المزمور 46: 1"}
};
function L(text,chords){return{text,chords:chords||[]};}
const STARTER = [
 {id:"ps100",title:"اعبدوا الرب بفرح",category:"تسبيح وعبادة",key:"G",tempo:96,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 100 — فاندايك، مشاع عام",lines:[L("اعبدوا الرب بفرح",["G","C"]),L("ادخلوا إلى حضرته بترنّم",["D","G"]),L("اعلموا أن الرب هو الله",["Em","C"]),L("هو صنعنا وله نحن",["D","G"])]},
 {id:"ps23",title:"الرب راعيّ",category:"خلاص ونعمة",key:"D",tempo:72,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 23 — فاندايك، مشاع عام",lines:[L("الرب راعيّ فلا يعوزني شيء",["D","G"]),L("في مراعٍ خضر يربضني",["Bm","A"]),L("إلى مياه الراحة يوردني",["G","D"]),L("يردّ نفسي يهديني إلى سبل البر",["Em","A","D"])]},
 {id:"ps150",title:"كل نسمة فلتسبّح الرب",category:"شكر وحمد",key:"C",tempo:112,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 150 — فاندايك، مشاع عام",lines:[L("سبّحوا الله في قدسه",["C","F"]),L("سبّحوه في فلك قوته",["G","C"]),L("سبّحوه على قواته",["Am","F"]),L("كل نسمة فلتسبّح الرب هللويا",["G","C"])]},
 {id:"ps121",title:"أرفع عيني إلى الجبال",category:"صلاة وتكريس",key:"Am",tempo:76,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 121 — فاندايك، مشاع عام",lines:[L("أرفع عيني إلى الجبال",["Am","F"]),L("من حيث يأتي عوني",["C","G"]),L("معونتي من عند الرب",["Am","F"]),L("صانع السماوات والأرض",["E","Am"])]},
 {id:"ps95",title:"هلّم نسجد ونركع",category:"تسبيح وعبادة",key:"E",tempo:84,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 95 — فاندايك، مشاع عام",lines:[L("هلّم نرنّم للرب",["E","A"]),L("نهتف لصخرة خلاصنا",["B","E"]),L("هلّم نسجد ونركع",["C#m","A"]),L("ونجثو أمام الرب خالقنا",["B","E"])]},
 {id:"ps46",title:"الله لنا ملجأ وقوة",category:"مناسبات",key:"A",tempo:80,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 46 — فاندايك، مشاع عام",lines:[L("الله لنا ملجأ وقوة",["A","D"]),L("عونًا في الضيقات وجد شديدًا",["E","A"]),L("لذلك لا نخشى ولو تزحزحت الأرض",["F#m","D"]),L("الرب معنا ملجأنا إله يعقوب",["E","A"])]}
];

/* مكتبة آلاف الترانيم: فهرس عام من سبّح معنا (library.json) — عناوين وتصنيفات وروابط فقط */
const CAT_MAP={"تسبيح":"تسبيح وعبادة","عبادة":"تسبيح وعبادة","ترنيم":"تسبيح وعبادة",
 "شكر":"شكر وحمد","الفرح":"شكر وحمد","راس السنه":"شكر وحمد",
 "ترانيم أطفال":"أطفال","ترانيم الميلاد":"ميلاد","القيامة":"قيامة","ترانيم الصلب و القيامة":"قيامة",
 "تكريس":"صلاة وتكريس","صلوات":"صلاة وتكريس","توبة":"صلاة وتكريس",
 "الخلاص":"خلاص ونعمة","النعمة":"خلاص ونعمة","الإيمان":"خلاص ونعمة","الصليب":"خلاص ونعمة",
 "الغفران":"خلاص ونعمة","الشفاء":"خلاص ونعمة","السلام":"خلاص ونعمة","الرعايه":"خلاص ونعمة",
 "الحرب الروحيه":"خلاص ونعمة","الانتظار":"خلاص ونعمة","الغربه":"خلاص ونعمة","ايات":"خلاص ونعمة",
 "نظم المزامير":"تسبيح وعبادة","بركه للبلد":"مناسبات","تراث":"مناسبات"};
function categoryFor(sourceCats){
  for(const c of sourceCats)if(CAT_MAP[c]&&c!=="ترنيم")return CAT_MAP[c];
  return "تسبيح وعبادة";
}
const SRC_URL={
 zamar:id=>"https://zamarapp.com/ar/song/"+id,
 praisewithus:id=>"https://www.praisewithus.com/?post_type=songs&p="+id,
 taranim:id=>"https://taranimarabia.org/song/"+id,
 arabicbible:id=>"https://audio.arabicbible.com/words.php?id="+id,
 tasbe7na:(id,title)=>"https://tasbe7na.com/songs/"+encodeURIComponent(title)
};
/* العربية فقط: عنوان عربي غالب، وكلمات عربية غالبة إن وُجدت.
   كلمة لاتينية عابرة في عنوان عربي (Medley أو mp4 أو اسم فريق) لا تحذف الترنيمة. */
function isArabicText(text){
  const t=String(text||"");
  if(/باللغة\s+(?:الانكليزية|الإنجليزية|الكلدانية)|باللهجة\s+التركية|تركية\s+مترجمة|\((?:كردي|كوردي)\)|[ەۆێڕڵ]/.test(t))return false;
  let ar=0,lat=0;
  for(const w of t.split(/\s+/)){
    if(/[\u0621-\u064A\u066E-\u06D3]/.test(w))ar++;
    else if(/[A-Za-z]/.test(w))lat++;
  }
  if(ar===0&&lat===0)return true;
  return ar>0&&ar>=lat;
}
function isArabicHymn(h){
  if(!h||!isArabicText(h.title))return false;
  const lines=(h.lines||[]).map(l=>l&&l.text||"").join(" ");
  return !lines.trim()||isArabicText(lines);
}
function buildLibrary(lib){
  if(!lib)return[];
  const cats=lib.cats||[],srcs=lib.srcs||[],singers=lib.singers||[];
  return (lib.rows||[]).filter(r=>r&&r[2]&&!isExcluded(r[2])&&isArabicText(r[2])).map(r=>{
    const src=srcs[r[0]]||"tasbe7na";
    const singerIdx=[...(r[4]>=0?[r[4]]:[]),...(Array.isArray(r[8])?r[8]:[])];
    const singerNames=[...new Set(singerIdx.map(i=>singers[i]).filter(Boolean))];
    const singer=singerNames.join("، ");
    const sourceUrl=r[7]||(SRC_URL[src]?SRC_URL[src](r[1],r[2]):"");
    const singerPage=/\/singer\//.test(sourceUrl);
    const s=SOURCES.find(x=>x.id===src);
    return{id:src.slice(0,3)+"-"+(r[1]||normAr(r[2]).replace(/\s+/g,"-")),
      title:r[2],category:cats[r[3]]||"تسبيح وعبادة",occasion:cats[r[3]]||"اجتماع عبادة",
      keywords:((r[6]||"")+" "+singerNames.join(" ")).trim(),singer,singers:singerNames,key:r[5]||"",tempo:0,source:src,linkOnly:true,
      sourceUrl,sourceUrlKind:singerPage?"singer":"song",youtube:"",
      origin:singerPage?("برابط صفحة المرنّم في "+(s?s.name:src)+" وفيها ترانيمه ومنها هذه الترنيمة")
        :("برابط مصدرها في "+(s?s.name:src)+" للوصول إلى كلماتها"+(s&&s.grade==="موثّقة"?" وكورداتها الموثّقة":"، والكوردات تُتحقّق من مصدر موثّق")),
      lines:[]};
  });
}
let LIBRARY=[];
function allSeed(){return [...STARTER,...LIBRARY];}
const ALL_SEED=STARTER;

/* ===== منطق قابل للاختبار ===== */
function normRoot(r){return FLAT[r]||r;}
function transposeChord(chord,semi){
  const m=String(chord).trim().match(/^([A-G](?:#|b)?)(.*)$/);
  if(!m)return chord;
  let root=normRoot(m[1]);let rest=m[2]||"";
  let bass="";
  const slash=rest.indexOf("/");
  if(slash>=0){bass=rest.slice(slash+1);rest=rest.slice(0,slash);}
  const idx=NOTES.indexOf(root);if(idx<0)return chord;
  let out=NOTES[(idx+semi%12+12)%12]+rest;
  if(bass){const bm=bass.match(/^([A-G](?:#|b)?)(.*)$/);if(bm){const bi=NOTES.indexOf(normRoot(bm[1]));if(bi>=0)out+="/"+NOTES[(bi+semi%12+12)%12]+bm[2];}}
  return out;
}
function transposeKey(key,semi){return transposeChord(key,semi);}
let BANNED_RE=null;
function isExcluded(text){
  if(!BANNED_RE)BANNED_RE=BANNED.map(w=>new RegExp("(^|\\s|يا)"+normAr(w).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(\\s|$)"));
  const t=normAr(text);
  return BANNED_RE.some(re=>re.test(t));
}
const FLOW={"تسبيح وعبادة":1,"شكر وحمد":2,"ميلاد":2,"قيامة":2,"أطفال":3,"خلاص ونعمة":4,"مناسبات":4,"أخرى":5,"صلاة وتكريس":6};
function keyDistance(a,b){
  const pa=String(a).match(/^([A-G](?:#|b)?)(m?)/),pb=String(b).match(/^([A-G](?:#|b)?)(m?)/);
  if(!pa||!pb)return 6;
  let d=Math.abs(NOTES.indexOf(normRoot(pa[1]))-NOTES.indexOf(normRoot(pb[1])));
  d=Math.min(d,12-d);
  if((pa[2]==="m")!==(pb[2]==="m"))d+=1;
  return d;
}
function suggestOrder(hymns,occasion){
  const flow=(typeof OCCASION_FLOW!=="undefined"&&OCCASION_FLOW[occasion])||FLOW;
  const arr=[...hymns];
  arr.sort((a,b)=>{
    const fa=flow[a.category]||5,fb=flow[b.category]||5;
    if(fa!==fb)return fa-fb;
    return (b.tempo||80)-(a.tempo||80);
  });
  return arr.map((h,i)=>{
    let reason;
    if(i===0)reason="افتتاحيةٌ ترفع القلب بالتسبيح";
    else if(i===arr.length-1)reason="ختامٌ يُرسل الجماعة بسلام وتكريس";
    else if((FLOW[h.category]||5)>=(FLOW[arr[i-1].category]||5))reason="تدرّج طبيعي في العبادة من التسبيح إلى التأمل";
    else reason="انتقال موضوعي مناسب";
    if(i>0&&arr[i-1].key&&h.key&&keyDistance(arr[i-1].key,h.key)<=2)reason+="، ومفتاحها قريب من السابقة";
    return{hymn:h,reason};
  });
}
function medleyPairs(ordered){
  const out=[];
  for(let i=0;i<ordered.length-1;i++){
    const a=ordered[i].hymn||ordered[i],b=ordered[i+1].hymn||ordered[i+1];
    const kd=(a.key&&b.key)?keyDistance(a.key,b.key):99,td=Math.abs((a.tempo||80)-(b.tempo||80));
    const sameCat=a.category===b.category;
    if(kd===99&&(sameCat||a.occasion===b.occasion||Math.abs((FLOW[a.category]||5)-(FLOW[b.category]||5))<=1)){
      out.push({from:a,to:b,score:1,
        how:"التصنيف أو المناسبة نفسهما: يمكن وصلهما كميدلي بعد التحقّق من مفتاح كل واحدة وإيقاعها في مصدرها، وانقل مفتاح التالية عند الحاجة",
        tempo:"تحقّق من الإيقاعين في المصدر وقرّبهما تدريجيًا"});
    }else if(kd===0||(kd<=2&&td<=30)){
      out.push({from:a,to:b,score:(sameCat?2:0)+(2-kd)+(td<=8?1:0),
        how:kd===0?"المفتاح نفسه تقريبًا: ادخل مباشرة من آخر كورد في الأولى إلى أول كورد في التالية دون توقف":
            "المفتاحان متقاربان: اعزف كوردًا وسيطًا أو انقل مفتاح التالية "+kd+" نصف درجة لتتصل بسلاسة",
        tempo:td<=8?"الإيقاعان متقاربان جدًا":"قرّب الإيقاع تدريجيًا في آخر سطر من الأولى"});
    }
  }
  return out;
}
function parseLyrics(raw){
  const rows=String(raw||"").split(/\r?\n/);
  const lines=[];const chordRe=/^[A-G](?:#|b)?(?:m|maj|min|dim|aug|sus|add)?\d*(?:\/[A-G](?:#|b)?)?$/;
  for(let i=0;i<rows.length;i++){
    const row=rows[i].trim();if(!row)continue;
    if(row.includes("[")){
      const chords=[...row.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1].trim());
      lines.push(L(row.replace(/\[[^\]]+\]/g,"").trim(),chords));
    }else{
      const toks=row.split(/\s+/);
      if(toks.length&&toks.every(t=>chordRe.test(t))&&i+1<rows.length&&rows[i+1].trim()){
        lines.push(L(rows[i+1].trim(),toks));i++;
      }else lines.push(L(row,[]));
    }
  }
  return lines;
}
function normAr(t){
  return String(t||"").normalize("NFC")
    .replace(/[\u064B-\u065F\u0670\u0640\u200B-\u200D\uFEFF]/g,"")
    .replace(/[إأآٱا]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")
    .replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ء/g,"")
    .replace(/ک/g,"ك").replace(/ی/g,"ي")
    .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-0x660))
    .replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim().toLowerCase();
}
function searchText(h){
  if(!h._s)h._s=normAr([h.title,h.category,h.occasion||"",h.keywords||"",
    ...(h.linkOnly?[]:(h.lines||[]).map(l=>l.text))].join(" "));
  return h._s;
}
function tokenSet(text){
  const set=new Set();set.pref=new Set();set.del=new Set();
  for(const tok of String(text||"").split(/\s+/)){
    if(!tok)continue;
    for(const v of [tok,tok.replace(/^و/,""),tok.replace(/^ال/,""),tok.replace(/^وال/,""),stripAffix(tok)]){
      if(!v)continue;
      set.add(v);
      for(let i=4;i<v.length;i++)set.pref.add(v.slice(0,i));
      if(v.length>=5)for(let i=0;i<v.length;i++)set.del.add(v.slice(0,i)+v.slice(i+1));
    }
  }
  return set;
}
function hymnTokens(h){
  if(!h._tok)h._tok=tokenSet(searchText(h));
  return h;
}
function hymnFullTokens(h){
  hymnTokens(h);
  if(!h._kwTok)h._kwTok=tokenSet(normAr(h.keywords||""));
  if(!h._nnames)h._nnames=singerNamesOf(h).map(normAr);
  if(h._nkw===undefined)h._nkw=normAr(h.keywords||"");
  if(h._excluded===undefined)h._excluded=isExcluded(h.title)||!isArabicHymn(h);
  return h;
}
const DIALECT={"علشان":["عشان","لاجل"],"عشان":["علشان"],"ازاي":["كيف"],"كده":["هيك","كدا"],"كدا":["كده"],"مش":["مو"],"مو":["مش"],"عايز":["بدي","اريد"],"بدي":["عايز","اريد"],"دلوقتي":["هلا","الان"],"هلا":["دلوقتي","الان"],"اوي":["كتير"],"كتير":["اوي"],"اللي":["الذي"],"ده":["هذا"],"دي":["هذه"],"كمان":["ايضا"],"لسه":["بعد"],"عشانك":["لاجلك"]};
function stripAffix(w){
  let v=w.replace(/^(وال|بال|فال|كال|لل|ال|و|ب|ل|ف)/,"");
  v=v.replace(/(ني|نا|ها|هم|كم|كن|ه|ك|ي)$/,"");
  return v.length>=2?v:w;
}
function edit1(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  let i=0,j=0,diff=0;
  while(i<a.length&&j<b.length){
    if(a[i]===b[j]){i++;j++;}
    else{diff++;if(diff>1)return false;
      if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}
  }
  return diff+(a.length-i)+(b.length-j)<=1;
}
function wordScore(word,tokens,text){
  if(tokens.has(word))return 3;
  const bare=stripAffix(word);
  if(bare!==word&&tokens.has(bare))return 3;
  for(const syn of DIALECT[word]||[])if(tokens.has(syn)||text.includes(syn))return 2;
  if(text.includes(word))return 2;
  if(word.length>=5&&tokens.del){
    if(tokens.del.has(word))return 1;
    for(let i=0;i<word.length;i++){
      const d=word.slice(0,i)+word.slice(i+1);
      if(tokens.has(d)||tokens.del.has(d))return 1;
    }
  }
  return 0;
}
function searchHymns(list,q,cat,favIds,occasion,source){
  const nq=normAr(q),words=nq?nq.split(/\s+/).filter(Boolean):[];
  const base=(list||[]).filter(h=>
    (!cat||cat==="الكل"||h.category===cat)&&
    (!occasion||occasion==="كل المناسبات"||h.occasion===occasion)&&
    (!source||source==="كل المصادر"||h.source===source)&&
    (!favIds||favIds.has(h.id))&&
    !(h._excluded!==undefined?h._excluded:(h._excluded=isExcluded(h.title)||!isArabicHymn(h))));
  if(!words.length)return base;
  const scored=[];
  // مرور سريع أولًا: مطابقة نصية/كلمات بسيطة دون بناء فهارس تقريبية لكل المكتبة،
  // حتى لا يعلّق البحث الأول على الهاتف. الفهرس التقريبي يُبنى فقط عند غياب نتيجة كاملة.
  for(const h of base){
    const text=searchText(h);
    if(words.every(w=>text.includes(w))){scored.push({h,score:words.length*3,full:true});continue;}
    if(!h._simple){h._simple=new Set();for(const tok of text.split(/\s+/)){if(!tok)continue;
      h._simple.add(tok);h._simple.add(tok.replace(/^وال/,""));h._simple.add(tok.replace(/^ال/,""));h._simple.add(stripAffix(tok));}}
    let score=0,matched=0;
    for(const w of words){const sc=h._simple.has(w)||h._simple.has(stripAffix(w))?3:
      (DIALECT[w]||[]).some(syn=>h._simple.has(syn)||text.includes(syn))?2:text.includes(w)?2:0;
      score+=sc;if(sc>0)matched++;}
    if(matched===words.length)scored.push({h,score,full:true});
  }
  if(!scored.length){
    for(const h of base){
      const text=searchText(h);hymnTokens(h);
      let score=0,matched=0;
      for(const w of words){const sc=wordScore(w,h._tok,text);score+=sc;if(sc>0)matched++;}
      if(matched===words.length)scored.push({h,score,full:true});
      else if(words.length>=4&&matched>=Math.max(3,Math.ceil(words.length*2/3)))scored.push({h,score,full:false});
    }
  }
  const full=scored.filter(x=>x.full);
  const use=full.length?full:scored;
  return use.sort((a,b)=>b.score-a.score||(a.h.title<b.h.title?-1:a.h.title>b.h.title?1:0)).map(x=>x.h);
}
const SCREENS=["home","library","hymn","singer","suggestions","verses","sources","add","backup","offline"];
/* بيانات العمل دون إنترنت: المكتبة وملفات التطبيق والأيقونات (الأحجام تقريبية لشريط التقدّم) */
const OFFLINE_CACHE="hymn-player-v19";
const OFFLINE_ASSETS=[
 {url:"./",label:"صفحة التطبيق",size:25813},
 {url:"index.html",label:"صفحة التطبيق",size:25813},
 {url:"styles.css?v=19",label:"تنسيق التطبيق",size:9403},
 {url:"app.js?v=19",label:"برمجة التطبيق",size:99201},
 {url:"library.json?v=19",label:"مكتبة الترانيم",size:1127266},
 {url:"manifest.webmanifest",label:"بيانات التثبيت",size:700},
 {url:"icons/icon-192.png",label:"أيقونة التطبيق",size:20390},
 {url:"icons/icon-512.png",label:"شعار التطبيق",size:110415},
 {url:"icons/icon-maskable-512.png",label:"أيقونة التطبيق",size:72274}
];
const SHARE_URL="https://gadodsaid.github.io/hymn-player-new/";
const SHARE_TEXT="مساعد عازف الترانيم — موسوعة ترانيم إنجيلية للعازف والمرنّم: بحث وكوردات موثّقة المصدر وترتيب وميدلي وآيات مناسبة.\nنحو خدمة أفضل\nفكرة التطبيق: Samuel Samaan\n"+SHARE_URL;
function hymnPlainText(h,semi,withChords){
  semi=semi||0;
  let out=h.title+(h.key?"\nالمفتاح: "+transposeKey(h.key,semi):"")+"\n\n";
  if(h.linkOnly&&h.sourceUrl)out+="الكلمات والكوردات الموثّقة في مصدرها: "+h.sourceUrl+"\n";
  h.lines.forEach(l=>{
    if(withChords&&l.chords.length)out+=l.chords.map(c=>transposeChord(c,semi)).join("   ")+"\n";
    out+=l.text+"\n";
  });
  return out.trim();
}
const GUITAR={G7:"320001","D/F#":"xx0232",C:"x32010",D:"xx0232",E:"022100",F:"133211",G:"320003",A:"x02220",B:"x24442",Am:"x02210",Dm:"xx0231",Em:"022000",Bm:"x24432","F#m":"244222","C#m":"x46654","G#m":"466444"};
const PIANO={C:["C","E","G"],D:["D","F#","A"],E:["E","G#","B"],F:["F","A","C"],G:["G","B","D"],A:["A","C#","E"],B:["B","D#","F#"],Am:["A","C","E"],Dm:["D","F","A"],Em:["E","G","B"],Bm:["B","D","F#"],"F#m":["F#","A","C#"],"C#m":["C#","E","G#"]};
function pianoNotes(chord){
  const m=String(chord).match(/^([A-G](?:#|b)?)(.*)$/);if(!m)return[];
  const root=NOTES.indexOf(normRoot(m[1]));if(root<0)return[];
  let rest=m[2]||"",bass="";
  const sl=rest.indexOf("/");if(sl>=0){bass=rest.slice(sl+1);rest=rest.slice(0,sl);}
  let iv=[0,4,7];
  if(/^dim/.test(rest))iv=[0,3,6];
  else if(/^aug/.test(rest))iv=[0,4,8];
  else if(/^sus2/.test(rest))iv=[0,2,7];
  else if(/^sus/.test(rest))iv=[0,5,7];
  else if(/^m(?!aj)/.test(rest))iv=[0,3,7];
  if(/maj7/.test(rest))iv.push(11);
  else if(/(^|[^0-9])7/.test(rest))iv.push(10);
  if(/(^|[^0-9])6/.test(rest))iv.push(9);
  if(/9/.test(rest))iv.push(14);
  const notes=iv.map(i=>NOTES[(root+i)%12]);
  if(bass){const bm=bass.match(/^([A-G](?:#|b)?)/);if(bm)notes.unshift(NOTES[NOTES.indexOf(normRoot(bm[1]))]);}
  return notes;
}
function guitarShape(chord){
  if(GUITAR[chord])return GUITAR[chord];
  const m=String(chord).match(/^([A-G](?:#|b)?)(.*)$/);if(!m)return"—";
  const root=NOTES.indexOf(normRoot(m[1]));if(root<0)return"—";
  let rest=(m[2]||"").split("/")[0];
  const minor=/^m(?!aj)/.test(rest),dim=/^dim/.test(rest),seven=/(^|[^0-9])7/.test(rest)&&!/maj7/.test(rest);
  const eFret=(root-NOTES.indexOf("E")+12)%12,aFret=(root-NOTES.indexOf("A")+12)%12;
  const useE=eFret<=aFret,fret=useE?eFret:aFret;
  const shape=dim?"dim":(/sus/.test(rest)?"sus4":(/maj7/.test(rest)?"maj7":(minor?(seven?"m7":"m"):(seven?"7":""))));
  const pat=useE?{"":"022100","m":"022000","7":"020100","m7":"020000","dim":"xx1212","sus4":"022200","maj7":"021100"}[shape]
                :{"":"x02220","m":"x02210","7":"x02020","m7":"x02010","dim":"xx1212","sus4":"x02230","maj7":"x02120"}[shape];
  if(fret===0)return pat;
  return "باريه عند الحنكة "+fret+" (شكل "+(useE?"E":"A")+shape+": "+pat.split("").map(d=>d==="x"?"x":String(+d+fret)).join("-")+")";
}
/* ===== مناسبة الترنيم وموضوعها واقتراحات المرنّم ===== */
const MEETING_OCCASIONS=["اجتماع عبادة","اجتماع تسبيح","اجتماع صلاة","اجتماع دراسة كتاب","اجتماع شباب","اجتماع شبيبة","اجتماع إعدادي وثانوي","اجتماع سيدات","اجتماع رجال","اجتماع أسرة وعائلات","اجتماع أطفال","مدارس الأحد","انتعاشية","خلوة روحية","مؤتمر خدّام","مؤتمر شباب","مؤتمر سيدات","مؤتمر عائلات","مؤتمر عام","عشاء الرب","معمودية","عرس","خطوبة","جنازة","تعزية","رأس السنة","عيد الميلاد","أسبوع الآلام","عيد القيامة","عيد العنصرة","عيد الشكر","كرازة وإرسالية","تدشين ورسامة","مجموعة صغيرة واجتماع بيت","اجتماع كرازي","سهرة تسبيح","ليلة صلاة وصوم","تكريس أطفال","أحد الشعانين","صلاة من أجل البلد","مناسبة عائلية"];
const MEETING_TOPICS=["الكل","تسبيح","عبادة","سجود","شكر وحمد","فرح","صلاة","توبة وغفران","تكريس","إيمان وثقة","خلاص ونعمة","الصليب","القيامة","الميلاد","الروح القدس","رعاية الرب","سلام وراحة","شفاء","انتظار الرب","الحرب الروحية","الغربة والحنين","بركة للبلد","نظم المزامير","تراث","أطفال","محبة الله","حضور الرب","مجيء الرب","كلمة الله","آيات ملحّنة","حماية واتكال","تعزية في الضيق","خدمة وكرازة","كنيسة ووحدة","أسرة","قداسة وتلمذة","حرية وتحرير"];
const NAMED_SINGERS=["فريق ألحان الرجاء","فريق الحياة الأفضل","فريق التسبيح","فريق أنهار الحياة","فريق كنيسة قصر الدوبارة","فريق الخبر السار","فريق ترانيم السماء","فريق الحصاد","فريق الرسالة","فريق نداء الملكوت","فريق ألفا","فريق ميراث الأمم","فريق بداية جديدة","فريق سهام الكلمة","فريق ترانيم الانتصار","فريق للرب نرنم","فريق المخلص","فريق نور للأمم","فريق أنغام السماء","فريق عمانوئيل","فريق 24/7","فريق رياضة وبطولة","نجيب لبيب","ناصف صبحي","ماهر فايز","زياد شحادة","إسحق كرمي","فاديا بزي","هاني نبيل","منير حبيب","بهجت عدلي","ليديا شديد","صموئيل فاروق","ستيلا عزيز","عيسى كعبر","ناصر موسى","فيليب ويصا","زكريا حنا","هاني أنيس","أيمن كفروني","ثامار زنانيري","إيريني أبو جابر","غسان بطرس","مينا جميل","باسم شكري","ماجد عادل","جرجس نبيل","وحيد عازر","مهيب مخلوف","ترنيم صباح","جومانا مدور","لبيب العساف","بيتر ويصا"];
const TOPIC_CATS={"تسبيح":["تسبيح وعبادة"],"عبادة":["تسبيح وعبادة","صلاة وتكريس"],"سجود":["صلاة وتكريس","تسبيح وعبادة"],
 "شكر وحمد":["شكر وحمد"],"فرح":["شكر وحمد","تسبيح وعبادة"],"صلاة":["صلاة وتكريس"],
 "توبة وغفران":["صلاة وتكريس","خلاص ونعمة"],"تكريس":["صلاة وتكريس"],"إيمان وثقة":["خلاص ونعمة"],
 "خلاص ونعمة":["خلاص ونعمة"],"الصليب":["خلاص ونعمة","قيامة"],"القيامة":["قيامة"],"الميلاد":["ميلاد"],
 "الروح القدس":["تسبيح وعبادة","صلاة وتكريس"],"رعاية الرب":["خلاص ونعمة"],"سلام وراحة":["خلاص ونعمة","صلاة وتكريس"],
 "شفاء":["خلاص ونعمة"],"انتظار الرب":["خلاص ونعمة","صلاة وتكريس"],"الحرب الروحية":["خلاص ونعمة"],
 "الغربة والحنين":["خلاص ونعمة"],"بركة للبلد":["شكر وحمد","صلاة وتكريس"],"نظم المزامير":["تسبيح وعبادة"],
 "تراث":["تسبيح وعبادة","شكر وحمد"],"أطفال":["أطفال"],"محبة الله":["خلاص ونعمة","تسبيح وعبادة"],
 "حضور الرب":["تسبيح وعبادة","صلاة وتكريس"],"مجيء الرب":["خلاص ونعمة","تسبيح وعبادة"],"كلمة الله":["صلاة وتكريس","خلاص ونعمة"],
 "آيات ملحّنة":["تسبيح وعبادة","صلاة وتكريس"],"حماية واتكال":["خلاص ونعمة"],"تعزية في الضيق":["خلاص ونعمة","صلاة وتكريس"],
 "خدمة وكرازة":["خلاص ونعمة","تسبيح وعبادة"],"كنيسة ووحدة":["تسبيح وعبادة","شكر وحمد"],"أسرة":["شكر وحمد","صلاة وتكريس"],
 "قداسة وتلمذة":["صلاة وتكريس"],"حرية وتحرير":["خلاص ونعمة"]};
const TOPIC_WORDS={"تسبيح":["تسبيح","سبح","هللويا","مجد","رنم","هتاف"],"عبادة":["عبادة","اعبد","نعبد","عابد"],
 "سجود":["سجد","اسجد","ركع","جثو","خشوع"],"شكر وحمد":["شكر","حمد","كللت","احمدك","اشكرك"],
 "فرح":["الفرح","فرح","ابتهج","سرور","افرح"],"صلاة":["صلوات","صلاة","صلي","دعاء","ابانا","اصلي"],
 "توبة وغفران":["توبة","الغفران","توب","اغفر","ارجع","ندم","خطايا"],"تكريس":["تكريس","كرس","سلمت","اتبعك","نذرت","كلي لك"],
 "إيمان وثقة":["الإيمان","ايمان","ثقة","اثق","وعد","امانة","امين"],"خلاص ونعمة":["الخلاص","النعمة","خلاص","نعمة","فداء","مخلص"],
 "الصليب":["الصليب","صليب","جلجثة","دم يسوع","مصلوب"],"القيامة":["القيامة","قيامة","قام المسيح","القبر الفارغ","يسوع قام"],
 "الميلاد":["الميلاد","ميلاد","بيت لحم","مذود","المجوس","ولد لكم"],"الروح القدس":["روحك القدوس","الروح القدس","روح الرب","امتلئ بالروح","مسحة"],
 "رعاية الرب":["الرعايه","راعي","يرعاني","رعايتك","الرب راعي"],"سلام وراحة":["السلام","سلام","راحة","طمأنينة","لا تخف"],
 "شفاء":["الشفاء","شافي","شفائي","اشفيني","لمسة شفاء"],"انتظار الرب":["الانتظار","انتظر","ننتظرك","انتظارك"],
 "الحرب الروحية":["الحرب الروحيه","حرب روحية","انتصار","غلبة","سلاح","عدو"],"الغربة والحنين":["الغربه","غربة","حنين","وطن","سماوي"],
 "بركة للبلد":["بركه للبلد","بارك بلادي","بلدي","ارضنا","شعبي"],"نظم المزامير":["نظم المزامير","مزمور","مزامير"],
 "تراث":["تراث","تراثية","قديمة"],"أطفال":["ترانيم أطفال","اطفال","صغار","يسوع يحبني"],
 "محبة الله":["محبة الله","حبك","احبك","محبتك","حبيبي يسوع"],"حضور الرب":["حضورك","محضرك","في محضر","امام عرشك","قربك"],
 "مجيء الرب":["مجيء الرب","سيأتي","على السحاب","تعال يا رب","ننتظرك"],"كلمة الله":["كلمتك","كلمة الله","كلامك","سراج لرجلي","نور لسبيلي"],
 "آيات ملحّنة":["ايات","آيات","مزمور","مكتوب","شاهد"],"حماية واتكال":["حماية","حصن","ملجأ","ستر العلي","ظل جناحيك","لا اخاف"],
 "تعزية في الضيق":["تعزية","ضيق","حزن","دموع","الم","لا تتركني","معي في الضيق"],"خدمة وكرازة":["خدمة","خدام","كرازة","بشارة","شهادة","ارسالية","اذهبوا","وزنات"],
 "كنيسة ووحدة":["كنيسة","جسد المسيح","وحدة","شركة","شعب الله","بيت الرب"],"أسرة":["اسرة","بيت","زوج","زوجة","اولاد","بيت الايمان","اما انا وبيتي"],
 "قداسة وتلمذة":["قداسة","طهارة","تلمذة","اتبعك","طاعة","ثمر"],"حرية وتحرير":["حرية","تحرير","فك قيود","قيود","حررني","انطلاق"]};
const OCCASION_CATS={"اجتماع عبادة":["تسبيح وعبادة","شكر وحمد","صلاة وتكريس"],
 "اجتماع تسبيح":["تسبيح وعبادة","شكر وحمد"],"اجتماع صلاة":["صلاة وتكريس","خلاص ونعمة"],
 "اجتماع دراسة كتاب":["صلاة وتكريس","خلاص ونعمة"],"اجتماع شباب":["تسبيح وعبادة","شكر وحمد"],
 "اجتماع شبيبة":["تسبيح وعبادة","شكر وحمد"],"اجتماع إعدادي وثانوي":["تسبيح وعبادة","شكر وحمد"],
 "اجتماع سيدات":["صلاة وتكريس","شكر وحمد"],"اجتماع رجال":["خلاص ونعمة","صلاة وتكريس"],
 "اجتماع أسرة وعائلات":["شكر وحمد","صلاة وتكريس"],"اجتماع أطفال":["أطفال"],"مدارس الأحد":["أطفال"],
 "انتعاشية":["صلاة وتكريس","خلاص ونعمة","تسبيح وعبادة"],"خلوة روحية":["صلاة وتكريس","خلاص ونعمة"],
 "مؤتمر خدّام":["صلاة وتكريس","خلاص ونعمة"],"مؤتمر شباب":["تسبيح وعبادة","شكر وحمد"],
 "مؤتمر سيدات":["صلاة وتكريس","شكر وحمد"],"مؤتمر عائلات":["شكر وحمد","صلاة وتكريس"],
 "عشاء الرب":["خلاص ونعمة","صلاة وتكريس"],"معمودية":["خلاص ونعمة","شكر وحمد"],
 "عرس":["شكر وحمد","مناسبات"],"خطوبة":["شكر وحمد","مناسبات"],
 "جنازة":["خلاص ونعمة","صلاة وتكريس"],"تعزية":["خلاص ونعمة","صلاة وتكريس"],
 "رأس السنة":["شكر وحمد"],"عيد الميلاد":["ميلاد"],"أسبوع الآلام":["قيامة","خلاص ونعمة"],
 "عيد القيامة":["قيامة"],"عيد العنصرة":["تسبيح وعبادة","صلاة وتكريس"],"عيد الشكر":["شكر وحمد"],
 "كرازة وإرسالية":["خلاص ونعمة","تسبيح وعبادة"],"تدشين ورسامة":["صلاة وتكريس","شكر وحمد"],
 "مجموعة صغيرة واجتماع بيت":["صلاة وتكريس","شكر وحمد"],"اجتماع كرازي":["خلاص ونعمة","تسبيح وعبادة"],
 "سهرة تسبيح":["تسبيح وعبادة","شكر وحمد"],"ليلة صلاة وصوم":["صلاة وتكريس","خلاص ونعمة"],
 "تكريس أطفال":["أطفال","شكر وحمد"],"أحد الشعانين":["شكر وحمد","تسبيح وعبادة"],
 "صلاة من أجل البلد":["صلاة وتكريس","شكر وحمد"],"مناسبة عائلية":["شكر وحمد","أطفال"],"مؤتمر عام":["تسبيح وعبادة","صلاة وتكريس"]};
const OCCASION_WORDS={"اجتماع تسبيح":["تسبيح","هللويا","هتاف"],"اجتماع صلاة":["صلاة","صلوات","اصلي"],
 "اجتماع دراسة كتاب":["كلمتك","كلمة الله","مزمور","نور لسبيلي"],"اجتماع شباب":["شباب","جيل","قوة"],
 "اجتماع شبيبة":["شباب","جيل","قوة"],"اجتماع إعدادي وثانوي":["شباب","اطفال","يسوع يحبني"],
 "اجتماع سيدات":["امراة","سيدات","قلب"],"اجتماع رجال":["رجال","قوة","ثبات"],
 "اجتماع أسرة وعائلات":["عائلة","بيت","اهل"],"انتعاشية":["توبة","انتعاش","روحك","جدد"],
 "خلوة روحية":["خلوة","هدوء","محضرك","اصلي"],"مؤتمر خدّام":["خدمة","خدام","كرس","ارسلني"],
 "مؤتمر شباب":["شباب","جيل","انطلاق"],"مؤتمر سيدات":["سيدات","قلب","نعمة"],
 "مؤتمر عائلات":["عائلة","بيت","بركة"],"عشاء الرب":["عشاء الرب","جسدك","دمك","كاس","خبز","مائدة"],
 "معمودية":["معمودية","اعتمد","ماء","حياة جديدة"],"عرس":["عرس","زواج","عروس","فرح","بركة"],
 "خطوبة":["خطوبة","عروس","فرح","بركة"],"جنازة":["تعزية","سماء","رجاء","لا تحزن","حياة ابدية"],
 "تعزية":["تعزية","سلام","رجاء","لا تخف","حضنك"],"أسبوع الآلام":["صليب","جلجثة","الام","مصلوب","دم"],
 "عيد العنصرة":["روحك القدوس","الروح القدس","مسحة","نار"],"عيد الشكر":["شكر","حمد","كللت","حصاد"],
 "كرازة وإرسالية":["كرازة","ارسالية","ارسلني","اذهبوا","بشارة","شاهد"],"تدشين ورسامة":["تدشين","رسامة","خدمة","كرس","بيت الرب"],
 "مجموعة صغيرة واجتماع بيت":["مجموعة صغيرة","اجتماع بيت","شركة","اخوة","نجتمع"],"اجتماع كرازي":["كرازة","بشارة","تعال الى يسوع","خلاص","توبة","انجيل"],
 "سهرة تسبيح":["سهرة تسبيح","ليلة تسبيح","هتاف","هللويا","تمجيد"],"ليلة صلاة وصوم":["ليلة صلاة","صوم وصلاة","صوم","تضرع","طلب وجه الرب"],
 "تكريس أطفال":["تكريس اطفال","بارك اولادنا","دعوا الاولاد","حماية الاطفال"],"أحد الشعانين":["شعانين","هوشعنا","اغصان","سعف","مبارك الاتي","اورشليم"],
 "صلاة من أجل البلد":["بركه للبلد","بارك بلادي","بلدنا","وطن","ارضنا","شفاء الارض"],"مناسبة عائلية":["عيد ميلاد","ميلاد طفل","تخرج","نجاح","شكر","عيد الام"],
 "مؤتمر عام":["مؤتمر","نهضة","تجديد","وحدة","شركة","كلمة الرب"]};
function singerNamesOf(h){
  if(Array.isArray(h.singers)&&h.singers.length)return h.singers;
  return h.singer?[h.singer]:[];
}
function matchWord(text,word){
  const nw=normAr(word);
  if(!nw)return false;
  if(typeof text==="string"){
    if(nw.includes(" "))return text.includes(nw);
    return matchWord(tokenSet(text),word);
  }
  if(nw.includes(" "))return nw.split(/\s+/).every(w=>matchWord(text,w));
  if(text.has(nw))return true;
  if(["ي","ك","نا","ها","هم","كم","ه"].some(suf=>text.has(nw+suf)))return true;
  if(nw.length>=4&&text.pref&&text.pref.has(nw))return true;
  return false;
}
const SRC_GRADE={};SOURCES.forEach(x=>SRC_GRADE[x.id]=x.grade);
function matchNorm(set,nw){
  if(!nw)return false;
  if(nw.includes(" "))return nw.split(/\s+/).every(w=>matchNorm(set,w));
  if(set.has(nw))return true;
  if(["ي","ك","نا","ها","هم","كم","ه"].some(suf=>set.has(nw+suf)))return true;
  return nw.length>=4&&set.pref&&set.pref.has(nw);
}
function suggestHymns(list,occasion,topic,singer,chosenIds,limit){
  const chosen=new Set(chosenIds||[]);
  const occCats=OCCASION_CATS[occasion]||[],topCats=TOPIC_CATS[topic]||[],
    words=(TOPIC_WORDS[topic]||[]).map(normAr),occWords=(OCCASION_WORDS[occasion]||[]).map(normAr);
  const nsinger=normAr(singer||"");
  const scored=[];
  for(const h of list||[]){
    hymnFullTokens(h);
    if(chosen.has(h.id)||h._excluded)continue;
    const nnames=h._nnames;
    const singerExact=!!nsinger&&nnames.includes(nsinger);
    const singerMatch=!nsinger||singerExact||nnames.some(n=>n.includes(nsinger))||h._nkw.includes(nsinger);
    if(!singerMatch)continue;
    const text=searchText(h);const kw=h._kwTok,txt=h._tok;
    let topicScore=0,occScore=0;
    if(topic&&topic!=="الكل"){
      const broad=["تسبيح","عبادة","سجود","فرح"].includes(topic);
      if(topCats.includes(h.category)&&(broad||h.category!=="تسبيح وعبادة"))topicScore+=2;
      for(const w of words){if(matchNorm(kw,w))topicScore+=8;else if(matchNorm(txt,w))topicScore+=5;}
      if(topicScore===0&&!singerExact)continue;
    }
    if(occCats.includes(h.category))occScore+=1;
    for(const w of occWords){if(matchNorm(kw,w))occScore+=5;else if(matchNorm(txt,w))occScore+=3;}
    let specific=0;
    if(occasion==="رأس السنة"&&/كللت|راس السنه|عام جديد|سنه جديده|بداية سنة/.test(text))specific=8;
    if(occasion==="عيد الميلاد"&&(h.category==="ميلاد"||/ميلاد|بيت لحم|مذود|المجوس|ولد لكم/.test(text)))specific=8;
    if(occasion==="عيد القيامة"&&(h.category==="قيامة"||/قيامة|قام المسيح|القبر الفارغ|يسوع قام/.test(text)))specific=8;
    if(occasion==="أسبوع الآلام"&&/صليب|جلجثة|مصلوب|الام المسيح|دم يسوع/.test(text))specific=8;
    if((occasion==="اجتماع أطفال"||occasion==="مدارس الأحد"||occasion==="تكريس أطفال")&&(h.category==="أطفال"||/اطفال|صغار|يسوع يحبني/.test(text)))specific=8;
    if(["رأس السنة","عيد الميلاد","عيد القيامة","أسبوع الآلام","اجتماع أطفال","مدارس الأحد","تكريس أطفال"].includes(occasion)&&!specific)continue;
    let score=topicScore+occScore+specific;
    if(SRC_GRADE[h.source]==="موثّقة")score+=2;
    if(h.key)score+=1;
    if(singerExact)score+=8;else if(nsinger)score+=4;
    if(score>0)scored.push({hymn:h,score});
  }
  const lim=limit||24;
  if(scored.length>lim){
    const cutoff=scored.map(x=>x.score).sort((a,b)=>b-a)[lim-1];
    const above=scored.filter(x=>x.score>cutoff);
    const equal=scored.filter(x=>x.score===cutoff)
      .sort((a,b)=>a.hymn.title<b.hymn.title?-1:a.hymn.title>b.hymn.title?1:0)
      .slice(0,lim-above.length);
    return [...above,...equal]
      .sort((a,b)=>b.score-a.score||(a.hymn.title<b.hymn.title?-1:a.hymn.title>b.hymn.title?1:0))
      .map(x=>x.hymn);
  }
  return scored.sort((a,b)=>b.score-a.score||(a.hymn.title<b.hymn.title?-1:a.hymn.title>b.hymn.title?1:0)).map(x=>x.hymn);
}
const OCCASION_FLOW={"اجتماع صلاة":{"صلاة وتكريس":1,"خلاص ونعمة":2,"تسبيح وعبادة":3,"شكر وحمد":4},
 "خلوة روحية":{"صلاة وتكريس":1,"خلاص ونعمة":2,"تسبيح وعبادة":3,"شكر وحمد":4},
 "انتعاشية":{"تسبيح وعبادة":1,"صلاة وتكريس":2,"خلاص ونعمة":3,"شكر وحمد":4},
 "اجتماع شباب":{"تسبيح وعبادة":1,"شكر وحمد":2,"خلاص ونعمة":3,"صلاة وتكريس":4},
 "اجتماع شبيبة":{"تسبيح وعبادة":1,"شكر وحمد":2,"خلاص ونعمة":3,"صلاة وتكريس":4},
 "مؤتمر شباب":{"تسبيح وعبادة":1,"شكر وحمد":2,"خلاص ونعمة":3,"صلاة وتكريس":4},
 "مؤتمر خدّام":{"تسبيح وعبادة":1,"خلاص ونعمة":2,"صلاة وتكريس":3,"شكر وحمد":4},
 "جنازة":{"خلاص ونعمة":1,"صلاة وتكريس":2,"شكر وحمد":3,"تسبيح وعبادة":4},
 "تعزية":{"خلاص ونعمة":1,"صلاة وتكريس":2,"شكر وحمد":3,"تسبيح وعبادة":4},
 "عشاء الرب":{"تسبيح وعبادة":1,"خلاص ونعمة":2,"صلاة وتكريس":3,"شكر وحمد":4},
 "أسبوع الآلام":{"خلاص ونعمة":1,"صلاة وتكريس":2,"تسبيح وعبادة":3,"شكر وحمد":4}};
if(typeof module!=="undefined"&&module.exports){
  module.exports={pianoNotes,guitarShape,transposeChord,transposeKey,isExcluded,isArabicText,isArabicHymn,suggestOrder,medleyPairs,parseLyrics,hymnPlainText,keyDistance,normAr,searchHymns,SCREENS,STARTER,LIBRARY,ALL_SEED,SOURCES,VERSES,buildLibrary,categoryFor,suggestHymns,MEETING_OCCASIONS,MEETING_TOPICS,NAMED_SINGERS,singerNamesOf,TOPIC_WORDS,OCCASION_WORDS,OFFLINE_CACHE,OFFLINE_ASSETS,SHARE_URL,SHARE_TEXT};
}

/* ===== واجهة ===== */
if(typeof document!=="undefined"){
const $=s=>document.querySelector(s);
const store={
  get(k,d){try{const v=localStorage.getItem("hymnapp:"+k);return v?JSON.parse(v):d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem("hymnapp:"+k,JSON.stringify(v));}catch(e){}}
};
let customHymns=(store.get("hymns",[])||[]).filter(h=>h&&h.id&&!/^(ps\d+|lib\d+|pwu\d+|(zam|pra|tar|cho|tas|ara|ann|alm)-)/.test(h.id)
  &&!isExcluded(h.title)&&!(h.lines||[]).some(l=>isExcluded(l.text))&&isArabicHymn(h));
let hymns=[...customHymns,...STARTER];
function refreshHymns(){hymns=[...customHymns,...STARTER,...LIBRARY];}
let libraryLoaded=false;
async function loadLibrary(){
  for(let attempt=0;attempt<2&&!libraryLoaded;attempt++){
    try{
      const ctl=("AbortController" in window)?new AbortController():null;const to=ctl?setTimeout(()=>ctl.abort(),15000):null;let res;try{res=await fetch("library.json?v=19",{cache:"no-cache",signal:ctl?ctl.signal:undefined});}finally{if(to)clearTimeout(to);}
      if(!res.ok)throw new Error("library "+res.status);
      LIBRARY=buildLibrary(await res.json());libraryLoaded=true;refreshHymns();
      setlist=setlist.filter(id=>hymns.some(h=>h.id===id));
      renderLibrary();renderSources();renderMeetingOptions();
      if(pendingHymnId&&hymns.some(h=>h.id===pendingHymnId)){const pid=pendingHymnId;pendingHymnId=null;navigate("hymn",{hymnId:pid,from:"library",replace:true});}else routeFromLocation(true);
      let wi=0;const warm=()=>{const end=Math.min(hymns.length,wi+800);for(;wi<end;wi++)searchText(hymns[wi]);if(wi<hymns.length)setTimeout(warm,0);};
      setTimeout(warm,0);
    }catch(e){
      if(attempt===1){const c=$("#libraryCount");if(c)c.textContent="تعذّر تحميل مكتبة الترانيم كاملة — المعروض الآن "+hymns.length+" ترنيمة محفوظة على الجهاز. تحقّق من الاتصال ثم حدّث الصفحة.";}
    }
  }
}
let favorites=new Set(store.get("favorites",[]));
let setlist=store.get("setlist",[]).filter(id=>hymns.some(h=>h.id===id));
let preferred=store.get("preferred",{});
let current=null,currentSemi=0,scrollTimer=null,metroTimer=null,audioCtx=null;
function save(){store.set("hymns",customHymns);store.set("favorites",[...favorites]);store.set("setlist",setlist);store.set("preferred",preferred);updateSetlistFab();}
function updateSetlistFab(){const c=document.querySelector("#setlistFabCount");if(c)c.textContent=setlist.length;}
function goToSetlist(){
  const scroll=()=>{const el=document.querySelector("#setlistStep");if(el)el.scrollIntoView({behavior:"smooth",block:"start"});};
  if(currentScreen==="singer"){scroll();return;}
  navigate("singer");
  requestAnimationFrame(()=>requestAnimationFrame(scroll));
}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function keyTempo(h){return h.key?("المفتاح "+esc(preferred[h.id]?transposeKey(h.key,preferred[h.id]):h.key)+(h.tempo?" • الإيقاع "+h.tempo:"")):"المفتاح والإيقاع في مصدرها";}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.remove("hidden");setTimeout(()=>t.classList.add("hidden"),2200);}
async function copyText(text,msg){
  let ok=false;
  try{await navigator.clipboard.writeText(text);ok=true;}
  catch(e){
    const ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    try{ok=document.execCommand("copy");}catch(_){}
    ta.remove();
  }
  toast(ok?(msg||"تم النسخ ✓"):"تعذّر النسخ على هذا الجهاز");
  return ok;
}
function sourceOf(h){
  if(h.source==="suggested")return{id:"suggested",name:"مقترحة",url:"",grade:"غير مضمونة",cls:"suggested",search:""};
  return SOURCES.find(s=>s.id===h.source)||SOURCES[7];
}
function safeUrl(u){return /^https?:\/\//i.test(String(u||""))?String(u):"";}
function badge(h){
  const s=sourceOf(h);
  const label=h.linkOnly?(s.grade==="موثّقة"?"برابط مصدرها — الكلمات والكوردات الموثّقة هناك":"برابط مصدرها — الكلمات هناك، والكوردات تُتحقّق من مصدر موثّق")
    :(h.source==="suggested"?"كوردات مقترحة — غير مضمونة":"كوردات "+s.grade+" من "+s.name);
  return '<span class="badge '+(h.linkOnly?"archive":s.cls)+'">'+esc(label)+"</span>";
}
let lastOrdered=null;
/* ===== تنقّل الشاشات المستقلة: زر رجوع حقيقي بلا دوران ===== */
const SCREEN_NAMES={home:"الرئيسية",library:"الموسوعة",hymn:"الترنيمة",singer:"مكان المرنّم",suggestions:"اقتراحات الترانيم",verses:"الآيات",sources:"المصادر",add:"إضافة ترنيمة",backup:"النسخ الاحتياطي",offline:"تحميل البيانات"};
let currentScreen="home",navIdx=0,routeKey="",pendingHymnId=null,suggestionsRequested=false;
const scrollMemory={};
function routeHash(screen,hymnId){return screen==="hymn"&&hymnId?"#/hymn/"+encodeURIComponent(hymnId):"#/"+screen;}
function rememberScroll(){scrollMemory[navIdx]=window.scrollY||0;}
function applyScreen(name,hymnId,restoreScroll){
  if(name==="hymn"){
    const h=hymns.find(x=>x.id===hymnId);
    if(!h){name="library";hymnId=null;}
    else{current=h;currentSemi=preferred[h.id]||0;renderHymn();}
  }
  currentScreen=name;
  const tabName=name==="hymn"?((history.state&&history.state.from)||"library"):(name==="suggestions"?"singer":name);
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===tabName));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+name));
  stopScroll();stopMetro();
  if(name==="singer"){renderMeetingOptions();renderSingerPicker();renderSetlist(lastOrdered);renderMedley();}
  if(name==="suggestions")renderSuggestions();
  if(name==="verses")renderVerses();
  if(name==="library")renderLibrary();
  if(name==="sources")renderSources();
  if(name==="offline")renderOfflineStatus();
  updateBackLabels();
  window.scrollTo(0,restoreScroll?(scrollMemory[navIdx]||0):0);
}
function updateBackLabels(){
  const from=history.state&&history.state.from;
  document.querySelectorAll("[data-back]").forEach(b=>{
    const target=navIdx>0&&from?from:(b.dataset.fallback||"home");
    b.textContent="→ رجوع إلى "+(SCREEN_NAMES[target]||"الرئيسية");
  });
}
function navigate(name,opts){
  opts=opts||{};
  if(!SCREENS.includes(name))name="home";
  if(name==="suggestions"&&!suggestionsRequested)name="singer";
  const hymnId=name==="hymn"?opts.hymnId:null;
  if(name==="hymn"&&!hymns.some(h=>h.id===hymnId))name="library";
  const key=name+(hymnId?"/"+hymnId:"");
  if(key===routeKey&&!opts.replace){window.scrollTo(0,0);return;}
  rememberScroll();
  const state={screen:name,hymnId:hymnId||null,from:opts.from||currentScreen,idx:opts.replace?navIdx:navIdx+1};
  if(opts.replace)history.replaceState(state,"",routeHash(name,hymnId));
  else history.pushState(state,"",routeHash(name,hymnId));
  navIdx=state.idx;routeKey=key;
  applyScreen(name,hymnId,false);
}
function showTab(name){navigate(name);}
function goBack(fallback){
  if(navIdx>0){history.back();return;}
  navigate(SCREENS.includes(fallback)?fallback:"home",{replace:true});
}
function routeFromLocation(fromLoad){
  const m=location.hash.match(/^#\/([a-z]+)(?:\/(.+))?$/);
  let screen=m?m[1]:"home",hymnId=m&&m[2]?decodeURIComponent(m[2]):null;
  if(!SCREENS.includes(screen)){screen="home";hymnId=null;}
  if(screen==="suggestions"&&!suggestionsRequested)screen="singer";
  if(screen==="hymn"){
    if(!hymns.some(h=>h.id===hymnId)){
      if(!libraryLoaded&&hymnId){pendingHymnId=hymnId;screen="library";hymnId=null;}
      else{screen="library";hymnId=null;}
    }
  }
  const key=screen+(hymnId?"/"+hymnId:"");
  const st=history.state;
  if(st&&typeof st.idx==="number"&&st.screen===screen&&(st.hymnId||null)===(hymnId||null)){
    if(key===routeKey&&st.idx===navIdx)return;
    rememberScroll();navIdx=st.idx;routeKey=key;
    applyScreen(screen,hymnId,true);return;
  }
  if(key===routeKey&&!fromLoad)return;
  rememberScroll();
  const state={screen:screen,hymnId:hymnId||null,from:currentScreen,idx:navIdx};
  history.replaceState(state,"",routeHash(screen,hymnId));
  routeKey=key;
  applyScreen(screen,hymnId,false);
}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>navigate(t.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
document.querySelectorAll("[data-back]").forEach(b=>b.addEventListener("click",()=>goBack(b.dataset.fallback)));
const setlistFab=document.querySelector("#setlistFab");
if(setlistFab)setlistFab.addEventListener("click",goToSetlist);
updateSetlistFab();
window.addEventListener("popstate",()=>routeFromLocation(false));
window.addEventListener("hashchange",()=>routeFromLocation(false));
$("#homeSearchForm").addEventListener("submit",e=>{
  e.preventDefault();
  $("#searchInput").value=$("#homeSearchInput").value.trim();
  showTab("library");
});

let categoriesForCount=-1;
function renderCategories(){
  if(categoriesForCount===hymns.length)return;
  categoriesForCount=hymns.length;
  const cats=["الكل",...new Set(hymns.map(h=>h.category))];
  const cur=$("#categoryFilter").value;
  $("#categoryFilter").innerHTML=cats.map(c=>'<option value="'+esc(c)+'">'+esc(c)+"</option>").join("");
  $("#categoryFilter").value=cats.includes(cur)?cur:"الكل";
  const srcs=[{id:"كل المصادر",name:"كل المصادر"},...SOURCES,{id:"suggested",name:"مقترحة"}]
    .filter((x,i,a)=>x.id==="كل المصادر"||hymns.some(h=>h.source===x.id));
  const curS=$("#sourceFilter").value;
  $("#sourceFilter").innerHTML=srcs.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+"</option>").join("");
  $("#sourceFilter").value=srcs.some(x=>x.id===curS)?curS:"كل المصادر";
}
function renderLibrary(){
  renderCategories();
  const q=$("#searchInput").value.trim(),cat=$("#categoryFilter").value,fav=$("#favOnly").checked,src=$("#sourceFilter").value;
  const found=searchHymns(hymns,q,cat,fav?favorites:null,null,src);const list=q?found:found.sort((a,b)=>a.title<b.title?-1:a.title>b.title?1:0);
  const unfiltered=!q&&(!cat||cat==="الكل")&&(!src||src==="كل المصادر")&&!fav;
  $("#libraryCount").textContent=!libraryLoaded?"جارٍ تحميل الموسوعة…":
    q?("نتائج البحث عن «"+q+"»: "+list.length+" ترنيمة من أصل "+hymns.length):
    unfiltered?(hymns.length+" ترنيمة"):(list.length+" ترنيمة من أصل "+hymns.length);
  $("#hymnList").innerHTML=(list.length?list.slice(0,150).map(h=>
    '<article class="card"><h3>'+esc(h.title)+"</h3>"+
     '<p class="meta"><span class="badge cat">'+esc(h.category)+'</span> '+keyTempo(h)+(h.singer?' • '+esc(h.singer):"")+"</p>"+
    "<p>"+badge(h)+"</p>"+
    '<p class="meta">'+esc(h.lines[0]?h.lines[0].text:(h.occasion||""))+"</p>"+
    '<div class="row"><button class="btn primary small" data-open="'+esc(h.id)+'">افتح</button>'+
    '<button class="btn small" data-add="'+esc(h.id)+'">'+(setlist.includes(h.id)?"✓ في مكان المرنّم":"أضف إلى مكان المرنّم")+"</button>"+
    '<button class="btn small" data-fav="'+esc(h.id)+'">'+(favorites.has(h.id)?"★ مفضّلة":"☆ مفضّلة")+"</button></div></article>"
  ).join("")+(list.length>150?'<p class="muted">عُرضت أول 150 من '+list.length+' — ضيّق البحث أو التصنيف لرؤية الباقي.</p>':"")
  :'<p class="muted">لا نتائج. جرّب كلمة أخرى أو أضف ترنيمة.</p>');
  const box=$("#hymnList");
  box.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openHymn(b.dataset.open));
  box.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{toggleChosen(b.dataset.add);renderLibrary();});
  box.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{favorites.has(b.dataset.fav)?favorites.delete(b.dataset.fav):favorites.add(b.dataset.fav);save();renderLibrary();});
}
let libSearchTimer=null;["searchInput","categoryFilter","sourceFilter","favOnly"].forEach(id=>$("#"+id).addEventListener("input",()=>{clearTimeout(libSearchTimer);libSearchTimer=setTimeout(renderLibrary,180);}));

function diagrams(chords){
  const uniq=[...new Set(chords)];
  if(!uniq.length)return '<p class="muted">الكوردات في مصدر الترنيمة المرتبط أدناه، وتظهر مخططاتها هنا بعد لصقها منه في «أضف ترنيمة».</p>';
  return '<div class="diagrams">'+uniq.map(c=>
    '<div class="diagram"><b dir="ltr">'+esc(c)+"</b>"+
    '<div dir="ltr">غيتار: '+esc(guitarShape(c))+"</div>"+
    '<div dir="ltr">بيانو: '+esc(pianoNotes(c).join(" – "))+"</div></div>"
  ).join("")+"</div>";
}
function openHymn(id){
  if(!hymns.some(h=>h.id===id))return;
  navigate("hymn",{hymnId:id,from:currentScreen});
}
function renderHymn(){
  stopScroll();stopMetro();
  const h=current,semi=currentSemi,s=sourceOf(h),v=VERSES[h.category]||VERSES["أخرى"];
  const allChords=h.lines.flatMap(l=>l.chords.map(c=>transposeChord(c,semi)));
  const yt=safeUrl(h.youtube)||("https://www.youtube.com/results?search_query="+encodeURIComponent("ترنيمة "+h.title));
  $("#hymnDetail").innerHTML=
   "<h2>"+esc(h.title)+"</h2>"+
   '<p class="meta"><span class="badge cat">'+esc(h.category)+"</span> "+badge(h)+
   (h.singer?' <span class="meta">المرنّم أو الفريق: '+esc(h.singer)+"</span>":"")+(h.origin?' <span class="meta">'+esc(h.origin)+"</span>":"")+"</p>"+
   '<div class="verse">«'+esc(v.text)+'» <span class="ref">('+esc(v.ref)+" — فاندايك)</span> "+
   '<button class="btn small" id="readVerse">اقرأ بصوت</button></div>'+
   '<div class="row">'+
   '<a class="btn" target="_blank" rel="noopener" href="'+esc(yt)+'">استمع وشاهد على يوتيوب</a>'+
   '<button class="btn" id="copyLyrics">انسخ الكلمات</button>'+
   '<button class="btn" id="copyChords">انسخ مع الكوردات</button>'+
   '<button class="btn" id="copyLink">انسخ رابط الترنيمة</button>'+
   '<button class="btn" id="addCurrent">أضف إلى مكان المرنّم</button></div>'+
   "<h3>مخططات الكوردات</h3>"+diagrams(allChords)+
   '<div class="lyrics">'+(h.lines.length?h.lines.map(l=>{
     const words=l.text.split(/\s+/).filter(Boolean);
     const units=words.map((w,i)=>{
       const pos=words.length>1?Math.round(i*(l.chords.length-1)/(words.length-1)):0;
       const chord=l.chords.length&&i===Math.round(pos*(words.length-1)/Math.max(1,l.chords.length-1))?l.chords[pos]:"";
       return '<span class="word-unit"><span class="word-chord">'+(chord?esc(transposeChord(chord,semi)):"")+'</span><span>'+esc(w)+"</span></span>";
     }).join("");
     const extra=l.chords.length>words.length?' <span class="word-unit"><span class="word-chord">'+l.chords.slice(words.length).map(c=>esc(transposeChord(c,semi))).join(" ")+'</span><span>\u00a0</span></span>':"";
     return '<div class="lyric-line">'+units+extra+"</div>";
   }).join(""):'<p class="muted">الكلمات'+(s.grade==="موثّقة"?" والكوردات الموثّقة":"")+' في مصدرها المرتبط أدناه — افتح الرابط، أو الصقها منه في «أضف ترنيمة» لتثبيتها هنا بكورداتها فوق الكلمات.</p>')+"</div>"+
   "<h3>التحقّق من الكوردات في المصادر</h3>"+
   '<div class="row">'+SOURCES.filter(x=>["zamar","praisewithus","taranim","chordat"].includes(x.id)).map(x=>
     '<a class="btn small" target="_blank" rel="noopener" href="'+esc(x.searchQuery?x.search+encodeURIComponent(h.title):x.search)+'">'+(x.searchQuery?"تحقّق في ":"افتح وابحث في ")+esc(x.name)+"</a>").join("")+
   (safeUrl(h.sourceUrl)?'<a class="btn small primary" target="_blank" rel="noopener" href="'+esc(safeUrl(h.sourceUrl))+'">'+(h.sourceUrlKind==="singer"?"افتح صفحة المرنّم في مصدرها":h.linkOnly?("افتحها في مصدرها"+(s.grade==="موثّقة"?" (الكلمات والكوردات الموثّقة)":" (الكلمات)")):"رابط المصدر المعتمد")+"</a>":"")+"</div>"+
   '<div class="toolbar"><span class="key" dir="ltr">'+esc(h.key?transposeKey(h.key,semi):"المفتاح في المصدر")+"</span>"+
   '<button class="btn small" id="downSemi">− نصف درجة</button>'+
   '<button class="btn small" id="upSemi">+ نصف درجة</button>'+
   '<button class="btn small" id="saveKey">احفظ المفتاح المفضّل</button>'+
   '<button class="btn small" id="scrollBtn">تمرير تلقائي</button>'+
   '<label>سرعة التمرير <input id="scrollSpeed" type="range" min="1" max="10" value="3" style="width:110px"></label>'+
   '<label>سرعة الميترونوم <input id="metroSpeed" type="range" min="40" max="180" value="'+(h.tempo||80)+'" style="width:110px"> <b id="metroSpeedVal">'+(h.tempo||80)+'</b></label>'+
   '<button class="btn small" id="metroBtn">ميترونوم '+(h.tempo||80)+(h.tempo?"":" (اختياري)")+"</button></div>";
  $("#downSemi").onclick=()=>{currentSemi=Math.max(-11,currentSemi-1);renderHymn();};
  $("#upSemi").onclick=()=>{currentSemi=Math.min(11,currentSemi+1);renderHymn();};
  $("#saveKey").onclick=()=>{preferred[h.id]=currentSemi;save();toast("حُفظ المفتاح المفضّل ✓");};
  $("#copyLyrics").onclick=()=>copyText(hymnPlainText(h,semi,false),"نُسخت الكلمات ✓");
  $("#copyChords").onclick=()=>copyText(hymnPlainText(h,semi,true),"نُسخت مع الكوردات ✓");
  $("#copyLink").onclick=()=>copyText(location.href.split("#")[0]+"#/hymn/"+h.id,"نُسخ الرابط ✓");
  $("#addCurrent").onclick=()=>{toggleChosen(h.id);};
  $("#readVerse").onclick=()=>{
    if(!("speechSynthesis" in window)){toast("القراءة الصوتية غير متاحة على هذا الجهاز");return;}
    const u=new SpeechSynthesisUtterance(v.text+" "+v.ref);u.lang="ar-SA";const av=speechSynthesis.getVoices().find(x=>/^ar/i.test(x.lang));if(av)u.voice=av;speechSynthesis.cancel();speechSynthesis.speak(u);
  };
  $("#scrollBtn").onclick=e=>{
    if(scrollTimer){stopScroll();e.target.textContent="تمرير تلقائي";}
    else{e.target.textContent="أوقف التمرير";scrollTimer=setInterval(()=>window.scrollBy(0,+$("#scrollSpeed").value),60);}
  };
  $("#metroSpeed").addEventListener("input",e=>{$("#metroSpeedVal").textContent=e.target.value;
    if(metroTimer){stopMetro();startMetro(+e.target.value);}});
  $("#metroBtn").onclick=e=>{
    if(metroTimer){stopMetro();e.target.textContent="ميترونوم "+$("#metroSpeed").value;}
    else{e.target.textContent="أوقف الميترونوم";startMetro(+$("#metroSpeed").value);}
  };
}
function stopScroll(){if(scrollTimer){clearInterval(scrollTimer);scrollTimer=null;}}
function stopMetro(){if(metroTimer){clearInterval(metroTimer);metroTimer=null;}}
function startMetro(bpm){
  try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();}catch(e){toast("الصوت غير متاح على هذا الجهاز");return;}
  if(audioCtx.state==="suspended")audioCtx.resume().catch(()=>{});
  const tick=()=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=880;g.gain.setValueAtTime(.25,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.09);o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.1);};
  tick();metroTimer=setInterval(tick,60000/bpm);
}

function toggleChosen(id){
  if(setlist.includes(id)){setlist=setlist.filter(x=>x!==id);toast("أُزيلت من مكان المرنّم");}
  else{setlist.push(id);toast("أُضيفت إلى قائمة الترانيم ✓ صارت "+setlist.length);}
  lastOrdered=null;save();
}

function resolveChoice(value,options,fallback){
  const v=String(value||"").trim();
  if(options.includes(v))return v;
  const nv=normAr(v);
  const exact=options.find(o=>normAr(o)===nv);
  if(exact)return exact;
  const partial=options.filter(o=>normAr(o).includes(nv));
  return partial.length===1?partial[0]:fallback;
}
function fillSelect(sel,items,current,filter){
  const q=normAr(String(filter||"").trim());
  let shown=q?items.filter(it=>normAr(it.text).includes(q)):items.slice();
  if(current&&!shown.some(it=>it.value===current)){
    const cur=items.find(it=>it.value===current);
    if(cur)shown=[cur,...shown];
  }
  if(q&&!shown.some(it=>normAr(it.text).includes(q))){
    const cur=items.find(it=>it.value===current)||items[0];
    sel.innerHTML='<option value="'+esc(cur.value)+'">'+esc(cur.text)+'</option><option value="__none__" disabled>لا خيارات مطابقة لبحثك — امسح البحث</option>';
    sel.value=cur.value;return;
  }
  if(!shown.length)shown=items.slice(0,1);
  sel.innerHTML=shown.map(it=>'<option value="'+esc(it.value)+'">'+esc(it.text)+"</option>").join("");
  sel.value=shown.some(it=>it.value===current)?current:shown[0].value;
}
function renderMeetingOptions(){
  const occ=$("#meetingOccasion"),top=$("#meetingTopic"),sin=$("#meetingSinger");
  if(!occ||!top||!sin)return;
  const occVal=resolveChoice(occ.value,MEETING_OCCASIONS,MEETING_OCCASIONS[0]);
  const topVal=resolveChoice(top.value,MEETING_TOPICS,MEETING_TOPICS[0]);
  const sinVal=sin.value;
  fillSelect(occ,MEETING_OCCASIONS.map(o=>({value:o,text:o})),occVal,($("#meetingOccasionSearch")||{}).value);
  fillSelect(top,MEETING_TOPICS.map(o=>({value:o,text:o})),topVal,($("#meetingTopicSearch")||{}).value);
  const counts={};
  hymns.forEach(h=>singerNamesOf(h).forEach(n=>{
    if(n&&!["منوعات","فريق","مرنم","مرنّم"].includes(n))counts[n]=(counts[n]||0)+1;
  }));
  const named=NAMED_SINGERS.filter(n=>counts[n]);
  const others=Object.keys(counts).filter(n=>!NAMED_SINGERS.includes(n))
    .sort((a,b)=>counts[b]-counts[a]||a.localeCompare(b,"ar"));
  const singerItems=[{value:"",text:"كل المرنّمين والفرق"},
    ...[...named,...others].map(n=>({value:n,text:n+" — "+counts[n]+" ترنيمة منسوبة"}))];
  fillSelect(sin,singerItems,sinVal,($("#meetingSingerSearch")||{}).value);
}
function renderSuggestions(){
  if(!suggestionsRequested)return;
  renderMeetingOptions();
  const occasion=resolveChoice($("#meetingOccasion").value,MEETING_OCCASIONS,MEETING_OCCASIONS[0]);
  const topic=resolveChoice($("#meetingTopic").value,MEETING_TOPICS,MEETING_TOPICS[0]);
  const singer=$("#meetingSinger").value.trim();
  const list=suggestHymns(hymns,occasion,topic,singer,[],24);
  const ctx=$("#suggestionContext");
  if(ctx)ctx.textContent="المناسبة: "+occasion+" • الموضوع: "+topic+" • المرنّم أو الفريق: "+(singer||"كل المرنّمين والفرق")+" • الاقتراحات المعروضة: "+list.length;
  $("#suggestionBox").innerHTML=list.length?list.map(h=>{
    const chosen=setlist.includes(h.id),pos=setlist.indexOf(h.id);
    const chords=h.lines&&h.lines.length?[...new Set(h.lines.flatMap(l=>l.chords))].join(" "):"";
    return '<article class="card'+(chosen?" chosen":"")+'"><h3>'+esc(h.title)+"</h3>"+
    (chosen?'<p class="chosen-mark">✓ مختارة — موضعها في قائمة الترانيم '+(pos+1)+" من "+setlist.length+"</p>":"")+
    '<p class="meta"><span class="badge cat">'+esc(h.category)+"</span> "+keyTempo(h)+
    (h.singer?' • المرنّم أو الفريق: '+esc(h.singer):"")+"</p>"+
    "<p>"+badge(h)+"</p>"+
    (chords?'<p class="meta">الكوردات: <b dir="ltr">'+esc(chords)+"</b></p>":
      '<p class="meta">'+(h.key?"المفتاح "+esc(h.key)+"، و":"")+'الكوردات في مصدرها المرتبط، وتُثبَّت هنا بعد لصقها منه.</p>')+
    '<div class="row"><button class="btn small '+(chosen?"danger":"primary")+'" data-pick="'+esc(h.id)+'">'+(chosen?"أزِل من المختارة":"اخترها")+"</button>"+
    '<button class="btn small" data-open2="'+esc(h.id)+'">افتحها</button>'+
    (safeUrl(h.sourceUrl)?'<a class="btn small" target="_blank" rel="noopener" href="'+esc(safeUrl(h.sourceUrl))+'">مصدرها</a>':"")+"</div></article>";
  }).join(""):'<p class="muted">لا توجد اقتراحات بهذه الخيارات بعدُ. ارجع وجرّب موضوعًا أو مرنّمًا آخر، أو اختر بنفسك من بحث مكان المرنّم.</p>';
  document.querySelectorAll("#suggestionBox [data-pick]").forEach(b=>b.onclick=()=>{toggleChosen(b.dataset.pick);renderSuggestions();renderSingerPicker();renderSetlist();renderMedley();});
  document.querySelectorAll("#suggestionBox [data-open2]").forEach(b=>b.onclick=()=>openHymn(b.dataset.open2));
}
["meetingOccasion","meetingTopic","meetingSinger"].forEach(id=>{
  $("#"+id).addEventListener("change",renderMeetingOptions);
  const search=$("#"+id+"Search");
  if(search)search.addEventListener("input",renderMeetingOptions);
});
$("#suggestHymnsBtn").onclick=()=>{suggestionsRequested=true;renderSuggestions();navigate("suggestions",{from:"singer"});};
function renderSingerPicker(){
  const q=$("#singerSearchInput").value.trim();
  const found=searchHymns(hymns,q,"الكل",null);const list=q?found:found.sort((a,b)=>a.title<b.title?-1:a.title>b.title?1:0);
  $("#singerPicker").innerHTML=list.slice(0,150).map(h=>{
    const chosen=setlist.includes(h.id),pos=setlist.indexOf(h.id);
    return '<article class="card'+(chosen?" chosen":"")+'"><h3>'+esc(h.title)+"</h3>"+
    '<p class="meta"><span class="badge cat">'+esc(h.category)+'</span> '+keyTempo(h)+"</p>"+
    (chosen?'<p class="chosen-mark">✓ مختارة — موضعها الحالي '+(pos+1)+" من "+setlist.length+"</p>":"")+
    '<div class="row"><button class="btn small '+(chosen?"danger":"primary")+'" data-pick="'+esc(h.id)+'">'+(chosen?"أزِل من المختارة":"اخترها")+"</button>"+
    '<button class="btn small" data-open2="'+esc(h.id)+'">افتحها</button></div></article>';
  }).join("")+(list.length>150?'<p class="muted">عُرضت أول 150 من '+list.length+' — ضيّق البحث لرؤية الباقي.</p>':"")||'<p class="muted">لا نتائج لهذا البحث.</p>';
  const picker=$("#singerPicker");
  picker.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{toggleChosen(b.dataset.pick);renderSuggestions();renderSingerPicker();renderSetlist();renderMedley();});
  picker.querySelectorAll("[data-open2]").forEach(b=>b.onclick=()=>openHymn(b.dataset.open2));
}
let singerSearchTimer=null;$("#singerSearchInput").addEventListener("input",()=>{clearTimeout(singerSearchTimer);singerSearchTimer=setTimeout(renderSingerPicker,180);});
function chosenHymns(){return setlist.map(id=>hymns.find(h=>h.id===id)).filter(Boolean);}
function renderMedley(){
  const chosen=chosenHymns();
  if(chosen.length<2){
    $("#medleyBox").innerHTML='<p class="muted">اختر ترنيمتين على الأقل، وستظهر هنا اقتراحات الميدلي إن وُجد اتصال سلس بين المتتاليات.</p>';
    return;
  }
  const pairs=medleyPairs(chosen);
  $("#medleyBox").innerHTML=pairs.length?
    '<div class="medley"><p><b>يمكن ترنيم هذه على التتالي دون توقف (ميدلي):</b></p><ul>'+
    pairs.map(p=>"<li><b>"+esc(p.from.title)+" ← "+esc(p.to.title)+"</b> ("+
      (p.from.key&&p.to.key?"مفتاح "+esc(p.from.key)+" ← "+esc(p.to.key):"المفتاح في مصدر كل واحدة")+"، "+
      (p.from.tempo&&p.to.tempo?"إيقاع "+p.from.tempo+" ← "+p.to.tempo:"الإيقاع في مصدر كل واحدة")+"): "+
      esc(p.how)+". "+esc(p.tempo)+".</li>").join("")+
    "</ul></div>":
    '<div class="medley"><p>لا يوجد ميدلي سلس واضح بين المتتاليات بالمفاتيح والإيقاعات الحالية. جرّب «رتّبها لي بالترتيب الأفضل» أو انقل مفتاح إحداها من صفحتها.</p></div>';
}
function renderSetlist(ordered){
  const items=(ordered||setlist.map(id=>({hymn:hymns.find(h=>h.id===id),reason:""})).filter(x=>x.hymn));
  $("#setlistBox").innerHTML=items.length?items.map((x,i)=>
    '<div class="setitem"><span class="num">'+(i+1)+'</span><div class="grow"><b>'+esc(x.hymn.title)+"</b>"+
    ' <span class="meta">'+esc(x.hymn.category)+" • "+keyTempo(x.hymn)+"</span>"+
    (x.reason?'<div class="reason">'+esc(x.reason)+"</div>":"")+"</div>"+
    '<button class="btn small" data-up="'+i+'">↑</button><button class="btn small" data-down="'+i+'">↓</button>'+
    '<button class="btn small danger" data-del="'+esc(x.hymn.id)+'">احذف</button></div>'
  ).join(""):'<p class="muted">لم تختر ترانيمَ بعدُ. اضغط «اقترح لي ترانيم» أو اختر بنفسك من البحث أعلاه.</p>';
  const move=(i,d)=>{const j=i+d;if(j<0||j>=setlist.length)return;[setlist[i],setlist[j]]=[setlist[j],setlist[i]];lastOrdered=null;save();renderSuggestions();renderSingerPicker();renderSetlist();renderMedley();};
  const box=$("#setlistBox");
  box.querySelectorAll("[data-up]").forEach(b=>b.onclick=()=>move(+b.dataset.up,-1));
  box.querySelectorAll("[data-down]").forEach(b=>b.onclick=()=>move(+b.dataset.down,1));
  box.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{toggleChosen(b.dataset.del);renderSuggestions();renderSingerPicker();renderSetlist();renderMedley();});
  return items;
}
$("#suggestBtn").onclick=()=>{
  const chosen=chosenHymns();
  if(chosen.length<2){toast("اختر ترنيمتين على الأقل أولًا من الخطوة الأولى");return;}
  lastOrdered=suggestOrder(chosen,$("#meetingOccasion").value);
  setlist=lastOrdered.map(x=>x.hymn.id);save();
  renderSingerPicker();renderSetlist(lastOrdered);renderMedley();
  toast("هذا الترتيب الأفضل من 1 إلى "+lastOrdered.length+" ✓");
};
$("#copySetlistBtn").onclick=()=>{
  const chosen=setlist.map(id=>hymns.find(h=>h.id===id)).filter(Boolean);
  if(!chosen.length){toast("القائمة فارغة");return;}
  const v=VERSES[chosen[0].category]||VERSES["أخرى"];
  copyText("ترانيم المرنّم مرتّبة\n«"+v.text+"» ("+v.ref+" — فاندايك)\n\n"+
    chosen.map((h,i)=>(i+1)+". "+h.title+(h.key?" — مفتاح "+transposeKey(h.key,preferred[h.id]||0):" — "+(h.sourceUrl||""))).join("\n"),
    "نُسخت ترانيم المرنّم مرتّبة ✓");
};
$("#clearSetlistBtn").onclick=()=>{setlist=[];lastOrdered=null;save();renderSuggestions();renderSingerPicker();renderSetlist();renderMedley();};

$("#addForm").addEventListener("submit",e=>{
  e.preventDefault();
  const title=$("#fTitle").value.trim(),lyrics=$("#fLyrics").value;
  const err=$("#addError");
  const key=$("#fKey").value.trim();
  if(!/^[A-G](#|b)?m?$/.test(key)){
    err.textContent="المفتاح الأصلي غير صحيح — اكتبه مثل Am أو G أو Bb أو F#m.";
    err.classList.remove("hidden");return;
  }
  if(($("#fYoutube").value.trim()&&!safeUrl($("#fYoutube").value.trim()))||
     ($("#fSourceUrl").value.trim()&&!safeUrl($("#fSourceUrl").value.trim()))){
    err.textContent="رابط يوتيوب أو رابط المصدر غير صحيح — يجب أن يبدأ بـ https://";
    err.classList.remove("hidden");return;
  }
  if(!parseLyrics(lyrics).length){
    err.textContent="الكلمات فارغة — الصق كلمات الترنيمة مع كورداتها.";
    err.classList.remove("hidden");return;
  }
  if(!isArabicText(title)||!isArabicText(lyrics)){
    err.textContent="الموسوعة للترانيم العربية فقط — العنوان والكلمات يجب أن يكونا بالعربية، فلم تُحفظ.";
    err.classList.remove("hidden");return;
  }
  if(isExcluded(title)||isExcluded(lyrics)){
    err.textContent="هذه الترنيمة خارج نطاق الموسوعة الإنجيلية، فلم تُحفظ.";
    err.classList.remove("hidden");return;
  }
  err.classList.add("hidden");
  const h={id:"h"+Date.now(),title,category:$("#fCategory").value,key,
    tempo:+$("#fTempo").value||80,youtube:$("#fYoutube").value.trim(),
    source:$("#fSource").value,sourceUrl:$("#fSourceUrl").value.trim(),
    origin:"أضافها العازف",lines:parseLyrics(lyrics)};
  customHymns.unshift(h);refreshHymns();save();e.target.reset();$("#fTempo").value=80;
  toast("حُفظت الترنيمة ✓");renderLibrary();openHymn(h.id);
});

function renderVerses(){
  $("#versesBox").innerHTML=Object.entries(VERSES).map(([cat,v],i)=>
    '<div class="verse-card"><h3>'+esc(cat)+'</h3><div class="verse">«'+esc(v.text)+'» <span class="ref">('+esc(v.ref)+' — فاندايك)</span></div>'+
    '<div class="row"><button class="btn small" data-vread="'+i+'">اقرأ بصوت</button>'+
    '<button class="btn small" data-vcopy="'+i+'">انسخ الآية</button></div></div>'
  ).join("");
  const vals=Object.values(VERSES);
  $("#versesBox").querySelectorAll("[data-vread]").forEach(b=>b.onclick=()=>{
    if(!("speechSynthesis" in window)){toast("القراءة الصوتية غير متاحة على هذا الجهاز");return;}
    const v=vals[+b.dataset.vread],u=new SpeechSynthesisUtterance(v.text+" "+v.ref);
    u.lang="ar-SA";const av=speechSynthesis.getVoices().find(x=>/^ar/i.test(x.lang));if(av)u.voice=av;speechSynthesis.cancel();speechSynthesis.speak(u);
  });
  $("#versesBox").querySelectorAll("[data-vcopy]").forEach(b=>b.onclick=()=>{
    const v=vals[+b.dataset.vcopy];
    copyText("«"+v.text+"» ("+v.ref+" — فاندايك)","نُسخت الآية ✓");
  });
}
function renderSources(){
  $("#sourcesBox").innerHTML=
    '<article class="card"><h3>حول التطبيق</h3><figure class="hero-logo"><img src="icons/icon-512.png" alt="شعار S.R.S" width="170" height="170"><figcaption>نحو خدمة أفضل</figcaption></figure><p>فكرة التطبيق: <b dir="ltr">Samuel Samaan</b></p>'+
    (libraryLoaded?'<p class="muted">الموسوعة فيها '+(STARTER.length+LIBRARY.length)+' ترنيمة: '+STARTER.length+' كاملة من نصوص المزامير (فاندايك، مشاع عام)، و'+LIBRARY.length+' بعنوانها وتصنيفها وبرابط يوصل إليها في مصدرها، دون نسخ كلمات محمية.</p>':'<p class="muted">جارٍ تحميل الموسوعة…</p>')+'</article>'+
    SOURCES.map(s=>
    '<article class="card"><h3>'+esc(s.name)+'</h3><p><span class="badge '+s.cls+'">'+esc(s.grade)+"</span></p>"+
    "<p>"+esc(s.role)+'</p><a class="btn small" target="_blank" rel="noopener" href="'+esc(s.url)+'">افتح المصدر</a></article>'
  ).join("");
}
function exportData(){
  return JSON.stringify({app:"hymn-player",version:2,hymns:customHymns,favorites:[...favorites],setlist,preferred},null,2);
}
$("#exportBtn").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([exportData()],{type:"application/json"}));
  a.download="hymn-player-backup.json";a.click();URL.revokeObjectURL(a.href);
  $("#backupMsg").textContent="نُزّلت النسخة الشاملة ✓";
};
$("#shareBtn").onclick=async()=>{
  const file=new File([exportData()],"hymn-player-backup.json",{type:"application/json"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:"نسخة مساعد عازف الترانيم"});}
    catch(e){if(e&&e.name!=="AbortError")toast("تعذّرت المشاركة، استخدم التنزيل");}
  }else toast("المشاركة المباشرة غير متاحة، استخدم التنزيل");
};
$("#importFile").addEventListener("change",async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    const data=JSON.parse(await f.text());
    if(!data||typeof data!=="object")throw new Error("bad backup");
    let added=0,skipped=0;
    const knownSources=new Set([...SOURCES.map(x=>x.id),"suggested"]);
    const reserved=/^(ps\d+|lib\d+|pwu\d+|(zam|pra|tar|cho|tas|ara|ann|alm)-)/;
    (Array.isArray(data.hymns)?data.hymns:[]).forEach(raw=>{
      if(!raw||typeof raw!=="object"||!raw.id||!raw.title||reserved.test(String(raw.id))||
         isExcluded(raw.title)||!isArabicText(raw.title)||hymns.some(x=>x.id===raw.id)){skipped++;return;}
      const lines=(Array.isArray(raw.lines)?raw.lines:[])
        .filter(l=>l&&typeof l.text==="string"&&l.text.trim()&&!isExcluded(l.text))
        .map(l=>({text:l.text,chords:(Array.isArray(l.chords)?l.chords:[]).filter(c=>typeof c==="string"&&/^[A-G](#|b)?[A-Za-z0-9]*(\/[A-G](#|b)?)?$/.test(c))}));
      if(!lines.length||!isArabicText(lines.map(l=>l.text).join(" "))){skipped++;return;}
      customHymns.push({id:String(raw.id),title:String(raw.title),
        category:VERSES[raw.category]?raw.category:"أخرى",
        key:/^[A-G](#|b)?m?$/.test(raw.key||"")?raw.key:"",
        tempo:Math.min(220,Math.max(30,+raw.tempo||80)),
        youtube:safeUrl(raw.youtube),source:knownSources.has(raw.source)?raw.source:"suggested",
        sourceUrl:safeUrl(raw.sourceUrl),origin:"مستوردة من نسخة احتياطية",lines});
      refreshHymns();added++;
    });
    (Array.isArray(data.favorites)?data.favorites:[]).forEach(id=>{if(hymns.some(h=>h.id===id))favorites.add(id);});
    (Array.isArray(data.setlist)?data.setlist:[]).forEach(id=>{if(!setlist.includes(id)&&hymns.some(h=>h.id===id))setlist.push(id);});
    if(data.preferred&&typeof data.preferred==="object")
      Object.entries(data.preferred).forEach(([id,v])=>{if(hymns.some(h=>h.id===id)&&Number.isFinite(+v))preferred[id]=Math.max(-11,Math.min(11,Math.round(+v)));});
    categoriesForCount=-1;
    save();renderLibrary();renderSetlist();renderMedley();
    $("#backupMsg").textContent="اكتمل الدمج دون حذف: أُضيفت "+added+" ترنيمة جديدة"+(skipped?"، وتُخطّيت "+skipped+" غير صالحة أو مكررة":"")+" ✓";
  }catch(err){$("#backupMsg").textContent="تعذّرت قراءة الملف، تأكّد أنه نسخة من هذا التطبيق.";}
  e.target.value="";
});


/* ===== تحميل البيانات للعمل دون إنترنت ومشاركة التطبيق ===== */
let offlineBusy=false;
function fmtBytes(n){
  if(!n)return "٠ بايت";
  if(n>=1048576)return (n/1048576).toFixed(2).replace(/0+$/,"").replace(/\.$/,"")+" ميغابايت";
  if(n>=1024)return Math.round(n/1024)+" كيلوبايت";
  return n+" بايت";
}
function offlineSupported(){return "caches" in window&&"serviceWorker" in navigator;}
async function offlineStatus(){
  const none={present:0,total:OFFLINE_ASSETS.length,stored:0,missing:OFFLINE_ASSETS.map(a=>a.url)};
  if(!("caches" in window))return none;
  if(caches.has&&!(await caches.has(OFFLINE_CACHE)))return none;
  const cache=await caches.open(OFFLINE_CACHE);
  let present=0,stored=0;const missing=[];
  for(const a of OFFLINE_ASSETS){
    const res=await cache.match(a.url,{ignoreSearch:true});
    if(res){present++;try{stored+=(await res.clone().blob()).size;}catch(e){}}
    else missing.push(a.url);
  }
  return{present,total:OFFLINE_ASSETS.length,stored,missing};
}
async function renderOfflineStatus(){
  let st;
  try{st=await offlineStatus();}
  catch(e){st={present:0,total:OFFLINE_ASSETS.length,stored:0,missing:[]};}
  const totalKnown=OFFLINE_ASSETS.reduce((s,a)=>s+a.size,0);
  const stateEl=$("#offlineState");
  if(stateEl){
    if(st.present===st.total){stateEl.textContent="محملة كاملة على الجهاز ✓ يعمل التطبيق دون إنترنت";stateEl.className="status-ok";}
    else if(st.present>0){stateEl.textContent="محملة جزئيًا ("+st.present+" من "+st.total+" ملفات) — أكمل التحميل ليعمل دون إنترنت";stateEl.className="status-warn";}
    else{stateEl.textContent="غير محملة بعد — حمّلها ليعمل التطبيق دون إنترنت";stateEl.className="status-warn";}
  }
  const sizeEl=$("#offlineSize");
  if(sizeEl)sizeEl.textContent="نحو "+fmtBytes(totalKnown)+" (مكتبة الترانيم وملفات التطبيق والأيقونات)";
  const storedEl=$("#offlineStored");
  if(storedEl)storedEl.textContent=st.stored?fmtBytes(st.stored):"لا شيء محفوظ بعد";
  const dateEl=$("#offlineDate"),at=store.get("offlineAt",0);
  if(dateEl)dateEl.textContent=at?new Date(at).toLocaleString("en-GB"):"—";
  const netEl=$("#offlineNet");
  if(netEl)netEl.textContent=navigator.onLine?"متصل بالإنترنت":"غير متصل بالإنترنت";
  const homeEl=$("#homeOfflineState");
  if(homeEl)homeEl.textContent=st.present===st.total?"البيانات محملة ✓ يعمل التطبيق دون إنترنت":"حمّل بيانات التطبيق ليعمل دون إنترنت";
  const dl=$("#downloadDataBtn"),up=$("#updateDataBtn"),cl=$("#clearDataBtn");
  if(dl)dl.disabled=offlineBusy;
  if(up)up.disabled=offlineBusy;
  if(cl)cl.disabled=offlineBusy||st.present===0;
  return st;
}
function setOfflineProgress(done,total,label){
  const wrap=$("#offlineProgress"),fill=$("#offlineBarFill"),bar=$("#offlineBar"),txt=$("#offlineProgressText");
  if(!wrap)return;
  wrap.classList.remove("hidden");
  const pct=total?Math.min(100,Math.round(done/total*100)):0;
  if(fill)fill.style.width=pct+"%";
  if(bar)bar.setAttribute("aria-valuenow",String(pct));
  if(txt)txt.textContent=pct+"٪ — "+fmtBytes(Math.min(done,total))+" من نحو "+fmtBytes(total)+(label?" — "+label:"");
}
async function downloadOfflineData(mode){
  if(offlineBusy)return false;
  const msg=$("#offlineMsg");
  if(!offlineSupported()){
    if(msg){msg.className="error";msg.textContent="هذا المتصفح لا يدعم تحميل البيانات للعمل دون إنترنت. جرّب Chrome على الهاتف.";}
    return false;
  }
  offlineBusy=true;
  store.set("offlineCleared",0);
  if(msg){msg.className="muted";msg.textContent=(mode==="update"?"جارٍ تحديث البيانات…":"جارٍ تحميل البيانات…")+" لا تغلق الصفحة حتى يكتمل.";}
  await renderOfflineStatus();
  try{watchSwRegistration(await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}));}catch(e){}
  const totalKnown=OFFLINE_ASSETS.reduce((s,a)=>s+a.size,0);
  let done=0;
  setOfflineProgress(0,totalKnown,"");
  try{
    const cache=await caches.open(OFFLINE_CACHE);
    for(const a of OFFLINE_ASSETS){
      const res=await fetch(a.url,{cache:"reload"});
      if(!res.ok)throw new Error("http "+res.status);
      const type=(res.headers&&res.headers.get("content-type"))||"application/octet-stream";
      let blob;
      if(res.body&&res.body.getReader){
        const reader=res.body.getReader(),chunks=[];let got=0;
        for(;;){
          const part=await reader.read();
          if(part.done)break;
          chunks.push(part.value);got+=part.value.length;
          setOfflineProgress(done+Math.min(got,a.size),totalKnown,a.label);
        }
        blob=new Blob(chunks,{type});
      }else{
        blob=await res.blob();
        setOfflineProgress(done+a.size,totalKnown,a.label);
      }
      await cache.put(a.url,new Response(blob,{status:200,headers:{"Content-Type":type}}));
      done+=a.size;
      setOfflineProgress(done,totalKnown,a.label);
    }
  }catch(err){
    offlineBusy=false;
    const st=await renderOfflineStatus();
    setOfflineProgress(done,totalKnown,"توقف التحميل");
    if(msg){
      msg.className="error";
      msg.textContent="فشل "+(mode==="update"?"تحديث":"تحميل")+" البيانات"+(navigator.onLine?"":" — لا يوجد اتصال بالإنترنت")+". المحفوظ الآن "+st.present+" من "+st.total+" ملفات، فلا تعتمد على العمل دون إنترنت بعد. تحقّق من الاتصال ثم حاول من جديد.";
    }
    return false;
  }
  const st=await offlineStatus();
  offlineBusy=false;
  if(st.present<st.total){
    await renderOfflineStatus();
    if(msg){msg.className="error";msg.textContent="لم يكتمل التحميل: المحفوظ "+st.present+" من "+st.total+" ملفات. حاول من جديد وأنت متصل بالإنترنت.";}
    return false;
  }
  store.set("offlineAt",Date.now());
  setOfflineProgress(totalKnown,totalKnown,"اكتمل");
  if(msg){
    msg.className="status-ok";
    msg.textContent="اكتمل "+(mode==="update"?"تحديث":"تحميل")+" البيانات ✓ التطبيق جاهز للعمل دون إنترنت ("+fmtBytes(st.stored)+" محفوظة على الجهاز).";
  }
  toast("اكتمل تحميل البيانات ✓");
  await renderOfflineStatus();
  return true;
}
async function clearOfflineData(){
  if(offlineBusy)return false;
  if(!confirm("مسح البيانات المحملة من الجهاز؟\nترانيمك المضافة ومفضّلتك ومكان المرنّم لن تُحذف، لكن التطبيق لن يعمل دون إنترنت حتى تحمّل البيانات من جديد."))return false;
  const msg=$("#offlineMsg");
  offlineBusy=true;
  try{
    if("caches" in window){
      const keys=await caches.keys();
      await Promise.all(keys.filter(k=>k.startsWith("hymn-player-")).map(k=>caches.delete(k)));
    }
    store.set("offlineCleared",1);
    store.set("offlineAt",0);
    if("serviceWorker" in navigator&&navigator.serviceWorker.getRegistrations){
      const regs=await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r=>r.unregister()));
    }
  }catch(e){
    offlineBusy=false;
    await renderOfflineStatus();
    if(msg){msg.className="error";msg.textContent="تعذّر مسح البيانات المحملة على هذا الجهاز.";}
    return false;
  }
  offlineBusy=false;
  const wrap=$("#offlineProgress");
  if(wrap)wrap.classList.add("hidden");
  if(msg){
    msg.className="status-ok";
    msg.textContent="مُسحت البيانات المحملة ✓ ترانيمك المضافة ومفضّلتك باقية. لن يعمل التطبيق دون إنترنت حتى تحمّل البيانات من جديد.";
  }
  toast("مُسحت البيانات المحملة ✓");
  await renderOfflineStatus();
  return true;
}
async function shareApp(btn){
  if(navigator.share){
    try{
      await navigator.share({title:"مساعد عازف الترانيم",text:SHARE_TEXT.replace("\n"+SHARE_URL,""),url:SHARE_URL});
      return true;
    }catch(e){
      if(e&&e.name==="AbortError")return false;
    }
  }
  let ok=false;
  try{await navigator.clipboard.writeText(SHARE_URL);ok=true;}catch(e){ok=false;}
  const fallback=$("#shareAppFallback");
  if(ok){
    if(fallback)fallback.hidden=true;
    if(btn){btn.textContent="✓ نُسخ الرابط";clearTimeout(btn._shareTimer);btn._shareTimer=setTimeout(()=>{btn.textContent="🔗 مشاركة التطبيق";},2500);}
    toast("نُسخ رابط التطبيق ✓");
  }else{
    if(fallback)fallback.hidden=false;
    toast("تعذّر النسخ على هذا الجهاز، والرابط ظاهر أعلى الصفحة");
  }
  const msg=$("#offlineMsg");
  if(msg&&currentScreen==="offline"){
    if(ok){msg.className="status-ok";msg.textContent="نُسخ رابط التطبيق ✓ الصقه أينما تريد.";}
    else{msg.className="error";msg.textContent="تعذّر النسخ على هذا الجهاز. رابط التطبيق: "+SHARE_URL;}
  }
  return ok;
}
/* فحص التحديثات: تلقائي عند الفتح ويدوي بالزر، وتنبيه عند وجود إصدار جديد */
let swRegistration=null,waitingWorker=null,watchedRegistration=null,updateRequested=false,updateReloading=false;
function setUpdateStatus(text){
  const el=$("#updateStatus");if(!el)return;
  el.textContent=text||"";el.hidden=!text;
}
function showUpdateAlert(worker){
  if(worker)waitingWorker=worker;
  const alert=$("#updateAlert");if(alert)alert.hidden=false;
  setUpdateStatus("");
}
function watchSwRegistration(reg){
  if(!reg)return;
  swRegistration=reg;
  if(reg.waiting&&navigator.serviceWorker.controller)showUpdateAlert(reg.waiting);
  if(watchedRegistration===reg||typeof reg.addEventListener!=="function")return;
  watchedRegistration=reg;
  reg.addEventListener("updatefound",()=>{
    const nw=reg.installing;if(!nw||typeof nw.addEventListener!=="function")return;
    nw.addEventListener("statechange",()=>{
      if(nw.state==="installed"&&navigator.serviceWorker.controller)showUpdateAlert(reg.waiting||nw);
    });
  });
}
function waitForInstalling(reg){
  return new Promise(resolve=>{
    const nw=reg.installing;
    if(!nw||typeof nw.addEventListener!=="function")return resolve(false);
    let done=false;const finish=v=>{if(!done){done=true;resolve(v);}};
    nw.addEventListener("statechange",()=>{
      if(nw.state==="installed")finish(true);
      else if(nw.state==="redundant")finish(false);
    });
    setTimeout(()=>finish(false),20000);
  });
}
async function checkForUpdates(manual){
  const btn=$("#checkUpdateBtn");
  if(!("serviceWorker" in navigator)){
    if(manual)setUpdateStatus("فحص التحديثات غير متاح على هذا المتصفح.");
    return false;
  }
  if(btn&&manual){btn.disabled=true;btn.style.opacity="0.6";btn.textContent="جارٍ التحقق من التحديثات…";}
  try{
    let reg=swRegistration;
    if(!reg){
      reg=await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"});
      watchSwRegistration(reg);
    }
    await reg.update();
    if(reg.installing)await waitForInstalling(reg);
    const waiting=reg.waiting||waitingWorker;
    if(waiting&&waiting.state!=="redundant"&&navigator.serviceWorker.controller){
      showUpdateAlert(waiting);
      if(btn)btn.textContent="تحقق من التحديثات";
      return true;
    }
    if(manual){
      setUpdateStatus("أنت على أحدث إصدار ✓");
      if(btn){
        btn.textContent="أنت على أحدث إصدار";
        clearTimeout(btn._updateTimer);
        btn._updateTimer=setTimeout(()=>{btn.textContent="تحقق من التحديثات";},3000);
      }
    }
    return false;
  }catch(e){
    if(manual){
      setUpdateStatus("تعذّر التحقق من التحديثات. تحقّق من الاتصال ثم حاول من جديد.");
      if(btn)btn.textContent="تحقق من التحديثات";
    }
    return false;
  }finally{
    if(btn){btn.disabled=false;btn.style.opacity="";}
  }
}
function applyUpdate(){
  if(updateReloading)return;
  updateRequested=true;
  const btn=$("#applyUpdateBtn");
  if(btn){btn.disabled=true;btn.style.opacity="0.6";btn.textContent="جارٍ التحديث…";}
  const worker=waitingWorker||(swRegistration&&swRegistration.waiting);
  if(worker&&worker.state!=="activated"&&worker.state!=="redundant"){
    worker.postMessage({type:"SKIP_WAITING"});
    return;
  }
  updateReloading=true;
  location.reload();
}
function initUpdateCheck(){
  const checkBtn=$("#checkUpdateBtn");
  if(checkBtn)checkBtn.onclick=()=>checkForUpdates(true);
  const applyBtn=$("#applyUpdateBtn");
  if(applyBtn)applyBtn.onclick=()=>applyUpdate();
  if(!("serviceWorker" in navigator))return;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(updateRequested&&!updateReloading){updateReloading=true;location.reload();}
  });
  /* بعد مسح البيانات المحملة لا نعيد التسجيل تلقائيًا احترامًا لاختيار المستخدم؛ الزر اليدوي يفحص عند ضغطه */
  if(!store.get("offlineCleared",0))checkForUpdates(false);
}
$("#downloadDataBtn").onclick=()=>downloadOfflineData("download");
$("#updateDataBtn").onclick=()=>downloadOfflineData("update");
$("#clearDataBtn").onclick=()=>clearOfflineData();
document.querySelectorAll(".share-app-btn").forEach(b=>b.onclick=()=>shareApp(b));
window.addEventListener("online",()=>renderOfflineStatus());
window.addEventListener("offline",()=>renderOfflineStatus());
window.__hymnApp={downloadOfflineData,clearOfflineData,shareApp,checkForUpdates,applyUpdate,offlineStatus,renderOfflineStatus};

let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").classList.remove("hidden");});
$("#installBtn").onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#installBtn").classList.add("hidden");};
initUpdateCheck();

renderLibrary();renderSources();renderMeetingOptions();renderVerses();
routeFromLocation(true);
loadLibrary();
renderOfflineStatus();
}
