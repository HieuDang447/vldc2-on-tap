CH.push({
id:'ch2',title:'Chương 2 – Vật dẫn',pages:'tr. 26–37',
theory:[
{h:'Vật dẫn cân bằng tĩnh điện',items:[
 {t:'Điều kiện cân bằng',f:'Trong vật dẫn $\\vec E_{tr}=\\vec 0$; trên bề mặt $\\vec E_t=\\vec 0$, tức $\\vec E=\\vec E_n$ (vuông góc bề mặt).'},
 {t:'Tính chất',f:'(1) Vật dẫn là vật đẳng thế. (2) Điện tích chỉ phân bố trên bề mặt, bên trong bằng 0. (3) Điện tích tập trung nhiều ở chỗ nhọn, rất ít ở chỗ lõm. (4) Vật dẫn rỗng là “màn điện”.'},
 {t:'Điện dung vật dẫn cô lập (quả cầu)',f:r`$$C=\frac QV=4\pi\varepsilon_0\varepsilon R$$`}
]},
{h:'Tụ điện',items:[
 {t:'Định nghĩa',f:r`$$q=C\,U,\qquad U=V_1-V_2$$`},
 {t:'Tụ phẳng',f:r`$$U=Ed=\frac{\sigma d}{\varepsilon_0\varepsilon},\qquad C=\frac{\varepsilon_0\varepsilon S}{d}$$`},
 {t:'Tụ cầu',f:r`$$U=\frac{Q}{4\pi\varepsilon_0\varepsilon}\Big(\frac1{R_1}-\frac1{R_2}\Big),\qquad C=\frac{4\pi\varepsilon_0\varepsilon R_1R_2}{R_2-R_1}$$`},
 {t:'Tụ trụ',f:r`$$U=\frac{\lambda}{2\pi\varepsilon_0\varepsilon}\ln\frac{R_2}{R_1},\qquad C=\frac{2\pi\varepsilon_0\varepsilon\,l}{\ln(R_2/R_1)}$$`},
 {t:'Ghép tụ',f:r`$$\text{nối tiếp: }\frac1C=\sum\frac1{C_i}\ (Q\text{ bằng nhau});\qquad\text{song song: }C=\sum C_i\ (U\text{ bằng nhau})$$`}
]},
{h:'Năng lượng',items:[
 {t:'Vật dẫn cô lập, tụ điện',f:r`$$W=\frac12QV=\frac12CV^2=\frac{Q^2}{2C},\qquad W=\frac12qU=\frac{q^2}{2C}=\frac12CU^2$$`},
 {t:'Hệ điện tích điểm',f:r`$$W=\frac12\sum q_iV_i$$`},
 {t:'Mật độ năng lượng điện trường',f:r`$$w_e=\frac12\varepsilon_0\varepsilon E^2=\frac12DE$$`},
 {t:'Năng lượng điện trường trong thể tích V',f:r`$$W=\frac12\int_V\varepsilon_0\varepsilon E^2\,dV$$`},
 {t:'Mặt cầu kim loại bán kính R tích điện Q',f:r`$$W=\frac{kQ^2}{2R}=\frac{Q^2}{8\pi\varepsilon_0R}$$`}
]},
{h:'Tụ phẳng: các trường hợp hay gặp',items:[
 {t:'Ngắt khỏi nguồn (Q không đổi)',f:'Kéo bản ra xa: $C$ giảm, $U$ tăng, $E=\\sigma/\\varepsilon_0\\varepsilon$ không đổi. Lấp điện môi ε: $C$ tăng ε lần, $U$ và $E$ giảm ε lần, $D$ không đổi.'},
 {t:'Nối với nguồn (U không đổi)',f:'Đưa bản lại gần: $C$ tăng, $E=U/d$ tăng, $W=\\tfrac12CU^2$ tăng.'}
]}
],
mcq:[
{n:21,q:'Chọn phát biểu đúng:',o:['Hòn bi sắt nằm trên bàn gỗ khô, sau khi được tích điện thì điện tích phân bố đều trong thể tích hòn bi.','Vật tích điện mà có điện tích phân bố trong thể tích của vật thì chắc chắn nó không phải là kim loại.','Một lá thép hình lục giác đều được tích điện thì điện tích phân bố đều trên bề mặt lá thép.','Các vật bằng kim loại, nếu nhiễm điện thì điện tích luôn phân bố đều trên mặt ngoài của vật.'],a:'B'},
{n:22,q:'Tích điện $Q<0$ cho một quả tạ hình cầu bằng thép. Phát biểu nào SAI?',o:['Điện tích không phân bố trong lòng quả tạ.','Ở trong lòng quả tạ, cường độ điện trường triệt tiêu.','Điện tích phân bố đều trên bề mặt quả tạ.','Điện thế tại tâm O lớn hơn ở bề mặt quả tạ.'],a:'D',e:'Vật dẫn là vật đẳng thế nên điện thế tại tâm bằng điện thế bề mặt.'},
{n:23,q:'Một vật dẫn tích điện thì điện tích của vật dẫn đó sẽ phân bố:',o:['đều trong toàn thể tích vật dẫn.','đều trên bề mặt vật dẫn.','chỉ bên trong lòng vật dẫn.','chỉ trên bề mặt vật dẫn, phụ thuộc hình dáng bề mặt.'],a:'D'},
{n:24,q:'Tụ phẳng không khí được tích điện Q rồi ngắt khỏi nguồn. Cho hai bản tụ rời xa nhau một chút thì:',o:['điện tích Q của tụ không đổi.','hiệu điện thế giữa hai bản không đổi.','hiệu điện thế giữa hai bản giảm.','cường độ điện trường trong lòng tụ tăng.'],a:'A',e:'Ngắt nguồn nên Q không đổi, $E=\\sigma/\\varepsilon_0$ không đổi, $U=Ed$ tăng.'},
{n:25,q:'Tụ phẳng không khí mắc cố định với ắc quy. Cho hai bản tiến lại gần nhau một chút. Phát biểu nào SAI?',o:['Cường độ điện trường trong lòng tụ tăng.','Năng lượng của tụ không đổi.','Hiệu điện thế giữa hai bản không đổi.','Điện dung của tụ tăng.'],a:'B',e:'U không đổi, d giảm nên C tăng và $W=\\tfrac12CU^2$ tăng.'},
{n:26,q:'Tụ phẳng không khí được tích điện Q rồi ngắt khỏi nguồn. Lấp đầy lòng tụ chất điện môi ε = 3 thì:',o:['cường độ điện trường trong lòng tụ giảm.','điện tích Q của tụ giảm.','điện dung của tụ giảm 3 lần.','điện áp giữa hai bản không đổi.'],a:'A'},
{n:27,q:'Tụ phẳng không khí tích điện Q, ngắt khỏi nguồn rồi lấp đầy điện môi ε = 6. Câu nào SAI?',o:['Điện tích ở hai bản cực không đổi.','Trị số của vectơ điện cảm giảm đi 6 lần.','Cường độ điện trường trong tụ giảm đi 6 lần.','Hiệu điện thế giữa hai bản cực giảm đi 6 lần.'],a:'B',e:'$D=\\sigma$ phụ thuộc điện tích tự do nên không đổi.'},
{n:28,q:'Điện dung của hệ hai vật dẫn phụ thuộc vào:',o:['điện tích của chúng.','hiệu điện thế giữa chúng.','điện trường giữa chúng.','hình dạng, kích thước, khoảng cách giữa chúng.'],a:'D'},
{n:29,q:'Đặt hộp kim loại kín vào điện trường đều $\\vec E$ hướng sang phải. Phát biểu nào SAI?',o:['Các electron tự do của hộp kim loại tập trung về mặt bên phải.','Trong hộp kín cường độ điện trường bằng không.','Điện thế tại điểm bên trong hộp luôn bằng điện thế tại điểm trên mặt hộp.','Mặt ngoài của hộp xuất hiện các điện tích trái dấu.'],a:'A',e:'Electron bị đẩy ngược chiều điện trường, tức tập trung về mặt bên trái.'},
{n:30,q:'Chọn phát biểu đúng: điện trường giữa hai bản tụ điện',o:['phẳng là điện trường đều.','cầu là điện trường đều.','trụ là điện trường đều.','phẳng, cầu, trụ là các điện trường đều.'],a:'A'},
{n:31,q:'Hai quả cầu kim loại khá xa nhau, tích điện $Q_1,Q_2$. Nối bằng dây dẫn có điện dung không đáng kể thì hai quả cầu sẽ:',o:['mất hết điện tích.','có cùng điện tích.','có cùng điện thế.','cùng điện thế và điện tích.'],a:'C'},
{n:32,q:'Hai quả cầu kim loại tích điện, bán kính khác nhau, khá xa nhau, nối bằng dây dẫn mảnh có điện dung không đáng kể. Quả nào có mật độ điện tích mặt lớn hơn?',o:['Quả bé.','Quả lớn.','Bằng nhau.','Bằng nhau và bằng không.'],a:'A',e:'Cùng điện thế $V=\\sigma R/\\varepsilon_0$ nên R nhỏ thì σ lớn.'},
{n:33,q:'Vật dẫn cân bằng tĩnh điện KHÔNG có tính chất nào sau đây?',o:['Điện tích phân bố đều trong thể tích của vật dẫn nếu nó có dạng khối cầu.','Trong lòng vật dẫn không có điện trường.','Điện thế tại điểm trong lòng và điểm trên bề mặt vật dẫn luôn bằng nhau.','Vectơ cường độ điện trường tại điểm sát mặt ngoài luôn hướng theo pháp tuyến của bề mặt.'],a:'A'},
{n:34,q:'Hai khối kim loại, một khối lập phương cạnh a, một khối hộp chữ nhật cạnh a, 2a, 3a, cùng khối lượng riêng, điện dung đều không đáng kể. Điện thế lúc sau của hai khối như thế nào, khối nào cao hơn? (gốc điện thế ở vô cùng)',o:['Khối lập phương.','Khối hình hộp chữ nhật.','Bằng nhau.','Bằng nhau và bằng không.'],a:'A',note:'Đề trong PDF bị lược (không nói rõ hai khối được nối với nhau hay tích điện thế nào). Mình để theo đáp án gốc.'},
{n:35,q:'Chọn đáp án đúng nhất:',o:['Khi vật dẫn cân bằng tĩnh điện, điện tích chỉ phân bố trên bề mặt. Bên trong vật dẫn điện tích khác 0.','Điện dung của hệ hai vật dẫn phụ thuộc vào khoảng cách giữa chúng.','Sự phân bố điện tích trên mặt vật dẫn chỉ thuộc vào hình dạng của mặt đó.','Điện trường giữa hai bản tụ điện cầu là điện trường đều.'],a:'B'},
{n:36,q:'Quả cầu kim loại được tích điện đến điện thế $V_0$ (gốc ở vô cùng). Đặt nó vào trong một vỏ cầu rỗng trung hòa có bán kính lớn hơn, rồi nối quả cầu nhỏ với vỏ bằng dây kim loại. Điện thế mới của quả cầu là V. So với $V_0$:',o:['$V<V_0$','$V>V_0$','$V=0{,}5V_0$','$V=V_0$'],a:'A',e:'Toàn bộ điện tích chuyển ra vỏ ngoài (bán kính lớn hơn) nên $V=\\dfrac{Q}{4\\pi\\varepsilon_0R_{\\text{vỏ}}}<V_0$.'},
{n:37,q:'Hai vật dẫn tích điện, nối với nhau bằng dây dẫn, khi cân bằng tĩnh điện thì:',o:['Điện trường trên bề mặt hai vật có cường độ như nhau.','Điện thế và điện tích hai vật đều như nhau.','Điện tích hai vật bằng nhau.','Điện thế hai vật bằng nhau.'],a:'D'},
{n:38,q:'Điện dung của một vật dẫn cô lập phụ thuộc vào:',o:['Hình dạng, kích thước vật dẫn.','Điện tích chứa trên vật dẫn.','Điện thế của vật dẫn.','Cả ba yếu tố trên.'],a:'A'},
{n:39,q:'Hai tụ $C_1,C_2$ mắc nối tiếp, $C_1>C_2$. Gọi $Q_i,U_i$ là điện tích và hiệu điện thế mỗi tụ. Quan hệ đúng:',o:['$U_1=U_2$ và $Q_1=Q_2$','$U_1<U_2$ và $Q_1=Q_2$','$U_1>U_2$ và $Q_1=Q_2$','$U_1=U_2$ và $Q_1>Q_2$'],a:'B',e:'Nối tiếp: $Q$ bằng nhau, $U=Q/C$ nên tụ có C nhỏ hơn chịu U lớn hơn.'},
{n:40,q:'Hai tụ $C_1,C_2$ mắc song song, $C_1>C_2$. Quan hệ đúng:',o:['$Q_1=Q_2$ và $U_1=U_2$','$Q_1<Q_2$ và $U_1=U_2$','$Q_1>Q_2$ và $U_1=U_2$','$Q_1=Q_2$ và $U_1>U_2$'],a:'C'}
],
essay:[
{n:7,q:'Điều kiện cân bằng tĩnh điện và tính chất của vật dẫn tích điện. Định nghĩa và công thức điện dung của vật dẫn cô lập.',a:r`<ul>
<li><b>Điều kiện cân bằng:</b> $\vec E_{tr}=\vec0$ bên trong; $\vec E_t=\vec0$ trên mặt, tức $\vec E=\vec E_n$. Nếu không, electron tự do sẽ còn chuyển động có hướng.</li>
<li><b>Tính chất 1 – vật đẳng thế:</b> $V_M-V_N=\int_M^N\vec E\,d\vec s=0$ vì $E=0$ trong vật dẫn và $E_t=0$ trên mặt; V liên tục nên mọi điểm cùng điện thế.</li>
<li><b>Tính chất 2:</b> điện tích chỉ phân bố trên bề mặt. Lấy mặt kín (S) trong vật dẫn: $\sum q_i=\oint\vec D\,d\vec S=0$ vì $D=0$. Vật dẫn rỗng: $E=0$ ở phần rỗng và trong thành (cơ sở của máy phát tĩnh điện Van de Graaff và “màn điện”).</li>
<li><b>Tính chất 3:</b> phân bố điện tích chỉ phụ thuộc hình dạng mặt; tập trung ở chỗ nhọn (hiệu ứng mũi nhọn, gió điện, cột thu lôi).</li>
<li><b>Vật dẫn cô lập:</b> gần nó không có vật nào khác ảnh hưởng đến sự phân bố điện tích. <b>Điện dung</b> là điện tích cần truyền để điện thế tăng 1 đơn vị. Quả cầu: $V=\dfrac{Q}{4\pi\varepsilon_0\varepsilon R}\Rightarrow C=\dfrac QV=4\pi\varepsilon_0\varepsilon R$.</li></ul>`},
{n:8,q:'Định nghĩa hiện tượng điện hưởng; điện hưởng một phần, toàn phần. Định nghĩa tụ điện. Tính điện dung tụ phẳng, tụ trụ, tụ cầu.',a:r`<ul>
<li><b>Điện hưởng:</b> vật dẫn trung hòa đặt trong điện trường ngoài $E_0$ thì hai phía xuất hiện điện tích trái dấu (điện tích cảm ứng), tạo điện trường $E'$ trong vật dẫn.</li>
<li><b>Một phần:</b> chỉ một phần đường cảm ứng điện gặp vật bị điện hưởng nên $|q'|<|q|$. <b>Toàn phần:</b> vật (BC) bao kín vật mang điện A nên $|q'|=|q|$.</li>
<li><b>Tụ điện:</b> hệ hai vật dẫn A, B với B bao A (điện hưởng toàn phần). Tính chất $q_1+q_2=0$; điện tích tụ $q=C(V_1-V_2)=CU$; bản dương có điện thế cao hơn.</li>
<li><b>Tụ phẳng:</b> $C=\dfrac{\varepsilon_0\varepsilon S}{d}$. <b>Tụ cầu:</b> $C=\dfrac{4\pi\varepsilon_0\varepsilon R_1R_2}{R_2-R_1}$. <b>Tụ trụ:</b> $C=\dfrac{2\pi\varepsilon_0\varepsilon l}{\ln(R_2/R_1)}$.</li></ul>`},
{n:9,q:'Chứng minh công thức năng lượng tương tác của hệ điện tích điểm, vật dẫn cô lập tích điện, tụ phẳng và năng lượng điện trường.',a:r`<ul>
<li><b>Hai điện tích:</b> $W_{12}=\dfrac{q_1q_2}{4\pi\varepsilon_0\varepsilon r_{12}}=\dfrac12(q_1V_1+q_2V_2)$ với $V_i$ là điện thế do điện tích kia gây tại vị trí $q_i$. Tổng quát cho n điện tích: $W=\dfrac12\sum q_iV_i$.</li>
<li><b>Vật dẫn cô lập:</b> chia thành $dq$, mọi điểm cùng V: $W=\dfrac12\int V\,dq=\dfrac12qV=\dfrac12CV^2=\dfrac{q^2}{2C}$.</li>
<li><b>Tụ điện:</b> $q_1=-q_2=q$ nên $W=\dfrac12q(V_1-V_2)=\dfrac12qU=\dfrac{q^2}{2C}=\dfrac12CU^2$.</li>
<li><b>Năng lượng điện trường:</b> tụ phẳng $W=\dfrac12\dfrac{\varepsilon_0\varepsilon S}{d}U^2$, với $U=Ed$, $Sd=\Delta V$: $W=\dfrac12\varepsilon_0\varepsilon E^2\Delta V$. Mật độ $w_e=\dfrac12\varepsilon_0\varepsilon E^2=\dfrac12DE$ (đúng cho điện trường bất kỳ), và $W=\int w_e\,dV=\dfrac12\int\varepsilon_0\varepsilon E^2dV$.</li></ul>`}
],
ex:[
{n:10,q:'Quả cầu cô lập tâm O, bán kính a, tích điện dương Q phân bố đều theo thể tích. (a) Dùng O–G tìm E tại A (ngoài, cách tâm $r_A$) và B (trong, cách tâm $r_B$). (b) Q = 8 nC, a = 2 cm, $r_A=3$ cm, $r_B=1$ cm.',a:r`<p><b>a)</b> Ngoài (mặt Gauss bán kính $r_A$): $D\cdot4\pi r_A^2=Q\Rightarrow E_A=\dfrac{kQ}{r_A^2}$.<br>Trong (mặt Gauss bán kính $r_B$): $D\cdot4\pi r_B^2=\left(\dfrac{r_B}{a}\right)^3Q\Rightarrow E_B=\dfrac{kQ\,r_B}{a^3}$.</p>
<p><b>b)</b> $E_A=\dfrac{9\cdot10^9\cdot8\cdot10^{-9}}{0{,}03^2}=8\cdot10^4$ V/m; $E_B=\dfrac{9\cdot10^9\cdot8\cdot10^{-9}}{0{,}02^3}\cdot0{,}01=9\cdot10^4$ V/m.</p>`},
{n:11,q:'Mặt cầu kim loại bán kính R, tích điện Q. (a) Tính năng lượng điện trường. (b) Q = 5 nC, R = 10 cm.',a:r`<p><b>a)</b> $E=\dfrac{Q}{4\pi\varepsilon_0\varepsilon r^2}$, $w=\dfrac12\varepsilon_0\varepsilon E^2$, $dV=4\pi r^2dr$:
$$W=\int_R^\infty\frac{Q^2}{8\pi\varepsilon_0\varepsilon}\frac{dr}{r^2}=\frac{Q^2}{8\pi\varepsilon_0\varepsilon R}=\frac{kQ^2}{2R}$$</p>
<p><b>b)</b> $W=\dfrac{9\cdot10^9\cdot(5\cdot10^{-9})^2}{2\cdot0{,}1}=1{,}125\cdot10^{-6}$ J.</p>`}
]
});
