const translations = {
  en: {
    brandSub:'Furniture & Interiors',navCollection:'Collection',navContact:'Contact',order:'Enquire',
    heroEyebrow:'Furniture & interior design',heroTitle:'Spaces with<br><em>character.</em>',
    heroText:'Explore a curated selection of furniture and interior ideas for homes, workplaces and hospitality spaces.',
    explore:'Explore the collection',featured:'Featured interior',curated:'Curated selection',
    collectionTitle:'The collection',collectionText:'Browse by space and find ideas for your next interior.',
    contactEyebrow:'Get in touch',contactTitle:'Have a space in mind?',
    contactText:'Send us a reference image and your measurements to enquire about pricing and availability.',
    whatsapp:'WhatsApp enquiry',footer:'Furniture & interior collection',askModel:'Enquire about this design',
    all:'All designs',living:'Living spaces',bed:'Bedrooms',storage:'Storage',hospitality:'Hospitality',seating:'Seating',tables:'Tables',
    close:'Close',filters:'Filter collection',message:'Hello, I would like to enquire about design'
  },
  ar: {
    brandSub:'للأثاث والديكور',navCollection:'المجموعة',navContact:'التواصل',order:'استفسار',
    heroEyebrow:'الأثاث والتصميم الداخلي',heroTitle:'مساحات<br><em>بشخصية مميزة.</em>',
    heroText:'اكتشف مجموعة مختارة من الأثاث وأفكار التصميم الداخلي للمنازل وأماكن العمل والضيافة.',
    explore:'تصفح المجموعة',featured:'تصميم مميز',curated:'تشكيلة مختارة',
    collectionTitle:'المجموعة',collectionText:'تصفح التصاميم حسب المساحة واكتشف أفكاراً لمساحتك القادمة.',
    contactEyebrow:'تواصل معنا',contactTitle:'عندك مساحة في بالك؟',
    contactText:'أرسل صورة مرجعية والمقاسات للاستفسار عن السعر والتوفر.',
    whatsapp:'استفسار عبر واتساب',footer:'مجموعة الأثاث والديكور',askModel:'استفسر عن هذا التصميم',
    all:'كل التصاميم',living:'المعيشة والاستقبال',bed:'غرف النوم',storage:'الخزائن',hospitality:'المطاعم والضيافة',seating:'الكراسي',tables:'الطاولات',
    close:'إغلاق',filters:'تصفية المجموعة',message:'مرحباً، أود الاستفسار عن التصميم'
  }
};
const designs = [
  [17,'living','Reception lounge','صالة استقبال'],[23,'living','Lounge seating','جلسة معيشة'],[28,'living','Open living space','مساحة معيشة مفتوحة'],
  [34,'bed','Warm bedroom','غرفة نوم دافئة'],[36,'bed','Bedroom feature wall','جدار غرفة نوم'],[44,'bed','Twin bedroom','غرفة نوم بسريرين'],
  [29,'storage','Media wall','وحدة تلفاز'],[31,'storage','Wall cabinetry','خزائن جدارية'],[40,'storage','Bedroom storage','تخزين غرفة النوم'],
  [46,'hospitality','Outdoor dining','جلسة طعام خارجية'],[53,'hospitality','Restaurant interior','ديكور مطعم'],[54,'hospitality','Dining seating','جلسات طعام'],
  [57,'seating','Counter stools','كراسي مرتفعة'],[59,'seating','Upholstered chair','كرسي منجد'],[62,'seating','Dining chair','كرسي طعام'],
  [63,'tables','Folding table','طاولة قابلة للطي'],[27,'tables','Counter setting','طاولة كاونتر'],[19,'storage','Display cabinetry','خزائن عرض']
].map(([id,category,en,ar],index)=>({id,category,en,ar,code:'SF-'+String(index+1).padStart(3,'0'),image:'assets/interior-'+String(id).padStart(2,'0')+'.webp'}));
const categories=['all','living','bed','storage','hospitality','seating','tables'];
const $=s=>document.querySelector(s);
let lang='en',filter='all',selected=null;
try { if(localStorage.getItem('sawaftah-language')==='ar')lang='ar'; } catch {}
const t=key=>translations[lang][key]||key;
const whatsapp=message=>'https://wa.me/962775931952'+(message?'?text='+encodeURIComponent(message):'');
function renderFilters(){
  const target=$('#filters');target.replaceChildren();target.setAttribute('aria-label',t('filters'));
  for(const category of categories){
    const button=document.createElement('button');button.type='button';button.textContent=t(category);
    button.setAttribute('aria-pressed',String(filter===category));
    button.addEventListener('click',()=>{filter=category;renderFilters();renderGallery();$('#filters button[aria-pressed=true]').focus();});
    target.append(button);
  }
}
function renderGallery(){
  const target=$('#gallery');target.replaceChildren();
  for(const design of designs.filter(d=>filter==='all'||d.category===filter)){
    const card=document.createElement('button');card.type='button';card.className='card';
    const image=document.createElement('img');image.src=design.image;image.alt=design[lang];image.loading='lazy';image.width=800;image.height=550;
    const info=document.createElement('span');info.className='card-info';
    const text=document.createElement('span'),title=document.createElement('strong'),code=document.createElement('small');
    title.textContent=design[lang];code.textContent=design.code;code.dir='ltr';text.append(title,code);
    const arrow=document.createElement('span');arrow.className='arrow';arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');
    info.append(text,arrow);card.append(image,info);card.addEventListener('click',()=>openDetail(design));target.append(card);
  }
}
function updateDetail(){
  if(!selected)return;
  $('#detail-image').src=selected.image;$('#detail-image').alt=selected[lang];
  $('#detail-code').textContent=selected.code;$('#detail-title').textContent=selected[lang];
  $('#detail-order').href=whatsapp(t('message')+' '+selected.code+' — '+selected[lang]);
}
function openDetail(design){selected=design;updateDetail();$('#detail').showModal();}
function setLanguage(value){
  lang=value;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key=el.dataset.i18n;
    if(key==='heroTitle')el.innerHTML=t(key);else el.textContent=t(key);
  });
  const button=$('#language');button.textContent=lang==='en'?'العربية':'English';button.lang=lang==='en'?'ar':'en';
  $('#close').setAttribute('aria-label',t('close'));
  renderFilters();renderGallery();updateDetail();
  try{localStorage.setItem('sawaftah-language',lang);}catch{}
}
$('#language').addEventListener('click',()=>setLanguage(lang==='en'?'ar':'en'));
$('#close').addEventListener('click',()=>$('#detail').close());
$('#detail').addEventListener('click',e=>{if(e.target===$('#detail')){
  const r=$('#detail').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#detail').close();
}});
setLanguage(lang);
