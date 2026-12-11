// DỮ LIỆU MẪU CHO BẢN DEMO — tọa độ xấp xỉ, mô tả chưa qua biên tập/kiểm chứng.
window.CATEGORIES = {
  food:{name:'Ăn uống',color:'#a64f3b',icon:'A'}, cafe:{name:'Cà phê',color:'#7a5237',icon:'C'},
  travel:{name:'Du lịch',color:'#2f6f73',icon:'D'}, stay:{name:'Lưu trú',color:'#5a5488',icon:'L'},
  culture:{name:'Văn hóa & lịch sử',color:'#94562f',icon:'V'}, nature:{name:'Thiên nhiên',color:'#3f6b3f',icon:'T'},
  fun:{name:'Vui chơi & giải trí',color:'#8a3d6b',icon:'G'}, shop:{name:'Mua sắm',color:'#3d5a80',icon:'M'},
  other:{name:'Khác',color:'#555b56',icon:'K'}
};
window.REGIONS = {
  north:{name:'Miền Bắc',en:'Northern Vietnam',codes:['01','04','08','11','12','14','15','19','20','22','24','25','31','33','37']},
  central:{name:'Miền Trung',en:'Central Vietnam',codes:['38','40','42','44','46','48','51','52','56','66','68']},
  south:{name:'Miền Nam',en:'Southern Vietnam',codes:['75','79','80','82','86','91','92','96']}
};
// Sắp xếp theo Nghị quyết 202/2025/QH15 (cần đối chiếu văn bản gốc trước khi xuất bản).
window.MERGED = {'08':'Hà Giang, Tuyên Quang','15':'Yên Bái, Lào Cai','19':'Bắc Kạn, Thái Nguyên','25':'Hòa Bình, Vĩnh Phúc, Phú Thọ','24':'Bắc Giang, Bắc Ninh','33':'Thái Bình, Hưng Yên','31':'Hải Dương, Hải Phòng','37':'Hà Nam, Nam Định, Ninh Bình','44':'Quảng Bình, Quảng Trị','48':'Quảng Nam, Đà Nẵng','51':'Kon Tum, Quảng Ngãi','52':'Bình Định, Gia Lai','56':'Ninh Thuận, Khánh Hòa','68':'Đắk Nông, Bình Thuận, Lâm Đồng','66':'Phú Yên, Đắk Lắk','79':'Bà Rịa – Vũng Tàu, Bình Dương, TP. Hồ Chí Minh','75':'Bình Phước, Đồng Nai','80':'Long An, Tây Ninh','92':'Sóc Trăng, Hậu Giang, Cần Thơ','86':'Bến Tre, Trà Vinh, Vĩnh Long','82':'Tiền Giang, Đồng Tháp','96':'Bạc Liêu, Cà Mau','91':'Kiên Giang, An Giang'};
// Nâng lên thành phố trực thuộc Trung ương trong năm 2026 (ngày hiệu lực).
window.UPGRADED = {'75':'30/04/2026','22':'01/09/2026','24':'20/09/2026'};

// [slug, tên, danh mục, vĩ độ, kinh độ, mô tả, thẻ]
window.SEED_PLACES = [
 ['ho-hoan-kiem','Hồ Hoàn Kiếm','travel',21.0287,105.8524,'Hồ nước giữa trung tâm Hà Nội, gắn với truyền thuyết trả gươm và Tháp Rùa.','đi bộ,biểu tượng'],
 ['van-mieu','Văn Miếu – Quốc Tử Giám','culture',21.0293,105.8355,'Quần thể thờ Khổng Tử và trường học cấp cao của nhiều triều đại, nổi bật với bia Tiến sĩ.','di tích,kiến trúc'],
 ['ca-phe-giang','Cà phê Giảng','cafe',21.0337,105.8545,'Quán cà phê trong phố cổ, được biết đến với món cà phê trứng.','cà phê trứng,phố cổ'],
 ['cho-dong-xuan','Chợ Đồng Xuân','shop',21.0379,105.8498,'Khu chợ lâu đời ở phía bắc phố cổ Hà Nội.','chợ,phố cổ'],
 ['metropole-ha-noi','Khách sạn Metropole Hà Nội','stay',21.0256,105.8559,'Khách sạn mang kiến trúc thời Pháp thuộc ở trung tâm Hà Nội.','kiến trúc Pháp'],
 ['vinh-ha-long','Vịnh Hạ Long','nature',20.95,107.07,'Vịnh biển với hàng nghìn đảo đá vôi, di sản thiên nhiên thế giới.','di sản UNESCO,biển'],
 ['cat-ba','Đảo Cát Bà','nature',20.7975,106.99,'Đảo lớn có vườn quốc gia, rừng trên núi đá vôi và các bãi tắm.','đảo,rừng'],
 ['den-hung','Đền Hùng','culture',21.367,105.323,'Khu di tích thờ các Vua Hùng trên núi Nghĩa Lĩnh.','tín ngưỡng,di tích'],
 ['chua-dau','Chùa Dâu','culture',21.0345,106.0436,'Ngôi chùa cổ vùng Kinh Bắc, trung tâm Phật giáo từ rất sớm.','chùa cổ'],
 ['mu-cang-chai','Ruộng bậc thang Mù Cang Chải','nature',21.852,104.089,'Cảnh quan ruộng bậc thang vùng núi cao, đổi màu theo mùa vụ.','miền núi,mùa lúa'],
 ['lung-cu','Cột cờ Lũng Cú','travel',23.3636,105.3163,'Cột cờ trên đỉnh núi ở vùng cực Bắc.','cực Bắc,miền núi'],
 ['ban-gioc','Thác Bản Giốc','nature',22.8535,106.7225,'Thác nước nhiều tầng trên sông Quây Sơn, vùng biên giới Cao Bằng.','thác nước'],
 ['trang-an','Quần thể Tràng An','nature',20.2526,105.9165,'Núi đá vôi, hang động và sông nước, thường được tham quan bằng thuyền.','di sản UNESCO,thuyền'],
 ['thanh-nha-ho','Thành nhà Hồ','culture',20.0781,105.6047,'Thành đá xây cuối thế kỷ 14, di sản văn hóa thế giới.','di sản UNESCO,thành cổ'],
 ['lang-sen','Làng Sen – Kim Liên','culture',18.6746,105.5686,'Khu di tích gắn với tuổi thơ Chủ tịch Hồ Chí Minh.','di tích'],
 ['phong-nha','Động Phong Nha','nature',17.5826,106.2832,'Hang động đá vôi trong vùng Phong Nha – Kẻ Bàng.','di sản UNESCO,hang động'],
 ['dai-noi-hue','Đại Nội Huế','culture',16.4698,107.5776,'Hoàng thành của triều Nguyễn bên sông Hương.','di sản UNESCO,cố đô'],
 ['cho-dong-ba','Chợ Đông Ba','food',16.4725,107.5886,'Chợ lớn ở Huế, nơi có nhiều hàng ăn và đặc sản địa phương.','chợ,đặc sản'],
 ['hoi-an','Phố cổ Hội An','travel',15.8772,108.328,'Đô thị cổ bên sông Thu Bồn với nhà gỗ, hội quán và Chùa Cầu.','di sản UNESCO,phố cổ'],
 ['my-son','Thánh địa Mỹ Sơn','culture',15.764,108.124,'Quần thể đền tháp Chăm Pa trong thung lũng.','di sản UNESCO,Chăm Pa'],
 ['son-tra','Bán đảo Sơn Trà','nature',16.118,108.275,'Bán đảo rừng núi nhìn ra biển Đà Nẵng.','rừng,biển'],
 ['cho-con','Chợ Cồn','food',16.068,108.2145,'Chợ ở trung tâm Đà Nẵng với khu ẩm thực bình dân.','chợ,ẩm thực'],
 ['ganh-da-dia','Gành Đá Đĩa','nature',13.354,109.2935,'Ghềnh đá bazan dạng cột xếp lớp sát biển.','địa chất,biển'],
 ['eo-gio','Eo Gió','travel',13.8878,109.2925,'Eo biển với vách đá và lối đi bộ ven bờ gần Quy Nhơn.','biển,ngắm cảnh'],
 ['bien-ho','Biển Hồ T’Nưng','nature',14.0505,108.001,'Hồ trên miệng núi lửa cổ ở Pleiku.','hồ,cao nguyên'],
 ['thap-ba','Tháp Bà Ponagar','culture',12.2654,109.1955,'Cụm đền tháp Chăm bên cửa sông Cái, Nha Trang.','Chăm Pa'],
 ['ho-xuan-huong','Hồ Xuân Hương','fun',11.9418,108.445,'Hồ ở trung tâm Đà Lạt, không gian đi dạo và đạp xe.','đi dạo,Đà Lạt'],
 ['doi-cat-mui-ne','Đồi cát Mũi Né','travel',10.9495,108.2965,'Đồi cát ven biển có màu sắc thay đổi theo ánh nắng.','đồi cát,biển'],
 ['cat-tien','Vườn quốc gia Cát Tiên','nature',11.4235,107.4285,'Rừng nhiệt đới và đất ngập nước, nơi bảo tồn nhiều loài động vật.','rừng,bảo tồn'],
 ['cho-ben-thanh','Chợ Bến Thành','shop',10.7725,106.698,'Khu chợ có tháp đồng hồ ở trung tâm TP. Hồ Chí Minh.','chợ,biểu tượng'],
 ['dinh-doc-lap','Dinh Độc Lập','culture',10.777,106.6953,'Công trình lịch sử gắn với sự kiện ngày 30/4/1975.','lịch sử,kiến trúc'],
 ['continental-saigon','Khách sạn Continental Saigon','stay',10.7766,106.7031,'Khách sạn lâu đời cạnh Nhà hát Thành phố.','kiến trúc Pháp'],
 ['nui-ba-den','Núi Bà Đen','travel',11.382,106.171,'Ngọn núi nổi bật giữa đồng bằng Tây Ninh, điểm hành hương.','núi,hành hương'],
 ['tra-su','Rừng tràm Trà Sư','nature',10.583,105.058,'Rừng tràm ngập nước, nhiều loài chim, tham quan bằng xuồng.','đất ngập nước'],
 ['cai-rang','Chợ nổi Cái Răng','food',10.0033,105.7466,'Chợ họp trên sông vào buổi sớm, mua bán nông sản và đồ ăn.','chợ nổi,miền Tây'],
 ['sa-dec','Làng hoa Sa Đéc','travel',10.3105,105.742,'Vùng trồng hoa kiểng ven sông Tiền.','làng nghề,hoa'],
 ['dat-mui','Đất Mũi Cà Mau','nature',8.6225,104.7215,'Vùng rừng ngập mặn ở cực Nam đất liền.','cực Nam,rừng ngập mặn']
];
window.HIDDEN_GEMS = ['ganh-da-dia','bien-ho','chua-dau','tra-su'];
window.RECENT = ['sa-dec','eo-gio','chua-dau','thanh-nha-ho'];
window.SEED_COLLECTIONS = [
 {slug:'di-san-mien-trung',name:'Di sản miền Trung',desc:'Cố đô, phố cổ và đền tháp dọc dải đất miền Trung.',by:'Biên tập demo',places:['thanh-nha-ho','phong-nha','dai-noi-hue','hoi-an','my-son']},
 {slug:'mot-ngay-ha-noi',name:'Một ngày ở Hà Nội',desc:'Dạo hồ, uống cà phê trứng, ghé chợ phố cổ.',by:'Biên tập demo',places:['ho-hoan-kiem','ca-phe-giang','cho-dong-xuan','van-mieu']},
 {slug:'phuong-nam-song-nuoc',name:'Phương Nam sông nước',desc:'Chợ nổi, rừng tràm, làng hoa và Đất Mũi.',by:'Biên tập demo',places:['cai-rang','tra-su','sa-dec','dat-mui']}
];

// Bổ sung để mỗi tỉnh/thành đều có điểm đến. Theo mã tỉnh: [tên, danh mục, vĩ độ, kinh độ, mô tả]
window.PROVINCE_PLACES = {
'04':[['Hang Pác Bó','culture',22.975,106.045,'Di tích gắn với thời gian Chủ tịch Hồ Chí Minh trở về nước năm 1941.'],['Động Ngườm Ngao','nature',22.846,106.707,'Hang đá vôi với nhiều nhũ đá, gần thác Bản Giốc.']],
'08':[['Đèo Mã Pí Lèng','travel',23.240,105.410,'Cung đèo trên cao nguyên đá, nhìn xuống sông Nho Quế.'],['Phố cổ Đồng Văn','travel',23.278,105.362,'Khu phố nhà trình tường giữa cao nguyên đá.'],['Khu di tích Tân Trào','culture',21.775,105.470,'Căn cứ cách mạng quan trọng năm 1945.']],
'11':[['Đồi A1','culture',21.383,103.018,'Di tích chiến trường Điện Biên Phủ năm 1954.'],['Hầm Đờ Cát','culture',21.388,103.010,'Sở chỉ huy của tướng De Castries tại Điện Biên Phủ.'],['Hồ Pá Khoang','nature',21.430,103.105,'Hồ nước giữa rừng núi phía đông thung lũng Mường Thanh.']],
'12':[['Cao nguyên Sìn Hồ','nature',22.362,103.245,'Cao nguyên mát lạnh với chợ phiên vùng cao.'],['Đỉnh Pu Ta Leng','nature',22.435,103.575,'Một trong những đỉnh núi cao của Việt Nam, dành cho leo núi.'],['Bản Sin Suối Hồ','travel',22.490,103.460,'Bản người Mông làm du lịch cộng đồng.']],
'14':[['Cao nguyên Mộc Châu','travel',20.846,104.640,'Đồi chè, mùa hoa mận và khí hậu ôn hòa.'],['Nhà tù Sơn La','culture',21.327,103.912,'Di tích nhà tù thời Pháp thuộc.'],['Tà Xùa','nature',21.285,104.445,'Sống núi nổi tiếng với cảnh săn mây.']],
'15':[['Thị trấn Sa Pa','travel',22.336,103.844,'Phố núi, ruộng bậc thang và bản làng vùng cao.'],['Đỉnh Fansipan','nature',22.303,103.790,'Đỉnh núi cao nhất Việt Nam, 3.143 m.'],['Hồ Thác Bà','nature',21.750,105.000,'Hồ nhân tạo với hàng nghìn đảo nhỏ.']],
'19':[['Hồ Ba Bể','nature',22.410,105.620,'Hồ nước ngọt giữa núi đá vôi và rừng nguyên sinh.'],['Hồ Núi Cốc','fun',21.580,105.700,'Hồ du lịch gắn với huyền thoại nàng Công, chàng Cốc.'],['ATK Định Hóa','culture',21.830,105.560,'An toàn khu trong kháng chiến chống Pháp.'],['Đồi chè Tân Cương','travel',21.550,105.750,'Vùng chè nổi tiếng của Thái Nguyên.']],
'20':[['Động Tam Thanh','nature',21.855,106.752,'Hang động có chùa Tam Thanh, gần tượng đá nàng Tô Thị.'],['Ải Chi Lăng','culture',21.650,106.580,'Cửa ải gắn với chiến thắng năm 1427.'],['Núi Mẫu Sơn','travel',21.850,106.960,'Đỉnh núi lạnh, có thể có băng giá vào mùa đông.']],
'22':[['Khu di tích Yên Tử','culture',21.160,106.712,'Non thiêng gắn với thiền phái Trúc Lâm.'],['Đảo Cô Tô','travel',20.975,107.765,'Quần đảo có bãi tắm nước trong ngoài khơi vịnh Bắc Bộ.']],
'24':[['Đền Đô','culture',21.108,105.960,'Đền thờ các vua triều Lý.'],['Chùa Vĩnh Nghiêm','culture',21.215,106.335,'Chùa cổ lưu giữ mộc bản kinh Phật.']],
'25':[['Tam Đảo','travel',21.459,105.645,'Thị trấn nghỉ mát trên núi, thường có sương mù.'],['Mai Châu','travel',20.662,105.080,'Thung lũng với bản người Thái và nhà sàn.']],
'31':[['Bãi biển Đồ Sơn','travel',20.715,106.785,'Bán đảo nghỉ mát gần trung tâm Hải Phòng.'],['Côn Sơn – Kiếp Bạc','culture',21.140,106.390,'Quần thể di tích gắn với Nguyễn Trãi và Trần Hưng Đạo.']],
'33':[['Phố Hiến','culture',20.655,106.055,'Đô thị thương cảng xưa với nhiều đình, đền, chùa.'],['Chùa Keo','culture',20.445,106.285,'Chùa cổ có gác chuông gỗ độc đáo.'],['Làng Nôm','travel',20.990,106.075,'Làng cổ Bắc Bộ với cầu đá và giếng làng.']],
'37':[['Chùa Bái Đính','culture',20.275,105.866,'Quần thể chùa lớn trên sườn núi.'],['Đền Trần','culture',20.455,106.175,'Đền thờ các vua Trần, nổi tiếng với lễ khai ấn.'],['Chùa Tam Chúc','culture',20.548,105.800,'Quần thể chùa bên hồ và núi đá vôi.']],
'38':[['Biển Sầm Sơn','travel',19.742,105.900,'Bãi biển nghỉ mát quen thuộc ở Bắc Trung Bộ.'],['Pù Luông','nature',20.455,105.230,'Khu bảo tồn với ruộng bậc thang và guồng nước.']],
'40':[['Biển Cửa Lò','travel',18.810,105.718,'Bãi biển dài gần thành phố Vinh cũ.'],['Vườn quốc gia Pù Mát','nature',18.980,104.750,'Rừng lớn phía tây Nghệ An.']],
'42':[['Khu di tích Nguyễn Du','culture',18.660,105.765,'Nơi lưu niệm đại thi hào, tác giả Truyện Kiều.'],['Ngã ba Đồng Lộc','culture',18.400,105.735,'Di tích tưởng niệm mười nữ thanh niên xung phong.'],['Biển Thiên Cầm','travel',18.275,106.095,'Bãi biển cong hình cây đàn.']],
'44':[['Thành cổ Quảng Trị','culture',16.754,107.188,'Di tích tưởng niệm trận chiến năm 1972.'],['Địa đạo Vịnh Mốc','culture',17.075,107.108,'Hệ thống làng hầm thời chiến.'],['Cầu Hiền Lương','culture',17.004,107.052,'Cây cầu bên vĩ tuyến 17, chứng tích chia cắt đất nước.']],
'46':[['Chùa Thiên Mụ','culture',16.453,107.545,'Ngôi chùa bên sông Hương với tháp Phước Duyên.'],['Lăng Tự Đức','culture',16.433,107.566,'Lăng vua triều Nguyễn giữa hồ và rừng thông.']],
'51':[['Đảo Lý Sơn','nature',15.380,109.118,'Đảo núi lửa, quê hương của tỏi và lễ khao lề thế lính Hoàng Sa.'],['Biển Sa Huỳnh','travel',14.665,109.065,'Bờ biển và ruộng muối, gắn với văn hóa Sa Huỳnh.'],['Măng Đen','travel',14.605,108.290,'Cao nguyên rừng thông, khí hậu mát.'],['Nhà thờ gỗ Kon Tum','culture',14.351,108.010,'Nhà thờ bằng gỗ kết hợp kiến trúc Roman và nhà sàn.']],
'52':[['Tháp Bánh Ít','culture',13.862,109.120,'Cụm tháp Chăm trên đồi.']],
'56':[['Vịnh Nha Trang','travel',12.225,109.240,'Vịnh biển với nhiều đảo, lặn ngắm san hô.'],['Vịnh Vĩnh Hy','nature',11.725,109.190,'Vịnh nhỏ cạnh vườn quốc gia Núi Chúa.']],
'66':[['Buôn Đôn','travel',12.900,107.785,'Vùng văn hóa Tây Nguyên bên sông Sêrêpốk.'],['Mũi Điện','nature',12.870,109.455,'Mũi đất có hải đăng, đón bình minh sớm.'],['Bảo tàng Thế giới Cà phê','cafe',12.697,108.065,'Không gian về văn hóa cà phê ở Buôn Ma Thuột.']],
'68':[['Hồ Tà Đùng','nature',11.870,107.975,'Hồ thủy điện với nhiều đảo nhỏ.']],
'75':[['Hồ Trị An','nature',11.120,107.030,'Hồ lớn trên sông Đồng Nai.'],['Núi Bà Rá','travel',11.822,106.995,'Ngọn núi cao ở khu vực Phước Long.']],
'79':[['Địa đạo Củ Chi','culture',11.142,106.462,'Hệ thống địa đạo thời chiến.'],['Bãi biển Vũng Tàu','travel',10.346,107.090,'Bãi tắm gần trung tâm đô thị phía đông nam.']],
'80':[['Tòa Thánh Cao Đài','culture',11.303,106.133,'Trung tâm của đạo Cao Đài với kiến trúc nhiều màu sắc.'],['Làng nổi Tân Lập','nature',10.690,105.975,'Đường đi xuyên rừng tràm vùng Đồng Tháp Mười.']],
'82':[['Vườn quốc gia Tràm Chim','nature',10.705,105.520,'Đất ngập nước, nơi sếu đầu đỏ từng về nhiều.'],['Cù lao Thới Sơn','travel',10.343,106.345,'Cù lao trên sông Tiền với vườn trái cây.']],
'86':[['Cù lao An Bình','travel',10.285,105.975,'Miệt vườn, kênh rạch và nhà cổ.'],['Ao Bà Om','nature',9.918,106.303,'Ao vuông bao quanh bởi cây cổ thụ, gắn với văn hóa Khmer.'],['Cồn Phụng','fun',10.330,106.350,'Cồn trên sông Tiền, đi xuồng và thăm làng nghề dừa.']],
'91':[['Đảo Phú Quốc','travel',10.220,103.980,'Đảo lớn nhất Việt Nam với nhiều bãi biển.'],['Miếu Bà Chúa Xứ Núi Sam','culture',10.681,105.078,'Điểm hành hương lớn ở Châu Đốc.'],['Hà Tiên','travel',10.383,104.488,'Đô thị ven biển có núi, đầm và hang động.']],
'92':[['Bến Ninh Kiều','travel',10.033,105.787,'Bến sông biểu tượng của Cần Thơ.'],['Chùa Dơi','culture',9.587,105.972,'Chùa Khmer có đàn dơi trú ngụ.']],
'96':[['Nhà Công tử Bạc Liêu','culture',9.285,105.724,'Biệt thự kiểu Pháp gắn với giai thoại Công tử Bạc Liêu.'],['Vườn quốc gia U Minh Hạ','nature',9.250,104.935,'Rừng tràm trên đất than bùn.']]
};
window.SPECIALTIES = {
'01':'Phở, Bún chả, Cốm làng Vòng','04':'Vịt quay 7 vị, Bánh cuốn, Hạt dẻ Trùng Khánh','08':'Thắng cố, Cam sành, Bánh tam giác mạch','11':'Xôi nếp nương, Gạo tám Điện Biên, Gà đen','12':'Cá bống vùi gio, Xôi tím, Lợn cắp nách','14':'Sữa Mộc Châu, Chè Mộc Châu, Cá nướng pa pỉnh tộp','15':'Thắng cố Bắc Hà, Cá hồi Sa Pa, Cốm Tú Lệ','19':'Chè Tân Cương, Miến dong Bắc Kạn','20':'Vịt quay, Phở chua, Na Chi Lăng','22':'Chả mực Hạ Long, Sá sùng','24':'Bánh phu thê, Vải thiều Lục Ngạn, Mì Chũ','25':'Thịt chua Thanh Sơn, Cơm lam, Su su Tam Đảo','31':'Bánh đa cua, Nem cua bể, Bánh đậu xanh','33':'Nhãn lồng, Bánh cáy','37':'Cơm cháy, Thịt dê, Phở Nam Định','38':'Nem chua, Chả tôm','40':'Cháo lươn, Cam Vinh','42':'Kẹo cu đơ, Bưởi Phúc Trạch','44':'Cháo canh, Khoai deo, Bún hến Mai Xá','46':'Bún bò Huế, Cơm hến, Bánh bèo','48':'Mì Quảng, Cao lầu, Bánh tráng cuốn thịt heo','51':'Tỏi Lý Sơn, Cá bống sông Trà, Gỏi lá','52':'Phở khô, Bánh xèo tôm nhảy, Nem chợ Huyện','56':'Bún chả cá, Nem Ninh Hòa, Yến sào, Nho','66':'Cà phê Buôn Ma Thuột, Cá ngừ đại dương','68':'Bánh tráng nướng, Lẩu thả, Bơ','75':'Bưởi Tân Triều, Hạt điều','79':'Cơm tấm, Hủ tiếu, Bánh khọt','80':'Bánh tráng phơi sương, Muối tôm','82':'Hủ tiếu Mỹ Tho, Nem Lai Vung, Xoài Cao Lãnh','86':'Kẹo dừa, Bún nước lèo, Bưởi Năm Roi','91':'Bún cá, Mắm Châu Đốc, Nước mắm Phú Quốc','92':'Bánh pía, Cá lóc nướng trui','96':'Cua Cà Mau, Ba khía, Bún bò cay'
};
