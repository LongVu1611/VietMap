// Bản đồ MapLibre — style nội tuyến, không cần tile server.
// Chỉ giữ trong bộ nhớ: mở trang luôn bắt đầu từ toàn cảnh Việt Nam, quay lại trong phiên thì giữ vị trí cũ.
const mapState={center:null,zoom:null,prov:null,place:null,cats:[],labelsOn:true,placesOn:true};
const hasMap=()=>{try{return !!window.maplibregl&&!!document.createElement('canvas').getContext('webgl2')}catch{return false}};
// Điểm đại diện cho từng đảo, để quần đảo vẫn nhìn thấy khi thu nhỏ.
const islandDots={type:'FeatureCollection',features:PROVINCES.filter(p=>['48','56'].includes(p.code)).flatMap(p=>polys(p.geometry).filter(q=>q[0][0][0]>110.2).map(q=>({type:'Feature',properties:{},geometry:{type:'Point',coordinates:q[0][0]}})))};
const baseStyle=()=>({version:8,sources:{nb:{type:'geojson',data:NB_GEO},vn:{type:'geojson',data:VN_GEO},isl:{type:'geojson',data:islandDots}},layers:[
  {id:'sea',type:'background',paint:{'background-color':'#cfdcd9'}},
  {id:'nb',type:'fill',source:'nb',paint:{'fill-color':'#e4e1d8','fill-outline-color':'#c9c5b8'}},
  {id:'fill',type:'fill',source:'vn',paint:{'fill-color':['case',['boolean',['feature-state','sel'],false],'#b5c3b1',['boolean',['feature-state','hover'],false],'#d8dfcf','#f5f2ea']}},
  {id:'line',type:'line',source:'vn',paint:{'line-color':'#7d8a7a','line-width':['interpolate',['linear'],['zoom'],4,.6,9,1.4]}},
  {id:'selline',type:'line',source:'vn',filter:['==',['get','code'],''],paint:{'line-color':'#8f5230','line-width':2.5}},
  {id:'isl',type:'circle',source:'isl',paint:{'circle-radius':2,'circle-color':'#4f6451'}}
]});
const VN_VIEW=[[101.8,7.6],[116.2,23.6]];
function makeMap(el,opts={}){const m=new maplibregl.Map({container:el,style:baseStyle(),bounds:VN_VIEW,fitBoundsOptions:{padding:20},minZoom:3.5,maxZoom:13,dragRotate:false,pitchWithRotate:false,attributionControl:false,...opts});m.touchZoomRotate.disableRotation();return m}
function miniMap(el,{prov,list=[]}){
  if(!hasMap()){el.innerHTML='<p style="padding:16px">Thiết bị không hỗ trợ WebGL nên không hiển thị được bản đồ.</p>';return null}
  const m=makeMap(el,{interactive:false,bounds:prov?bounds(prov):VN_VIEW});
  m.on('load',()=>{if(prov){m.setFeatureState({source:'vn',id:Number(prov.code)},{sel:true});m.setFilter('selline',['==',['get','code'],prov.code])}
    list.forEach(p=>{const d=document.createElement('span');d.className='dot';d.style.cssText=`background:${CATEGORIES[p.cat].color};border:2px solid #fff;width:14px;height:14px`;new maplibregl.Marker({element:d}).setLngLat([p.lng,p.lat]).addTo(m)});
    if(!prov&&list.length){const b=new maplibregl.LngLatBounds();list.forEach(p=>b.extend([p.lng,p.lat]));m.fitBounds(b,{padding:36,maxZoom:list.length>1?11:6.5,duration:0})}});
  return m;
}
// Trên di động, chừa chỗ cho bảng trượt ở đáy khi căn khung nhìn.
const viewPad=n=>innerWidth<768?{top:n,left:n,right:n,bottom:Math.round((innerHeight-116)*.45)+n}:n;
