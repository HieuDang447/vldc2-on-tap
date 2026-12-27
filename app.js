(function(){
'use strict';
var $=function(s,el){return (el||document).querySelector(s)};
var main=$('#main'),nav=$('#nav');
var store={
  get:function(k,d){try{var v=localStorage.getItem('vldc2:'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set:function(k,v){try{localStorage.setItem('vldc2:'+k,JSON.stringify(v))}catch(e){}}
};
var L='ABCD';
var TABS=[['theory','Tóm tắt lý thuyết'],['mcq','Trắc nghiệm'],['essay','Tự luận lý thuyết'],['ex','Bài tập']];
var byId={};CH.forEach(function(c){byId[c.id]=c});

function math(el){
  if(window.renderMathInElement){
    try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}
  }
}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}

/* ---------- progress ---------- */
function mcqState(id){return store.get('mcq:'+id,{})}   // {n: 'A'..}
function doneState(id,kind){return store.get(kind+':'+id,{})}
function chProgress(c){
  var m=mcqState(c.id),mc=0,mt=c.mcq.length;
  c.mcq.forEach(function(q){if(m[q.n]!==undefined)mc++});
  var e=doneState(c.id,'essay'),x=doneState(c.id,'ex');
  var ec=c.essay.filter(function(q){return e[q.n]}).length;
  var xc=c.ex.filter(function(q){return x[q.n]}).length;
  var tot=mt+c.essay.length+c.ex.length,done=mc+ec+xc;
  return {mc:mc,mt:mt,ec:ec,et:c.essay.length,xc:xc,xt:c.ex.length,pct:tot?Math.round(100*done/tot):0};
}

/* ---------- nav ---------- */
function buildNav(cur){
  var h='<a href="#/" class="'+(cur==='home'?'on':'')+'">Trang chủ &amp; tiến độ</a>';
  CH.forEach(function(c){
    h+='<a href="#/'+c.id+'/theory" class="'+(cur===c.id?'on':'')+'">'+c.title+'<span class="pg">'+c.pages+' · '+chProgress(c).pct+'%</span></a>';
  });
  var dn=dueCards('all').length;
  h+='<a href="#/review" class="'+(cur==='review'?'on':'')+'">Tự kiểm tra tự luận<span class="pg">Nhớ chủ động + lặp lại ngắt quãng · '+dn+' câu đến hạn</span></a>';
  h+='<a href="#/errata" class="'+(cur==='errata'?'on':'')+'">Điểm cần kiểm tra lại</a>';
  nav.innerHTML=h;
}

/* ---------- views ---------- */
function home(){
  var h='<h1>Ôn tập Vật lí đại cương 2</h1><p class="lead">Tổng hợp từ tài liệu “Bộ Kĩ năng A+ VLĐC2” (CLB Hỗ trợ Học tập Bách khoa, bản in lần 2, 01/2026). Mỗi chương gồm: tóm tắt lý thuyết, trắc nghiệm, tự luận và bài tập có lời giải. Tiến độ được lưu ngay trong trình duyệt của bạn.</p><div class="grid">';
  var tm=0,tt=0;
  CH.forEach(function(c){
    var p=chProgress(c);tm+=p.mc;tt+=p.mt;
    h+='<a class="card home-card" href="#/'+c.id+'/theory"><b>'+c.title+'</b><div class="small">'+p.mt+' trắc nghiệm · '+p.et+' tự luận · '+p.xt+' bài tập</div><div class="bar"><i style="width:'+p.pct+'%"></i></div><div class="small">Hoàn thành '+p.pct+'%</div></a>';
  });
  h+='</div><a class="card home-card" href="#/review"><b>Tự kiểm tra tự luận</b><div class="small">Nhớ lại chủ động rồi đối chiếu từng ý, ôn lại theo lịch giãn dần. Hôm nay có '+dueCards('all').length+' câu đến hạn.</div></a><div class="card"><b>Mẹo ôn tập</b><ul><li>Làm trắc nghiệm trước, sau đó lọc “Làm sai” để ôn lại những câu hay nhầm.</li><li>Ở phần tự luận và bài tập, thử tự làm rồi mới mở lời giải, tick “Đã thuộc” khi nắm chắc.</li><li>Dùng ô tìm kiếm phía trên để tra nhanh công thức hoặc câu hỏi.</li></ul></div>';
  main.innerHTML=h;
}
function theory(c){
  var h='';
  c.theory.forEach(function(s){
    h+='<div class="card"><h3 style="margin-top:0">'+s.h+'</h3>';
    s.items.forEach(function(it){
      h+='<div class="formula">'+(it.t?'<b>'+it.t+'</b>':'')+it.f+'</div>';
    });
    h+='</div>';
  });
  return h;
}
function mcq(c){
  var st=mcqState(c.id),filter=store.get('mcqfilter','all');
  var right=0,done=0;
  c.mcq.forEach(function(q){if(st[q.n]!==undefined){done++;if(st[q.n]===q.a)right++}});
  var h='<div class="toolbar"><span class="score">Đã làm '+done+'/'+c.mcq.length+' · Đúng '+right+'</span>'+
    '<select id="flt"><option value="all">Tất cả</option><option value="todo">Chưa làm</option><option value="wrong">Làm sai</option></select>'+
    '<button class="btn" id="rst">Làm lại chương này</button></div>';
  c.mcq.forEach(function(q){
    var ch=st[q.n];
    if(filter==='todo'&&ch!==undefined)return;
    if(filter==='wrong'&&(ch===undefined||ch===q.a))return;
    h+='<div class="card q" id="q'+q.n+'"><div><span class="num">Câu '+q.n+'.</span> '+q.q+'</div>';
    if(q.fig)h+='<div class="small">Câu này có hình vẽ trong tài liệu gốc (trang '+q.fig+').</div>';
    h+='<div class="opts">';
    q.o.forEach(function(t,i){
      var l=L[i],cls='',dis='';
      if(ch!==undefined){dis=' disabled';if(l===q.a)cls=' ok';else if(l===ch)cls=' bad'}
      h+='<button class="opt'+cls+'"'+dis+' data-n="'+q.n+'" data-l="'+l+'"><b>'+l+'.</b><span>'+t+'</span></button>';
    });
    h+='</div>';
    if(ch!==undefined){
      if(q.e)h+='<div class="expl">'+q.e+'</div>';
      if(q.src&&q.src!==q.a)h+='<div class="flag">⚠ Đáp án in trong tài liệu gốc là <b>'+q.src+'</b>, nhưng theo mình đúng là <b>'+q.a+'</b>. '+(q.why||'')+' Nên hỏi lại giảng viên nếu đề thi ra câu này.</div>';
      else if(q.note)h+='<div class="flag">⚠ '+q.note+'</div>';
    }
    h+='</div>';
  });
  if(!c.mcq.length)h+='<p>Chương này không có câu trắc nghiệm.</p>';
  return h;
}
function list(c,kind){
  var items=c[kind],st=doneState(c.id,kind),h='';
  if(!items.length)return '<p>Chương này không có mục này.</p>';
  items.forEach(function(q){
    h+='<details class="card" id="'+kind+q.n+'"><summary><span><span class="num" style="color:var(--accent)">'+(kind==='ex'?'Bài tập ':'Câu ')+q.n+'.</span> '+q.q+'</span></summary><div class="ans">'+q.a+
      '<label class="tick"><input type="checkbox" data-k="'+kind+'" data-n="'+q.n+'"'+(st[q.n]?' checked':'')+'> Đã thuộc / đã làm được</label></div></details>';
  });
  return h;
}
function chapter(c,tab){
  var h='<h1>'+c.title+'</h1><div class="small">Tài liệu gốc '+c.pages+'</div><div class="tabs">';
  TABS.forEach(function(t){h+='<button data-t="'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+t[1]+'</button>'});
  h+='</div>';
  if(tab==='theory')h+=theory(c);
  else if(tab==='mcq')h+=mcq(c);
  else h+=list(c,tab);
  main.innerHTML=h;
  var f=$('#flt');if(f){f.value=store.get('mcqfilter','all');f.onchange=function(){store.set('mcqfilter',f.value);render()}}
  var rs=$('#rst');if(rs)rs.onclick=function(){if(confirm('Xoá kết quả trắc nghiệm của chương này?')){store.set('mcq:'+c.id,{});render()}};
  main.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){location.hash='#/'+c.id+'/'+b.dataset.t}});
  main.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){
    var s=mcqState(c.id);s[b.dataset.n]=b.dataset.l;store.set('mcq:'+c.id,s);
    var y=window.scrollY;render();window.scrollTo(0,y);
  }});
  main.querySelectorAll('input[data-k]').forEach(function(i){i.onchange=function(){
    var s=doneState(c.id,i.dataset.k);s[i.dataset.n]=i.checked;store.set(i.dataset.k+':'+c.id,s);buildNav(c.id);
  }});
}
/* ---------- tự kiểm tra tự luận (active recall + spaced repetition) ---------- */
var DAYS=[0,1,3,7,14,30];            // khoảng cách ôn theo hộp 0..5
var rv={chap:'all',queue:[],total:0,step:'ask',draft:'',ticks:{},done:0,started:false};
function srs(){return store.get('srs',{})}
function allCards(chap){
  var out=[];
  CH.forEach(function(c){
    if(chap!=='all'&&chap!==c.id)return;
    c.essay.forEach(function(q){out.push({key:c.id+':'+q.n,c:c,q:q})});
  });
  return out;
}
function dueCards(chap){
  var s=srs(),now=Date.now();
  return allCards(chap).filter(function(x){var v=s[x.key];return !v||v.due<=now});
}
function ptsOf(html){
  var d=document.createElement('div');d.innerHTML=html;
  var ul=d.querySelector('ul');
  var els=[].slice.call(ul?ul.children:d.children);
  return els.map(function(e){return e.innerHTML});
}
function headOf(html,i){
  var d=document.createElement('div');d.innerHTML=html;
  var b=d.querySelector('b,strong');
  var t=b&&d.firstChild===b?b.textContent.replace(/[:：]\s*$/,''):'';
  return t||('Ý '+(i+1));
}
function rate(card,grade){ // grade: 0 quên,1 khó,2 nhớ,3 dễ
  var s=srs(),v=s[card.key]||{box:0,due:0},b=v.box;
  if(grade===0)b=1;else if(grade===1)b=Math.max(1,b);else if(grade===2)b=Math.min(5,b+1);else b=Math.min(5,b+2);
  var days=grade===0?0:(grade===1?1:DAYS[b]||1);
  s[card.key]={box:b,due:Date.now()+days*864e5,last:Date.now()};
  store.set('srs',s);
}
function reviewView(){
  var s=srs(),h='<h1>Tự kiểm tra lý thuyết tự luận</h1>';
  if(!rv.started){
    var all=allCards(rv.chap),due=dueCards(rv.chap);
    var box=[0,0,0,0,0,0];
    all.forEach(function(x){box[(s[x.key]||{box:0}).box]++});
    h+='<p class="lead">Đọc đi đọc lại rất dễ tạo cảm giác “mình hiểu rồi”. Cách hiệu quả hơn là <b>tự nhớ lại</b> rồi mới đối chiếu, và ôn lại theo lịch giãn dần. Mục này làm đúng như vậy cho các câu tự luận trong tài liệu và phần đề luyện.</p>';
    h+='<div class="card"><b>Quy trình mỗi câu</b><ol><li><b>Nhớ lại:</b> đọc câu hỏi, tự nhẩm lại các ý chính (không cần viết công thức), chỉ nhìn khung gợi ý.</li><li><b>Đối chiếu:</b> bấm “Hiện đáp án”, tick từng ý mà bạn đã nhớ đúng.</li><li><b>Chấm điểm bản thân:</b> chọn Quên / Khó / Nhớ / Dễ. Câu bạn quên sẽ quay lại ngay trong buổi này, câu nhớ tốt sẽ lùi lịch ôn sau 1, 3, 7, 14, 30 ngày.</li></ol><div class="small">Mẹo: với phần chứng minh, hãy thử giải thích bằng lời của mình như đang dạy bạn cùng lớp. Chỗ nào ấp úng là chỗ cần học lại.</div></div>';
    h+='<div class="toolbar"><select id="rvc"><option value="all">Tất cả chương</option>';
    CH.forEach(function(c){if(c.essay.length)h+='<option value="'+c.id+'"'+(rv.chap===c.id?' selected':'')+'>'+c.title+' ('+c.essay.length+' câu)</option>'});
    h+='</select><button class="btn primary" id="rvgo"'+(due.length?'':' disabled')+'>Bắt đầu ôn ('+due.length+' câu đến hạn)</button>';
    h+='<button class="btn" id="rvall">Ôn lại toàn bộ</button><button class="btn" id="rvrst">Xoá lịch ôn</button></div>';
    h+='<div class="card"><b>Mức độ thuộc</b> <span class="small">(hộp 0 là chưa ôn, hộp 5 là rất chắc)</span>';
    for(var i=0;i<6;i++){h+='<div class="small" style="margin-top:8px">Hộp '+i+': '+box[i]+' câu</div><div class="bar"><i style="width:'+(all.length?Math.round(100*box[i]/all.length):0)+'%"></i></div>'}
    h+='</div>';
    main.innerHTML=h;
    $('#rvc').onchange=function(){rv.chap=this.value;render()};
    $('#rvgo').onclick=function(){startReview(dueCards(rv.chap))};
    $('#rvall').onclick=function(){startReview(allCards(rv.chap))};
    $('#rvrst').onclick=function(){if(confirm('Xoá toàn bộ lịch ôn tự luận?')){store.set('srs',{});render()}};
    return;
  }
  var card=rv.queue[0];
  if(!card){
    h+='<div class="card"><b>Xong buổi ôn!</b><p>Bạn đã hoàn thành '+rv.done+' lượt ôn. Các câu còn lại sẽ tự đến hạn theo lịch.</p><button class="btn primary" id="rvend">Quay lại</button></div>';
    main.innerHTML=h;$('#rvend').onclick=function(){rv.started=false;render()};return;
  }
  var pts=ptsOf(card.q.a);
  h+='<div class="small">Còn '+rv.queue.length+' câu trong hàng đợi · '+card.c.title+'</div>';
  h+='<div class="card q"><div><span class="num">Câu '+card.q.n+'.</span> '+card.q.q+'</div>';
  if(rv.step==='ask'){
    h+='<p class="small" style="margin-top:14px">Chỉ cần nhẩm trong đầu (hoặc nói to), không cần viết công thức. Câu này có <b>'+pts.length+' ý chính</b>. Các ý dưới đây là gợi ý khung, hãy cố nhớ nội dung từng ý rồi mới bấm hiện đáp án.</p><ol class="rvhints">';
    pts.forEach(function(p,i){h+='<li>'+esc(headOf(p,i))+'</li>'});
    h+='</ol><div class="toolbar" style="margin-top:10px"><button class="btn primary" id="rvshow">Hiện đáp án</button><button class="btn" id="rvquit">Dừng buổi ôn</button></div></div>';
    main.innerHTML=h;
    $('#rvshow').onclick=function(){rv.step='check';rv.ticks={};render()};
    $('#rvquit').onclick=function(){rv.started=false;render()};
    return;
  }
  var got=0;pts.forEach(function(_,i){if(rv.ticks[i])got++});
  var pct=pts.length?Math.round(100*got/pts.length):0;
  var sug=pct<40?0:pct<70?1:pct<90?2:3;
  h+='<h3>Các ý chính, tick ý bạn đã nhớ</h3>';
  pts.forEach(function(p,i){
    h+='<label class="card" style="display:flex;gap:10px;align-items:flex-start;cursor:pointer;margin:8px 0"><input type="checkbox" data-i="'+i+'"'+(rv.ticks[i]?' checked':'')+' style="margin-top:6px"><span>'+p+'</span></label>';
  });
  h+='<div class="small">Bạn nhớ được '+got+'/'+pts.length+' ý ('+pct+'%). Gợi ý: <b>'+['Quên','Khó','Nhớ','Dễ'][sug]+'</b></div>';
  var names=['Quên','Khó','Nhớ','Dễ'];
  h+='<div class="toolbar" style="margin-top:10px">';
  names.forEach(function(n,i){h+='<button class="btn'+(i===sug?' primary':'')+'" data-g="'+i+'">'+n+'</button>'});
  h+='</div></div>';
  main.innerHTML=h;
  main.querySelectorAll('input[data-i]').forEach(function(c){c.onchange=function(){rv.ticks[c.dataset.i]=c.checked;var y=window.scrollY;render();window.scrollTo(0,y)}});
  main.querySelectorAll('button[data-g]').forEach(function(b){b.onclick=function(){
    var g=+b.dataset.g;rate(card,g);rv.queue.shift();rv.done++;
    if(g===0)rv.queue.push(card);
    rv.step='ask';rv.draft='';rv.ticks={};render();window.scrollTo(0,0);
  }});
}
function startReview(list){
  // xáo trộn nhẹ để tránh học theo thứ tự
  list=list.slice();for(var i=list.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=list[i];list[i]=list[j];list[j]=t}
  rv.queue=list;rv.total=list.length;rv.step='ask';rv.draft='';rv.ticks={};rv.done=0;rv.started=true;render();
}
function errata(){
  var h='<h1>Điểm cần kiểm tra lại trong tài liệu gốc</h1><p class="lead">Trong lúc tổng hợp, mình đối chiếu lại đáp án và số liệu bằng cách tự tính. Dưới đây là những chỗ không khớp hoặc mơ hồ. Đây là nhận xét của mình, không phải kết luận của tác giả tài liệu, nên cần xác nhận với giảng viên.</p>';
  var it=[
   ['Trắc nghiệm','Câu 55 (Ch.4)','Đáp án gốc D. Câu hỏi là “không đúng”; phát biểu C “Từ thông qua mặt kín luôn khác 0” mới sai (định lý Gauss cho từ trường: bằng 0). Mình chọn C.'],
   ['Trắc nghiệm','Câu 87 (Ch.5)','Đáp án gốc C. Định luật Faraday: suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông, tức B.'],
   ['Trắc nghiệm','Câu 99 (Ch.5)','Đáp án gốc A. Từ thông tỉ lệ với số đường sức qua cả diện tích S (D), không phải qua một đơn vị diện tích.'],
   ['Trắc nghiệm','Câu 104 (Ch.5)','Đáp án gốc B. Trong từ trường đều và rộng, chỉ tịnh tiến thì từ thông không đổi (A). Quay quanh đường kính làm góc giữa pháp tuyến và B thay đổi nên từ thông đổi.'],
   ['Trắc nghiệm','Câu 105 (Ch.5)','Đáp án gốc C (khối lượng riêng). Từ thông phụ thuộc hình dạng và kích thước mạch (D).'],
   ['Trắc nghiệm','Câu 73 (Ch.4)','Đáp án gốc A, nhưng A là phát biểu đúng. Các phát biểu sai là C và D. Đề có vẻ lỗi.'],
   ['Trắc nghiệm','Câu 65 (Ch.4)','Đáp án gốc A, nhưng các đặc điểm A–D đều đúng với đường cảm ứng từ của dòng thẳng dài. Đề mơ hồ.'],
   ['Trắc nghiệm','Câu 48 (Ch.4)','Phương án A trong PDF in thiếu chữ I ở tử số (H = I/2πr). Đáp án A là hợp lý nếu có I.'],
   ['Trắc nghiệm','Câu 45–47 (Ch.3), 84–85 (Ch.4)','Các câu này dựa vào hình vẽ mà bản trích văn bản không có. Đáp án đang dùng đúng theo bảng đáp án gốc, chưa kiểm tra được với hình. Câu 45 (B) và 46 (C) có vẻ ứng với hai cách bố trí điện môi khác nhau.'],
   ['Bài tập','Bài tập 14c (Ch.4)','Gốc ghi v ≈ 1,16·10² m/s. Tính lại: n₀ = N_A·D/μ ≈ 8,4·10²⁸ m⁻³ nên v = J/(n₀e) ≈ 1,16·10⁻² m/s.'],
   ['Bài tập','Bài tập 27a (Ch.8-9)','Gốc ghi 2√(L/C_b) = 3,16. Với C_b = 4 mF, L = 1 mH thì giá trị là 1 Ω. Kết luận “không dao động” vẫn đúng vì R = 5 Ω > 1 Ω.'],
   ['Lý thuyết','Câu 18 (Ch.5)','Phần “giải thích định tính hiệu ứng bề mặt” trong tài liệu khá tóm lược, nên đọc thêm giáo trình.']
  ];
  it.forEach(function(x){h+='<div class="card"><span class="small">'+x[0]+'</span><div><b>'+x[1]+'.</b> '+x[2]+'</div></div>'});
  main.innerHTML=h;
}
function searchView(q){
  q=q.trim().toLowerCase();
  var h='<h1>Kết quả tìm kiếm</h1>',n=0;
  var strip=function(s){return String(s).replace(/<[^>]+>/g,' ').toLowerCase()};
  CH.forEach(function(c){
    var add=function(label,tab,txt,sub){
      if(strip(txt+' '+sub).indexOf(q)<0)return;n++;
      h+='<a class="hit" href="#/'+c.id+'/'+tab+'">'+label+'<small>'+c.title+'</small></a>';
    };
    c.theory.forEach(function(s){s.items.forEach(function(it){add('<b>'+s.h+'</b> – '+(it.t||''),'theory',s.h+' '+(it.t||''),it.f)})});
    c.mcq.forEach(function(x){add('<b>Câu '+x.n+'</b> (trắc nghiệm) '+x.q.slice(0,120),'mcq',x.q,x.o.join(' '))});
    c.essay.forEach(function(x){add('<b>Câu '+x.n+'</b> (tự luận) '+x.q.slice(0,120),'essay',x.q,x.a)});
    c.ex.forEach(function(x){add('<b>Bài tập '+x.n+'</b> '+x.q.slice(0,120),'ex',x.q,x.a)});
  });
  if(!n)h+='<p>Không tìm thấy kết quả cho “'+esc(q)+'”.</p>';
  main.innerHTML=h;
}

/* ---------- router ---------- */
function render(){
  var p=location.hash.replace(/^#\/?/,'').split('/');
  var sq=$('#search').value;
  var cur='home';
  if(sq.trim().length>1){searchView(sq);cur='';}
  else if(!p[0]){home()}
  else if(p[0]==='review'){reviewView();cur='review'}
  else if(p[0]==='errata'){errata();cur='errata'}
  else if(byId[p[0]]){var tab=p[1]||'theory';if(!/^(theory|mcq|essay|ex)$/.test(tab))tab='theory';chapter(byId[p[0]],tab);cur=p[0]}
  else home();
  buildNav(cur);
  math(main);
  nav.classList.remove('open');
}
window.addEventListener('hashchange',function(){$('#search').value='';render();window.scrollTo(0,0)});
$('#search').addEventListener('input',render);
$('#menuBtn').onclick=function(){nav.classList.toggle('open')};
$('#themeBtn').onclick=function(){
  var d=document.documentElement,cur=d.getAttribute('data-theme');
  var dark=cur?cur==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;
  d.setAttribute('data-theme',dark?'light':'dark');store.set('theme',dark?'light':'dark');
};
var th=store.get('theme',null);if(th)document.documentElement.setAttribute('data-theme',th);
window.addEventListener('load',render);
if(document.readyState==='complete')render();
})();
