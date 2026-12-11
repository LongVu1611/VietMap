// Tiện ích, trạng thái, dữ liệu dùng chung.
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/gi,'d').toLowerCase().trim();
const store={mem:{},get(k,d){try{const v=localStorage.getItem('vm:'+k);return v?JSON.parse(v):(this.mem[k]??d)}catch{return this.mem[k]??d}},set(k,v){this.mem[k]=v;try{localStorage.setItem('vm:'+k,JSON.stringify(v))}catch{}}};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2600)}

const PROVINCES=VN_GEO.features.map(f=>({...f.properties,geometry:f.geometry,
  title:(f.properties.type==='city'?'TP. ':'Tỉnh ')+f.properties.name,
  region:Object.keys(REGIONS).find(k=>REGIONS[k].codes.includes(f.properties.code))}));
VN_GEO.features.forEach(f=>f.id=Number(f.properties.code));
const byCode=Object.fromEntries(PROVINCES.map(p=>[p.code,p])), bySlug=Object.fromEntries(PROVINCES.map(p=>[p.slug,p]));
const polys=g=>g.type==='Polygon'?[g.coordinates]:g.coordinates;
function inRing(x,y,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[d,e]=r[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c}
function km(a,b,c,d){const R=6371,r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
// Xác định tỉnh theo tọa độ; điểm ven biển lệch ra ngoài do hình học đã giản lược thì lấy tỉnh gần nhất (<12 km).
function provinceAt(lat,lng){
  for(const p of PROVINCES)for(const poly of polys(p.geometry))if(inRing(lng,lat,poly[0])&&!poly.slice(1).some(h=>inRing(lng,lat,h)))return p;
  let best=null,d=12;for(const p of PROVINCES)for(const poly of polys(p.geometry))for(const[x,y]of poly[0]){const k=km(lat,lng,y,x);if(k<d){d=k;best=p}}
  return best;
}
function bounds(p){let b=[180,90,-180,-90];
  const all=polys(p.geometry);
  // Đà Nẵng, Khánh Hòa: khung nhìn mặc định tập trung phần đất liền.
  const main=all.filter(q=>q[0][0][0]<110.2);
  for(const q of (main.length?main:all))for(const[x,y]of q[0])b=[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x),Math.max(b[3],y)];
  return [[b[0],b[1]],[b[2],b[3]]];
}
const seed=SEED_PLACES.map(([slug,name,cat,lat,lng,desc,tags])=>({slug,name,cat,lat,lng,desc,tags:tags.split(','),province:provinceAt(lat,lng)?.code,source:'Dữ liệu mẫu của bản demo',by:'Biên tập demo',updated:'11/12/2026',sample:true}));
for(const [code,list] of Object.entries(PROVINCE_PLACES))for(const [name,cat,lat,lng,desc] of list)
  seed.push({slug:norm(name).replace(/[^a-z0-9]+/g,'-'),name,cat,lat,lng,desc,tags:[],province:provinceAt(lat,lng)?.code,expected:code,source:'Dữ liệu mẫu của bản demo',by:'Biên tập demo',updated:'11/12/2026',sample:true});
const submissions=()=>store.get('subs',[]);
const places=()=>seed.concat(submissions().filter(s=>s.status==='approved'));
const placeBy=slug=>places().find(p=>p.slug===slug);
const saved=()=>store.get('saved',[]);
function toggleSaved(slug){const s=saved(),i=s.indexOf(slug);i<0?s.push(slug):s.splice(i,1);store.set('saved',s);toast(i<0?'Đã lưu địa điểm':'Đã bỏ lưu');return i<0}
const collections=()=>SEED_COLLECTIONS.concat(store.get('cols',[]));

// Ảnh minh họa vẽ bằng SVG (không dùng ảnh khi chưa có quyền sử dụng).
function art(key,cat,label=true){
  let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))>>>0;
  const n=(i,m)=>(h>>>i)%m, sky=['#e8d9c4','#dfe4da','#ecd2c0','#d6e0e0'][n(1,4)];
  const far=['#a9bba8','#c0a98f','#9db4b3'][n(3,3)], near=CATEGORIES[cat]?.color||'#4f6451';
  const y=120+n(5,40), x=60+n(7,240);
  let extra='';
  if(cat==='culture'||cat==='stay'||cat==='shop')extra=`<g fill="#222b27" opacity=".82"><path d="M${x-50} 210h100l-12-14h-76zM${x-36} 196h72v-34h-72zM${x-48} 166l48-30 48 30z"/><path fill="${sky}" d="M${x-8} 196v-20h16v20z"/></g>`;
  else if(cat==='food'||cat==='cafe')extra=`<g fill="#fbf9f4"><path d="M${x-42} 196h84a42 38 0 0 1-84 0z"/><path d="M${x-10} 188q-14-16 0-30t0-28" fill="none" stroke="#fbf9f4" stroke-width="5" stroke-linecap="round"/></g>`;
  return `<div class="art" role="img" aria-label="Hình minh họa cho ${esc(key)}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${sky}"/><circle cx="${300-n(9,200)}" cy="${60+n(11,30)}" r="${22+n(13,16)}" fill="#c47c54"/><path d="M0 ${y+40}L${70+n(2,50)} ${y-30}L${170+n(4,40)} ${y+30}L${260+n(6,50)} ${y-50}L400 ${y+35}V300H0z" fill="${far}"/><path d="M0 ${215+n(8,20)}Q${100+n(10,80)} ${170+n(12,40)} 220 ${222}T400 ${205}V300H0z" fill="${near}"/><path d="M0 262q50-10 100 0t100 0t100 0t100 0v38H0z" fill="#5d8488" opacity=".75"/>${extra}</svg>${label?'<small>minh họa</small>':''}</div>`;
}
const regionName=p=>byCode[p.province]?.title||'Chưa rõ khu vực';
const placeCard=p=>`<a class="card" href="#/place/${p.slug}">${art(p.name,p.cat)}<div class="eyebrow">${CATEGORIES[p.cat].name}</div><h3>${esc(p.name)}</h3><p>${esc(regionName(p))}</p></a>`;

function search(q){
  const k=norm(q);if(!k)return null;
  return {
    prov:PROVINCES.filter(p=>norm(p.title+' '+(MERGED[p.code]||'')+' '+(SPECIALTIES[p.code]||'')).includes(k)).slice(0,5),
    place:places().filter(p=>norm([p.name,p.desc,(p.tags||[]).join(' '),byCode[p.province]?.name].join(' ')).includes(k)).slice(0,6),
    cat:Object.entries(CATEGORIES).filter(([,c])=>norm(c.name).includes(k))
  };
}
const searchBox=id=>`<div class="search" role="search"><label class="skip" for="${id}">Tìm kiếm</label><input id="${id}" type="text" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="${id}-r" placeholder="Tìm kiếm tỉnh thành, địa điểm, món ăn..."><div class="results" id="${id}-r" hidden></div></div>`;
function wireSearch(id,pick){
  const input=$('#'+id),box=$('#'+id+'-r');let t,idx=-1;
  const close=()=>{box.hidden=true;input.setAttribute('aria-expanded','false');idx=-1};
  input.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{
    const r=search(input.value);if(!r)return close();
    const group=(title,items)=>items.length?`<h4>${title}</h4>${items.join('')}`:'';
    const row=(type,key,name,sub)=>`<a href="#" data-type="${type}" data-key="${key}"><span>${esc(name)}</span><span class="muted">${esc(sub)}</span></a>`;
    box.innerHTML=group('Tỉnh / thành',r.prov.map(p=>row('prov',p.slug,p.title,MERGED[p.code]?'gồm '+MERGED[p.code]:'')))+
      group('Địa điểm',r.place.map(p=>row('place',p.slug,p.name,byCode[p.province]?.name||'')))+
      group('Danh mục',r.cat.map(([k,c])=>row('cat',k,c.name,'')))||'<p>Không tìm thấy kết quả. Thử từ khóa ngắn hơn.</p>';
    box.hidden=false;input.setAttribute('aria-expanded','true');idx=-1;
  },180)});
  input.addEventListener('keydown',e=>{const a=$$('a',box);
    if(e.key==='Escape')return close();
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!a.length)return;idx=(idx+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('on',i===idx));a[idx].scrollIntoView({block:'nearest'})}
    if(e.key==='Enter'){e.preventDefault();(a[idx]||a[0])?.click()}});
  box.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();close();input.value='';pick(a.dataset.type,a.dataset.key)});
  input.addEventListener('blur',()=>setTimeout(close,200));
}
