// Các màn hình + router (hash).
const main=$('#main');
let live=[];                       // các bản đồ đang mở, để hủy khi đổi trang
const mini=(el,o)=>{const m=miniMap(el,o);if(m)live.push(m)};
const footer=()=>`<footer><div class="wrap"><b>VietMap — bản demo.</b> Khám phá Việt Nam, từ bản đồ đến từng địa điểm.<br>Địa điểm, mô tả và bộ sưu tập là dữ liệu mẫu; hình ảnh là hình vẽ minh họa. Ranh giới: Vietnamese Provinces Database v5.2.0 (MIT), dựng từ bản đồ tham chiếu đơn vị hành chính của NXB Tài nguyên – Môi trường và Bản đồ Việt Nam, đã giản lược. Nước láng giềng: Natural Earth.<br><a href="#/about">Giới thiệu</a> · <a href="#/admin">Quản trị (demo)</a></div></footer>`;
const page=h=>{main.innerHTML=h+footer()};
const go=h=>{location.hash===h?render():location.hash=h};
const pickResult=(t,k)=>{if(t==='prov')go('#/p/'+k);else if(t==='place')go('#/place/'+k);else{mapState.cats=[k];mapState.prov=mapState.place=null;go('#/')}};
const notFound=()=>page(`<div class="wrap"><div class="empty" style="margin-top:48px"><h2>Không tìm thấy nội dung</h2><a class="btn primary" href="#/">Về bản đồ</a></div></div>`);

function home(){
  const all=places(), by=s=>s.map(placeBy).filter(Boolean), cities=PROVINCES.filter(p=>p.type==='city').length;
  const recent=submissions().filter(s=>s.status==='approved').slice(-4).reverse();
  page(`<div class="wrap">
  <div class="hero"><div><div class="eyebrow">${PROVINCES.length} tỉnh thành · ${cities} thành phố · ${PROVINCES.length-cities} tỉnh</div>
    <h1>Vietnam, waiting to be discovered.</h1><p class="muted">Khám phá những vùng đất, món ăn và địa điểm thú vị trên khắp Việt Nam.</p>
    ${searchBox('q')}<div class="actions"><a class="btn primary" href="#/">Mở bản đồ</a><a class="btn outline" href="#/provinces">Khám phá tỉnh thành</a></div></div>
    <figure>${art('Phong cảnh Việt Nam','nature')}</figure></div>
  <section class="block"><div class="head"><h2>Điểm đến nổi bật</h2><a href="#/">Xem trên bản đồ →</a></div><div class="grid">${by(['hoi-an','vinh-ha-long','dai-noi-hue','trang-an']).map(p=>`<a class="card" href="#/place/${p.slug}">${art(p.name,p.cat)}<h3>${esc(p.name)}</h3><p class="mono">${esc(regionName(p))}</p><p>${esc(p.desc)}</p></a>`).join('')}</div></section>
  <section class="block"><h2>Khám phá theo vùng</h2><p class="muted">Vùng là nhóm biên tập nội dung, không phải đơn vị hành chính.</p><div class="regions">${Object.values(REGIONS).map(r=>`<div class="region"><h3>${r.name}</h3><div class="eyebrow">${r.en}</div>${r.codes.map(c=>`<a href="#/p/${byCode[c].slug}">${byCode[c].name}</a>`).join('')}</div>`).join('')}</div></section>
  <section class="block"><h2>Danh mục</h2><div class="chips">${Object.entries(CATEGORIES).map(([k,c])=>`<button class="chip" data-cat="${k}"><span class="dot" style="background:${c.color}"></span>${c.name} <span class="muted">${all.filter(p=>p.cat===k).length}</span></button>`).join('')}</div></section>
  <section class="block"><h2>Góc ít người biết</h2><div class="grid">${by(HIDDEN_GEMS).map(placeCard).join('')}</div></section>
  <section class="block"><h2>Mới được thêm</h2><div class="grid">${(recent.length?recent:by(RECENT)).map(placeCard).join('')}</div></section>
  <section class="block"><div class="head"><h2>Bộ sưu tập</h2><a href="#/collections">Tất cả →</a></div><div class="grid three">${SEED_COLLECTIONS.map(colCard).join('')}</div></section></div>`);
  wireSearch('q',pickResult);
  $$('[data-cat]',main).forEach(b=>b.onclick=()=>pickResult('cat',b.dataset.cat));
}

function mapPage(){
  main.innerHTML=`<div class="mapview"><aside class="panel" data-sheet="half" aria-label="Thông tin tỉnh thành và địa điểm">
    <div class="sheetbar"><button class="btn secondary sm" id="sheet">Đổi cỡ bảng</button></div>
    <h1 class="logo">Viet<em>Map</em></h1>
    ${searchBox('mq')}<div class="chips scroll" role="group" aria-label="Lọc danh mục">${Object.entries(CATEGORIES).map(([k,c])=>`<button class="chip" data-k="${k}" aria-pressed="${mapState.cats.includes(k)}"><span class="dot" style="background:${c.color}"></span>${c.name}</button>`).join('')}</div>
    <div id="detail"></div></aside>
    <div class="canvaswrap"><div id="map" aria-label="Bản đồ Việt Nam. Có thể dùng danh sách bên cạnh thay cho bản đồ."></div>
    <button class="info" id="info" aria-label="Giới thiệu VietMap" aria-haspopup="dialog">i</button>
    <details class="layers"><summary>Lớp & chú giải</summary>
      <label><input type="checkbox" id="l-line" checked> Ranh giới hành chính</label>
      <label><input type="checkbox" id="l-place" ${mapState.placesOn?'checked':''}> Địa điểm</label>
      <label><input type="checkbox" id="l-isl" ${mapState.labelsOn?'checked':''}> Nhãn Hoàng Sa, Trường Sa</label>
      ${Object.values(CATEGORIES).map(c=>`<div><span class="dot" style="background:${c.color}"></span> ${c.icon} · ${c.name}</div>`).join('')}
    </details>
    <div class="tools"><button class="btn" id="fit">Toàn Việt Nam</button><button class="btn" id="me">Vị trí của tôi</button></div></div>
    <dialog id="about-box" aria-labelledby="about-title">
      <button class="info close" data-close aria-label="Đóng">×</button>
      <div class="eyebrow">Giới thiệu</div><h2 id="about-title">VietMap</h2>
      <p>Bản đồ số Việt Nam để khám phá tỉnh thành, danh lam thắng cảnh, di tích, đặc sản và những địa điểm do cộng đồng đóng góp.</p>
      <p class="muted"><i>Khám phá Việt Nam, từ bản đồ đến từng địa điểm.</i></p>
      <ul><li><b>Rê chuột</b> vào tỉnh/thành để xem thông tin ở khung bên trái.</li><li><b>Nhấp</b> để ghim và phóng to tỉnh đó.</li><li>Trên điện thoại, <b>chạm</b> vào tỉnh/thành.</li></ul>
      <div class="chips"><a class="chip" href="#/explore">Khám phá</a><a class="chip" href="#/provinces">Tỉnh thành</a><a class="chip" href="#/collections">Bộ sưu tập</a><a class="chip" href="#/contribute">Đóng góp địa điểm</a><a class="chip" href="#/saved">Đã lưu</a><a class="chip" href="#/about">Nguồn dữ liệu</a></div>
      <p class="muted small">34 tỉnh/thành (9 thành phố, 25 tỉnh). Địa điểm và đặc sản là dữ liệu mẫu, chưa kiểm chứng.</p>
    </dialog></div>`;
  const box=$('#about-box');
  $('#info').onclick=()=>box.showModal();
  box.onclick=e=>{if(e.target===box||e.target.closest('[data-close]'))box.close()};
  let preview=null,hoverTimer;
  let map=null,markers=[],tip;
  const panel=$('.panel'),detail=$('#detail');
  const visible=()=>places().filter(p=>(!mapState.cats.length||mapState.cats.includes(p.cat))&&(!mapState.prov||p.province===mapState.prov));
  const persist=()=>store.set('map',mapState);
  const rows=a=>`<ul class="rows">${a.map(p=>`<li><button data-place="${p.slug}"><span class="dot" style="background:${CATEGORIES[p.cat].color}"></span><span><b>${esc(p.name)}</b><br><span class="muted">${esc(p.desc||CATEGORIES[p.cat].name)}</span></span></button></li>`).join('')}</ul>`;
  const GROUPS=[['Danh lam thắng cảnh',['nature','travel','fun']],['Di tích & văn hóa',['culture']],['Ăn uống & cà phê',['food','cafe']],['Mua sắm, lưu trú & khác',['shop','stay','other']]];
  function provinceInfo(pv,pinned){
    const list=places().filter(p=>p.province===pv.code&&(!mapState.cats.length||mapState.cats.includes(p.cat)));
    const groups=GROUPS.map(([t,cats])=>{const a=list.filter(p=>cats.includes(p.cat));return a.length?`<h3 class="grp">${t}</h3>${rows(a)}`:''}).join('');
    const food=!mapState.cats.length||mapState.cats.includes('food')?SPECIALTIES[pv.code]:'';
    return `${pinned?'<button class="btn ghost sm" data-clear>← Toàn quốc</button>':'<p class="hint">Nhấp vào tỉnh để ghim thông tin</p>'}
      <div class="eyebrow">${pv.type==='city'?'Thành phố trực thuộc Trung ương':'Tỉnh'}</div><h2>${esc(pv.name)}</h2>
      <p class="muted small">${pv.area.toLocaleString('vi-VN')} km² · ${MERGED[pv.code]?'Hợp nhất từ '+MERGED[pv.code]:'Không sáp nhập năm 2025'}</p>
      ${groups||'<div class="empty">Chưa có địa điểm khớp bộ lọc.</div>'}
      ${food?`<h3 class="grp">Đặc sản</h3><div class="chips">${food.split(', ').map(f=>`<span class="chip static">${esc(f)}</span>`).join('')}</div>`:''}
      <p><a class="btn primary" href="#/p/${pv.slug}">Xem trang tỉnh thành</a></p>`;
  }
  function show(){
    const pl=mapState.place&&placeBy(mapState.place), pv=byCode[mapState.prov||preview];
    if(pl)detail.innerHTML=`<button class="btn ghost sm" data-back>← Quay lại</button>${art(pl.name,pl.cat)}<div class="eyebrow">${CATEGORIES[pl.cat].name}</div><h3>${esc(pl.name)}</h3><p class="muted">${esc(regionName(pl))}</p><p>${esc(pl.desc)}</p><a class="btn primary" href="#/place/${pl.slug}">Xem chi tiết</a>`;
    else if(pv)detail.innerHTML=provinceInfo(pv,!!mapState.prov);
    else detail.innerHTML=`<p class="hint">${matchMedia('(hover:none)').matches?'Chạm':'Rê chuột'} vào một tỉnh/thành trên bản đồ để xem danh lam thắng cảnh, di tích và đặc sản.</p><label for="psel">Hoặc chọn tỉnh / thành</label><select id="psel"><option value="">— Toàn quốc —</option>${[...PROVINCES].sort((a,b)=>a.name.localeCompare(b.name,'vi')).map(p=>`<option value="${p.code}">${p.title}</option>`).join('')}</select>
      ${mapState.cats.length?`<h3 class="grp">Địa điểm đang lọc</h3>${rows(places().filter(p=>mapState.cats.includes(p.cat)))}`:''}`;
    $('#psel')&&($('#psel').onchange=e=>selectProv(e.target.value||null));
    highlight();draw();
  }
  function highlight(){if(!map?.getLayer('selline'))return;const code=mapState.prov||preview;map.removeFeatureState({source:'vn'});if(code)map.setFeatureState({source:'vn',id:Number(code)},{sel:true});map.setFilter('selline',['==',['get','code'],code||''])}
  function selectProv(code,move=true){clearTimeout(hoverTimer);preview=null;mapState.prov=code;mapState.place=null;persist();highlight();
    if(map&&move)map.fitBounds(code?bounds(byCode[code]):VN_VIEW,{padding:viewPad(30),duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:500});
    panel.dataset.sheet=code?'half':panel.dataset.sheet;show()}
  function selectPlace(slug){const p=placeBy(slug);if(!p)return;mapState.place=slug;persist();panel.dataset.sheet='half';panel.scrollTop=0;
    map?.easeTo({center:[p.lng,p.lat],zoom:Math.max(map.getZoom(),8),duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:400});show()}
  // Gom cụm theo khoảng cách màn hình (đủ cho demo; bản thật dùng cluster của nguồn dữ liệu/vector tiles).
  function draw(){
    if(!map)return;markers.forEach(m=>m.remove());markers=[];
    if(!mapState.placesOn)return;
    const groups=[];
    const code=mapState.prov||preview;
    // Toàn cảnh để trống cho dễ nhìn; hiện điểm của tỉnh đang xem, khi lọc danh mục, hoặc khi phóng gần.
    for(const p of places().filter(p=>(!mapState.cats.length||mapState.cats.includes(p.cat))&&(p.slug===mapState.place||(code?p.province===code:mapState.cats.length||map.getZoom()>=7)))){const pt=map.project([p.lng,p.lat]);const g=p.slug!==mapState.place&&groups.find(g=>!g.sel&&Math.hypot(g.x-pt.x,g.y-pt.y)<38);g?g.items.push(p):groups.push({x:pt.x,y:pt.y,items:[p],sel:p.slug===mapState.place})}
    for(const g of groups){const b=document.createElement('button'),p=g.items[0];
      if(g.items.length>1){b.className='cluster';b.textContent=g.items.length;b.setAttribute('aria-label',`Cụm ${g.items.length} địa điểm, phóng to`);b.onclick=e=>{e.stopPropagation();const bb=new maplibregl.LngLatBounds();g.items.forEach(i=>bb.extend([i.lng,i.lat]));map.fitBounds(bb,{padding:80,maxZoom:13})}}
      else{b.className='pin'+(g.sel?' sel':'');b.style.background=CATEGORIES[p.cat].color;b.textContent=CATEGORIES[p.cat].icon;b.setAttribute('aria-label',p.name);b.title=p.name;b.onclick=e=>{e.stopPropagation();selectPlace(p.slug)}}
      markers.push(new maplibregl.Marker({element:b}).setLngLat([p.lng,p.lat]).addTo(map))}
  }
  detail.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.place)selectPlace(t.dataset.place);if('back'in t.dataset){mapState.place=null;persist();show()}if('clear'in t.dataset)selectProv(null)});
  $$('[data-k]',panel).forEach(b=>b.onclick=()=>{const k=b.dataset.k,i=mapState.cats.indexOf(k);i<0?mapState.cats.push(k):mapState.cats.splice(i,1);b.setAttribute('aria-pressed',i<0);mapState.place=null;persist();show()});
  $('#sheet').onclick=()=>{const o=['collapsed','half','expanded'];panel.dataset.sheet=o[(o.indexOf(panel.dataset.sheet)+1)%3]};
  wireSearch('mq',(t,k)=>{if(t==='prov')selectProv(bySlug[k].code);else if(t==='place'){mapState.prov=null;highlight();selectPlace(k)}else{mapState.cats=[k];$$('[data-k]',panel).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));mapState.place=null;persist();show()}});
  if(!hasMap()){$('.canvaswrap').innerHTML='<div class="empty" style="margin:24px">Không tải được bản đồ (thiết bị không hỗ trợ WebGL hoặc mất mạng). Bạn vẫn tra cứu được bằng danh sách.</div>';show();return}
  map=makeMap('map',mapState.center?{bounds:undefined,center:mapState.center,zoom:mapState.zoom}:{fitBoundsOptions:{padding:viewPad(16)}});live.push(map);
  map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
  if(innerWidth<768)$('.maplibregl-ctrl-bottom-right').style.display='none';
  const labels=[[112.2,16.5,'Quần đảo Hoàng Sa<br>(Đà Nẵng)',1],[114.3,10,'Quần đảo Trường Sa<br>(Khánh Hòa)',1],[112,13.3,'Biển Đông',0]].map(([x,y,h,isl])=>{const d=document.createElement('div');d.className='sealabel';d.innerHTML=h;return{isl,m:new maplibregl.Marker({element:d}).setLngLat([x,y]).addTo(map)}});
  const applyLabels=()=>labels.forEach(l=>l.isl&&(l.m.getElement().style.display=mapState.labelsOn?'':'none'));applyLabels();
  tip=document.createElement('div');tip.className='maptip';tip.hidden=true;$('.canvaswrap').append(tip);
  let hov=null;const unhover=()=>{clearTimeout(hoverTimer);if(hov!==null)map.setFeatureState({source:'vn',id:hov},{hover:false});hov=null;tip.hidden=true};
  map.on('mousemove','fill',e=>{const f=e.features[0];if(f.id!==hov){unhover();hov=f.id;map.setFeatureState({source:'vn',id:hov},{hover:true});
      clearTimeout(hoverTimer);const c=f.properties.code;
      // Chờ một nhịp để lướt ngang qua tỉnh khác không làm đổi bảng.
      hoverTimer=setTimeout(()=>{if(mapState.prov||mapState.place||preview===c||innerWidth<768)return;preview=c;panel.scrollTop=0;show()},160)}const p=byCode[f.properties.code];if(matchMedia('(hover:none)').matches)return;tip.textContent=`${p.title} · ${Math.round(p.area).toLocaleString('vi-VN')} km²`;tip.hidden=false;tip.style.left=e.point.x+12+'px';tip.style.top=e.point.y+12+'px'});
  map.on('mouseleave','fill',unhover);
  map.on('click','fill',e=>selectProv(e.features[0].properties.code));
  map.on('load',()=>{highlight();const p=mapState.prov;if(p&&!mapState.center)map.fitBounds(bounds(byCode[p]),{padding:viewPad(30),duration:0});draw()});
  map.on('moveend',()=>{mapState.center=map.getCenter().toArray();mapState.zoom=map.getZoom();persist();draw()});
  $('#fit').onclick=()=>selectProv(null);
  map.on('error',e=>console.warn(e.error?.message));
  $('#me').onclick=()=>{if(!navigator.geolocation)return toast('Trình duyệt không hỗ trợ định vị');navigator.geolocation.getCurrentPosition(p=>{const ll=[p.coords.longitude,p.coords.latitude];const d=document.createElement('span');d.className='dot';d.style.cssText='width:16px;height:16px;background:#2d5f7c;border:3px solid #fff';new maplibregl.Marker({element:d}).setLngLat(ll).addTo(map);map.easeTo({center:ll,zoom:10})},()=>toast('Chưa được cấp quyền vị trí'),{timeout:8000})};
  $('#l-line').onchange=e=>['line','selline'].forEach(l=>map.getLayer(l)&&map.setLayoutProperty(l,'visibility',e.target.checked?'visible':'none'));
  $('#l-place').onchange=e=>{mapState.placesOn=e.target.checked;persist();draw()};
  $('#l-isl').onchange=e=>{mapState.labelsOn=e.target.checked;persist();applyLabels()};
  show();
}

function provinces(){
  page(`<div class="wrap"><section class="block"><h1>Tỉnh thành</h1><div class="chips" role="group" aria-label="Lọc loại đơn vị">${[['','Tất cả'],['city','Thành phố'],['province','Tỉnh']].map(([k,n],i)=>`<button class="chip" data-t="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div id="pl" style="margin-top:24px"></div></section></div>`);
  const draw=t=>{$('#pl').innerHTML=`<div class="grid">${PROVINCES.filter(p=>!t||p.type===t).map(p=>`<a class="card" href="#/p/${p.slug}">${art(p.name,'nature',false)}<h3>${p.title}</h3><p>${places().filter(x=>x.province===p.code).length} địa điểm mẫu</p></a>`).join('')}</div>`};
  draw('');$$('[data-t]',main).forEach(b=>b.onclick=()=>{$$('[data-t]',main).forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.t)});
}

function province(slug){
  const p=bySlug[slug];if(!p)return notFound();
  const list=places().filter(x=>x.province===p.code);
  const group=(t,cats)=>{const a=list.filter(x=>cats.includes(x.cat));return a.length?`<section class="block"><h2>${t}</h2><div class="grid three">${a.map(placeCard).join('')}</div></section>`:''};
  page(`<div class="wrap"><div class="crumb"><a href="#/explore">Khám phá</a> / <a href="#/provinces">Tỉnh thành</a> / ${p.name}</div>
  <div class="two"><div>${art(p.name,'nature')}<h1 style="margin-top:20px">${p.title}</h1><div class="note">Phần giới thiệu có biên tập và nguồn tham khảo lịch sử, văn hóa sẽ được bổ sung. Bản demo không tự viết nội dung chưa kiểm chứng.</div>
  ${group('Ăn uống & cà phê',['food','cafe'])}${group('Thiên nhiên & điểm đến',['nature','travel','fun'])}${group('Văn hóa & lịch sử',['culture'])}${group('Lưu trú & mua sắm',['stay','shop','other'])}
  <section class="block"><h2>Đặc sản</h2><div class="chips">${(SPECIALTIES[p.code]||'').split(', ').map(f=>`<span class="chip static">${esc(f)}</span>`).join('')}</div></section>
  ${list.length?'':'<div class="empty">Chưa có địa điểm mẫu tại đây. <a href="#/contribute">Đóng góp ngay</a></div>'}
  <section class="block"><h2>Cùng ${REGIONS[p.region].name.toLowerCase()}</h2><div class="chips">${PROVINCES.filter(x=>x.region===p.region&&x!==p).map(x=>`<a class="chip" href="#/p/${x.slug}">${x.name}</a>`).join('')}</div></section></div>
  <aside class="side"><div class="mini" id="mini"></div><dl><dt>Loại</dt><dd>${p.type==='city'?'Thành phố trực thuộc Trung ương':'Tỉnh'}</dd><dt>Mã</dt><dd class="mono">${p.code}</dd><dt>Diện tích</dt><dd>${p.area.toLocaleString('vi-VN')} km²</dd><dt>Hợp nhất từ</dt><dd>${MERGED[p.code]||'Không sáp nhập năm 2025'}</dd>${UPGRADED[p.code]?`<dt>Lên thành phố</dt><dd>${UPGRADED[p.code]}</dd>`:''}</dl><p class="muted" style="font-size:12.5px">Nguồn diện tích: Vietnamese Provinces Database v5.2.0 (20/09/2026). Dân số, trung tâm hành chính: chờ nguồn xác minh.</p><button class="btn primary" id="full">Mở trên bản đồ lớn</button></aside></div></div>`);
  mini($('#mini'),{prov:p,list});
  $('#full').onclick=()=>{Object.assign(mapState,{prov:p.code,place:null,center:null,cats:[]});go('#/')};
}

function place(slug){
  const p=placeBy(slug);if(!p)return notFound();
  const pv=byCode[p.province], isSaved=()=>saved().includes(slug);
  const gmaps=`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;
  const related=places().filter(x=>x.slug!==slug&&(x.province===p.province||x.cat===p.cat)).sort((a,b)=>km(p.lat,p.lng,a.lat,a.lng)-km(p.lat,p.lng,b.lat,b.lng)).slice(0,3);
  page(`<div class="wrap"><div class="crumb"><a href="#/explore">Khám phá</a> / ${pv?`<a href="#/p/${pv.slug}">${pv.name}</a> / `:''}${esc(p.name)}</div>
  <div class="eyebrow">${CATEGORIES[p.cat].name}</div><h1>${esc(p.name)}</h1><p><span class="badge pending">${p.sample?'Dữ liệu mẫu · chưa xác minh':'Cộng đồng · đã duyệt (demo)'}</span></p>
  <div class="two"><div>${art(p.name,p.cat)}<p style="margin-top:20px">${esc(p.desc||'Chưa có mô tả.')}</p><div class="chips">${(p.tags||[]).filter(Boolean).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div>
  <h3 style="margin-top:28px">Nguồn và cập nhật</h3><dl><dt>Nguồn</dt><dd>${esc(p.source)}</dd><dt>Người đóng góp</dt><dd>${esc(p.by)}</dd><dt>Cập nhật</dt><dd>${esc(p.updated)}</dd><dt>Giờ mở cửa, giá</dt><dd>Chưa được cung cấp</dd></dl></div>
  <aside class="side"><div class="mini" id="mini"></div><dl><dt>Khu vực</dt><dd>${esc(regionName(p))}</dd>${p.address?`<dt>Địa chỉ</dt><dd>${esc(p.address)}</dd>`:''}<dt>Tọa độ</dt><dd class="mono">${p.lat.toFixed(4)}, ${p.lng.toFixed(4)} (xấp xỉ)</dd></dl>
  <div class="actions"><button class="btn primary" id="save" aria-pressed="${isSaved()}">${isSaved()?'Đã lưu':'Lưu địa điểm'}</button><button class="btn secondary" id="share">Chia sẻ</button><a class="btn outline" href="${gmaps}" target="_blank" rel="noopener">Mở Google Maps</a><button class="btn ghost" id="onmap">Xem trên VietMap</button></div>
  <label for="addcol">Thêm vào bộ sưu tập của tôi</label><select id="addcol"><option value="">Chọn…</option>${store.get('cols',[]).map(c=>`<option value="${c.slug}">${esc(c.name)}</option>`).join('')}<option value="+new">+ Tạo ở mục Bộ sưu tập</option></select>
  <details style="margin-top:14px"><summary>Báo thông tin sai</summary><form id="report"><label for="why">Vấn đề</label><select id="why"><option>Sai vị trí</option><option>Đã đóng cửa</option><option>Thông tin không đúng</option><option>Nội dung không phù hợp</option></select><button class="btn danger sm" style="margin-top:10px">Gửi báo cáo</button></form></details></aside></div>
  <section class="block"><h2>Gần đó & tương tự</h2><div class="grid three">${related.map(placeCard).join('')}</div></section></div>`);
  mini($('#mini'),{list:[p]});
  $('#save').onclick=e=>{const on=toggleSaved(slug);e.target.textContent=on?'Đã lưu':'Lưu địa điểm';e.target.setAttribute('aria-pressed',on)};
  $('#share').onclick=async()=>{const text=`${p.name} — ${p.lat}, ${p.lng}\n${gmaps}`;try{await navigator.clipboard.writeText(text);toast('Đã sao chép thông tin địa điểm')}catch{toast('Không sao chép được. Tọa độ: '+p.lat+', '+p.lng)}};
  $('#onmap').onclick=()=>{Object.assign(mapState,{prov:null,place:slug,center:[p.lng,p.lat],zoom:10,cats:[]});go('#/')};
  $('#addcol').onchange=e=>{const v=e.target.value;if(v==='+new')return go('#/collections');const cs=store.get('cols',[]),c=cs.find(c=>c.slug===v);if(!c)return;if(!c.places.includes(slug))c.places.push(slug);store.set('cols',cs);toast('Đã thêm vào '+c.name)};
  $('#report').onsubmit=e=>{e.preventDefault();store.set('reports',[...store.get('reports',[]),{slug,why:$('#why').value,at:new Date().toLocaleString('vi-VN')}]);toast('Đã ghi nhận báo cáo (lưu trên máy này)')};
}

const colCard=c=>{const f=placeBy(c.places[0]);return `<a class="card" href="#/collection/${c.slug}">${art(c.name,f?.cat||'travel')}<h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><p class="mono">${c.places.length} địa điểm · ${esc(c.by)} · ${c.mine?'riêng tư':'công khai'}</p></a>`};
function collectionsPage(){
  page(`<div class="wrap"><section class="block"><h1>Bộ sưu tập</h1><div class="grid three">${collections().map(colCard).join('')}</div></section>
  <form id="nc" class="sheetform"><h2>Tạo bộ sưu tập</h2><label for="cn">Tên</label><input id="cn" type="text" maxlength="60" required><label for="cd">Mô tả ngắn</label><input id="cd" type="text" maxlength="140"><button class="btn primary" style="margin-top:14px">Tạo</button></form></div>`);
  $('#nc').onsubmit=e=>{e.preventDefault();const name=$('#cn').value.trim();if(!name)return;const c={slug:'c'+Date.now(),name,desc:$('#cd').value.trim(),by:'Bạn',mine:true,places:[]};store.set('cols',[...store.get('cols',[]),c]);go('#/collection/'+c.slug)};
}
function collection(slug){
  const c=collections().find(c=>c.slug===slug);if(!c)return notFound();
  const list=c.places.map(placeBy).filter(Boolean);
  page(`<div class="wrap"><div class="crumb"><a href="#/collections">Bộ sưu tập</a> / ${esc(c.name)}</div><h1>${esc(c.name)}</h1><p class="muted">${esc(c.desc)} · ${esc(c.by)}</p>
  ${c.mine?'<button class="btn danger sm" id="del">Xóa bộ sưu tập</button>':''}
  ${list.length?`<div class="mini" id="mini" style="height:320px;margin-top:20px"></div><div class="grid three">${list.map((p,i)=>`<div>${placeCard(p)}${c.mine?`<div class="actions">${i?`<button class="btn ghost sm" data-up="${p.slug}">↑ Lên</button>`:''}<button class="btn ghost sm" data-rm="${p.slug}">Bỏ khỏi bộ</button></div>`:''}</div>`).join('')}</div>`:'<div class="empty" style="margin-top:20px">Chưa có địa điểm. Mở một địa điểm rồi chọn “Thêm vào bộ sưu tập”.<br><a href="#/">Tìm địa điểm</a></div>'}</div>`);
  list.length&&mini($('#mini'),{list});
  const edit=fn=>{const cs=store.get('cols',[]),x=cs.find(y=>y.slug===slug);fn(x,cs);store.set('cols',cs);render()};
  $$('[data-rm]',main).forEach(b=>b.onclick=()=>edit(x=>x.places=x.places.filter(s=>s!==b.dataset.rm)));
  $$('[data-up]',main).forEach(b=>b.onclick=()=>edit(x=>{const i=x.places.indexOf(b.dataset.up);[x.places[i-1],x.places[i]]=[x.places[i],x.places[i-1]]}));
  let armed=false;$('#del')&&($('#del').onclick=e=>{if(!armed){armed=true;e.target.textContent='Bấm lần nữa để xóa';return}store.set('cols',store.get('cols',[]).filter(y=>y.slug!==slug));go('#/collections')});
}

/* ---------- Đóng góp ---------- */
function parseSource(raw){
  const s=raw.trim();
  const ll=(a,b,note)=>{const lat=+a,lng=+b;return Math.abs(lat)<=90&&Math.abs(lng)<=180?{lat,lng,note}:{error:'Tọa độ ngoài phạm vi hợp lệ.'}};
  let m=s.match(/^(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)$/);if(m)return ll(m[1],m[2],'Tọa độ nhập trực tiếp');
  let u;try{u=new URL(s)}catch{return{error:'Hãy dán link Google Maps đầy đủ (https://…) hoặc tọa độ dạng 16.4698, 107.5776.'}}
  if(u.protocol!=='https:')return{error:'Chỉ chấp nhận link https.'};
  const h=u.hostname;
  if(h==='maps.app.goo.gl'||(h==='goo.gl'&&u.pathname.startsWith('/maps')))return{error:'Link rút gọn cần máy chủ mở an toàn — bản demo chưa có. Hãy mở link trong trình duyệt rồi dán URL đầy đủ.'};
  if(!/^(www\.|maps\.)?google\.(com|com\.vn)$/.test(h)||!(h.startsWith('maps.')||u.pathname.startsWith('/maps')))return{error:'Tên miền không được phép. Chỉ nhận link Google Maps.'};
  let name='';const n=u.pathname.match(/\/place\/([^/]+)/);if(n)try{name=decodeURIComponent(n[1].replace(/\+/g,' '))}catch{}
  const pid=u.searchParams.get('query_place_id')||(u.searchParams.get('q')||'').match(/^place_id:(.+)/)?.[1];
  m=s.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);let note='Tọa độ của địa điểm trong link';
  if(!m){m=(u.searchParams.get('q')||u.searchParams.get('query')||u.searchParams.get('ll')||u.searchParams.get('destination')||'').match(/^(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)$/);note='Tọa độ trong tham số link'}
  if(!m){m=u.pathname.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);note='Tọa độ tâm khung nhìn — có thể lệch, hãy kiểm tra'}
  if(!m)return{error:(pid?'Link chỉ có Place ID; cần Places API ở máy chủ. ':'Không tìm thấy tọa độ trong link. ')+'Bạn có thể nhập thủ công.',name};
  const r=ll(m[1],m[2],note);return{...r,name,pid,url:s};
}
function contribute(){
  let d={}, step=0;
  const steps=['Nguồn','Xem trước','Thông tin','Kiểm tra & gửi'];
  const shell=body=>{live.forEach(m=>m.remove());live=[];page(`<div class="wrap"><section class="block"><form class="sheetform" novalidate><h1>Thêm địa điểm</h1><ol class="steps">${steps.map((s,i)=>`<li class="${i<=step?'on':''}" ${i===step?'aria-current="step"':''}>${i+1}. ${s}</li>`).join('')}</ol>${body}</form></section></div>`);$('form',main).onsubmit=e=>{e.preventDefault();$('[data-next]',main)?.click()}};
  const dups=()=>places().concat(submissions().filter(s=>s.status==='pending')).filter(p=>(d.lat!=null&&km(d.lat,d.lng,p.lat,p.lng)<0.15)||(d.name&&norm(d.name)===norm(p.name)&&d.lat!=null&&km(d.lat,d.lng,p.lat,p.lng)<5));
  const dupNote=()=>{const x=dups();return x.length?`<div class="note warn"><b>Có thể trùng:</b> ${x.map(p=>esc(p.name)).join(', ')}. Hệ thống không tự gộp; người duyệt sẽ kiểm tra.</div>`:''};
  function s1(){step=0;shell(`<label for="src">Link Google Maps hoặc tọa độ</label><input id="src" type="text" value="${esc(d.raw||'')}" aria-describedby="srcerr" placeholder="https://www.google.com/maps/place/… hoặc 16.4698, 107.5776"><p class="err" id="srcerr" role="alert"></p><p class="muted">Trên Google Maps: chọn địa điểm → sao chép URL trên thanh địa chỉ. Link chỉ được phân tích ngay trong trình duyệt, không gửi đi đâu.</p><div class="actions"><button class="btn primary" type="button" data-next>Phân tích</button><button class="btn ghost" type="button" id="manual">Nhập thủ công</button></div>`);
    $('[data-next]').onclick=()=>{const raw=$('#src').value,r=parseSource(raw);if(r.error){$('#srcerr').textContent=r.error;d={raw,name:r.name};return}const pv=provinceAt(r.lat,r.lng);if(!pv){$('#srcerr').textContent='Vị trí này không nằm trong lãnh thổ Việt Nam theo dữ liệu ranh giới.';return}d={raw,lat:r.lat,lng:r.lng,name:r.name||'',note:r.note,province:pv.code,type:r.url?'google_maps':'gps',url:r.url};s2()};
    $('#manual').onclick=()=>{d={type:'manual',name:d.name||''};s3()};}
  function s2(){step=1;shell(`<h3>${esc(d.name||'Chưa nhận diện được tên')}</h3><div class="mini" id="mini"></div><dl><dt>Khu vực</dt><dd>${byCode[d.province].title}</dd><dt>Tọa độ</dt><dd class="mono">${d.lat}, ${d.lng}</dd><dt>Nhận diện</dt><dd>${d.note}</dd><dt>Địa chỉ</dt><dd>Link không chứa địa chỉ — bạn có thể bổ sung</dd></dl>${dupNote()}<div class="actions"><button class="btn primary" type="button" data-next>Đúng, tiếp tục</button><button class="btn ghost" type="button" id="back">Quay lại</button></div>`);
    mini($('#mini'),{prov:byCode[d.province],list:[{...d,cat:'other'}]});$('[data-next]').onclick=s3;$('#back').onclick=s1;}
  function s3(){step=2;shell(`<label for="n">Tên địa điểm *</label><input id="n" type="text" maxlength="90" value="${esc(d.name||'')}"><p class="err" data-e="n"></p>
    <label for="c">Danh mục *</label><select id="c"><option value="">Chọn…</option>${Object.entries(CATEGORIES).map(([k,c])=>`<option value="${k}" ${d.cat===k?'selected':''}>${c.name}</option>`).join('')}</select><p class="err" data-e="c"></p>
    <label for="co">Tọa độ ${d.lat==null?'*':''}</label><input id="co" type="text" value="${d.lat!=null?d.lat+', '+d.lng:''}" placeholder="vĩ độ, kinh độ"><p class="err" data-e="co"></p>
    <label for="a">Địa chỉ</label><input id="a" type="text" value="${esc(d.address||'')}">
    <label for="ds">Mô tả</label><textarea id="ds" rows="3" maxlength="500">${esc(d.desc||'')}</textarea>
    <label for="tg">Đặc điểm (cách nhau bằng dấu phẩy)</label><input id="tg" type="text" value="${esc((d.tags||[]).join(', '))}">
    <label><input type="checkbox" id="ok" ${d.ok?'checked':''}> Tôi xác nhận thông tin do tôi cung cấp hoặc tôi có quyền chia sẻ *</label><p class="err" data-e="ok"></p>
    <div class="actions"><button class="btn primary" type="button" data-next>Xem lại</button><button class="btn ghost" type="button" id="back">Quay lại</button></div>`);
    $('#back').onclick=s1;
    $('[data-next]').onclick=()=>{$$('[data-e]').forEach(x=>x.textContent='');const err=(k,m)=>{$(`[data-e=${k}]`).textContent=m;return false};let good=true;
      Object.assign(d,{name:$('#n').value.trim(),cat:$('#c').value,address:$('#a').value.trim(),desc:$('#ds').value.trim(),tags:$('#tg').value.split(',').map(x=>x.trim()).filter(Boolean),ok:$('#ok').checked});
      if(!d.name)good=err('n','Nhập tên địa điểm.');if(!d.cat)good=err('c','Chọn một danh mục.');
      const r=parseSource($('#co').value),pv=!r.error&&provinceAt(r.lat,r.lng);
      if(!pv)good=err('co','Nhập tọa độ trong Việt Nam, ví dụ 16.4698, 107.5776.');else Object.assign(d,{lat:r.lat,lng:r.lng,province:pv.code});
      if(!d.ok)good=err('ok','Cần xác nhận nguồn đóng góp.');good?s4():$('.err:not(:empty)')?.scrollIntoView({block:'center'})};}
  function s4(){step=3;shell(`<dl><dt>Tên</dt><dd>${esc(d.name)}</dd><dt>Danh mục</dt><dd>${CATEGORIES[d.cat].name}</dd><dt>Khu vực</dt><dd>${byCode[d.province].title}</dd><dt>Tọa độ</dt><dd class="mono">${d.lat}, ${d.lng}</dd><dt>Địa chỉ</dt><dd>${esc(d.address||'—')}</dd><dt>Mô tả</dt><dd>${esc(d.desc||'—')}</dd><dt>Đặc điểm</dt><dd>${esc(d.tags.join(', ')||'—')}</dd></dl>${dupNote()}<div class="note">Quy tắc cộng đồng: thông tin trung thực, không quảng cáo trá hình, không đăng thông tin cá nhân của người khác.</div><div class="actions"><button class="btn primary" type="button" data-next>Gửi đóng góp</button><button class="btn ghost" type="button" id="back">Sửa</button></div>`);
    $('#back').onclick=s3;
    $('[data-next]').onclick=()=>{const id='VM-'+Date.now().toString(36).toUpperCase();store.set('subs',[...submissions(),{...d,id,slug:id.toLowerCase(),status:'pending',duplicate:dups().length>0,by:'Bạn',source:{google_maps:'Link Google Maps',gps:'Tọa độ GPS',manual:'Nhập thủ công'}[d.type],updated:new Date().toLocaleDateString('vi-VN'),raw:undefined}]);
      page(`<div class="wrap"><div class="empty" style="margin-top:48px"><h2>Đã gửi đóng góp</h2><p class="mono">${id}</p><p>Trạng thái: <span class="badge pending">Chờ duyệt</span></p><div class="actions" style="justify-content:center"><a class="btn primary" href="#/profile">Xem lịch sử</a><a class="btn outline" href="#/admin">Duyệt thử (quản trị demo)</a></div></div></div>`)}}
  s1();
}

const STATUS={pending:'Chờ duyệt',approved:'Đã duyệt',rejected:'Từ chối',needs_correction:'Cần bổ sung'};
function mine(){
  const list=saved().map(placeBy).filter(Boolean), subs=submissions().slice().reverse();
  page(`<div class="wrap"><section class="block"><h1>Của tôi</h1><div class="note">Bản demo chưa có đăng nhập: dữ liệu chỉ lưu trong trình duyệt này.</div></section>
  <section class="block"><h2>Địa điểm đã lưu</h2>${list.length?`<div class="grid">${list.map(placeCard).join('')}</div>`:'<div class="empty">Chưa lưu địa điểm nào. <a href="#/">Mở bản đồ</a></div>'}</section>
  <section class="block"><h2>Lịch sử đóng góp</h2>${subs.length?`<div class="tablewrap"><table><tr><th>Mã</th><th>Tên</th><th>Trạng thái</th><th>Ghi chú</th></tr>${subs.map(s=>`<tr><td class="mono">${s.id}</td><td>${s.status==='approved'?`<a href="#/place/${s.slug}">${esc(s.name)}</a>`:esc(s.name)}</td><td><span class="badge ${s.status}">${STATUS[s.status]}</span></td><td>${esc(s.reason||'')}</td></tr>`).join('')}</table></div>`:'<div class="empty">Chưa có đóng góp. <a href="#/contribute">Thêm địa điểm</a></div>'}</section>
  <section class="block"><h2>Bộ sưu tập của tôi</h2>${store.get('cols',[]).length?`<div class="grid three">${store.get('cols',[]).map(colCard).join('')}</div>`:'<div class="empty"><a href="#/collections">Tạo bộ sưu tập đầu tiên</a></div>'}</section></div>`);
}
function admin(){
  const subs=submissions(), reports=store.get('reports',[]), logs=store.get('audit',[]);
  const n=s=>subs.filter(x=>x.status===s).length;
  page(`<div class="wrap"><section class="block"><h1>Kiểm duyệt</h1><div class="note warn">Màn hình mô phỏng, không có phân quyền. Bản thật phải kiểm tra vai trò ở máy chủ.</div>
  <div class="stats"><div><b>${places().length}</b>Địa điểm đang hiển thị</div><div><b>${n('pending')}</b>Chờ duyệt</div><div><b>${reports.length}</b>Báo cáo</div><div><b>${n('rejected')}</b>Bị từ chối</div></div>
  <h2>Hàng chờ</h2>${subs.length?`<div class="tablewrap"><table><tr><th>Địa điểm</th><th>Danh mục · khu vực</th><th>Trạng thái</th><th>Hành động</th></tr>${subs.map(s=>`<tr><td><b>${esc(s.name)}</b><br><span class="mono">${s.lat}, ${s.lng}</span><br><span class="muted">${esc(s.source)}${s.duplicate?' · ⚠ có thể trùng':''}</span></td><td>${CATEGORIES[s.cat].name}<br>${byCode[s.province].name}</td><td><span class="badge ${s.status}">${STATUS[s.status]}</span></td><td>${s.status==='pending'?`<label class="skip" for="r-${s.id}">Lý do</label><input id="r-${s.id}" type="text" placeholder="Lý do (bắt buộc khi từ chối/yêu cầu sửa)"><div class="actions"><button class="btn primary sm" data-id="${s.id}" data-a="approved">Duyệt</button><button class="btn secondary sm" data-id="${s.id}" data-a="needs_correction">Yêu cầu sửa</button><button class="btn danger sm" data-id="${s.id}" data-a="rejected">Từ chối</button></div>`:esc(s.reason||'—')}</td></tr>`).join('')}</table></div>`:'<div class="empty">Hàng chờ trống. <a href="#/contribute">Gửi thử một đóng góp</a></div>'}
  <h2 style="margin-top:32px">Nhật ký</h2>${logs.length||reports.length?`<ul>${logs.map(l=>`<li class="mono">${esc(l)}</li>`).join('')}${reports.map(r=>`<li class="mono">${esc(r.at)} · báo cáo ${esc(r.slug)}: ${esc(r.why)}</li>`).join('')}</ul>`:'<p class="muted">Chưa có hoạt động.</p>'}</section></div>`);
  $$('[data-a]',main).forEach(b=>b.onclick=()=>{const a=b.dataset.a,reason=$('#r-'+b.dataset.id).value.trim();if(a!=='approved'&&!reason){toast('Nhập lý do trước');$('#r-'+b.dataset.id).focus();return}
    const all=submissions(),s=all.find(x=>x.id===b.dataset.id);s.status=a;s.reason=reason;store.set('subs',all);store.set('audit',[`${new Date().toLocaleString('vi-VN')} · ${STATUS[a]} · ${s.id}`,...store.get('audit',[])]);toast(STATUS[a]);render()});
}
function about(){
  page(`<div class="wrap" style="max-width:760px"><section class="block"><h1>Về VietMap</h1><p>VietMap là bản đồ số tương tác về Việt Nam, kết hợp dữ liệu địa lý với địa điểm do cộng đồng đóng góp.</p><h2>Minh bạch dữ liệu</h2><dl><dt>Ranh giới</dt><dd>Vietnamese Provinces Database v5.2.0, nghị quyết mới nhất 388/NQ-UBTVQH16, tạo ngày 20/09/2026. Đã giản lược để tải nhanh; không dùng cho mục đích pháp lý, đo đạc.</dd><dt>Hoàng Sa, Trường Sa</dt><dd>Thuộc TP. Đà Nẵng và tỉnh Khánh Hòa trong dữ liệu hành chính trên. Tư liệu lịch sử, pháp lý cần được biên tập kèm nguồn.</dd><dt>Địa điểm</dt><dd>Dữ liệu mẫu, tọa độ xấp xỉ.</dd><dt>Quyền riêng tư</dt><dd>Vị trí chỉ được hỏi khi bạn bấm nút và không được lưu.</dd></dl></section></div>`);
}

function render(){
  live.forEach(m=>m.remove());live=[];
  const [,r='',arg]=(location.hash||'#/').split('/');
  const routes={'':mapPage,map:mapPage,explore:home,provinces,p:province,place,collections:collectionsPage,collection,contribute,saved:mine,profile:mine,admin,about};
  (routes[r]||notFound)(arg);
  const nav={'':'map',explore:'home',p:'provinces',collection:'collections'}[r]??r;
  document.body.classList.toggle('onmap',r===''||r==='map');
  $$('[data-nav]').forEach(a=>a.dataset.nav===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  scrollTo(0,0);
}
addEventListener('hashchange',render);
$('[data-skip]').onclick=e=>{e.preventDefault();$('#main').focus()};
render();
