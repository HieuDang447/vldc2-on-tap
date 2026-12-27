CH.push({
id:'ch3',title:'Chương 3 – Điện môi',pages:'tr. 38–44',
theory:[
{h:'Phân cực điện môi',items:[
 {t:'Vectơ phân cực',f:r`$$\vec P=\varepsilon_0\chi\vec E=\varepsilon_0(\varepsilon-1)\vec E,\qquad \varepsilon=1+\chi,\quad [P]=\mathrm{C/m^2}$$`},
 {t:'Vectơ điện cảm',f:r`$$\vec D=\varepsilon_0\vec E+\vec P=\varepsilon_0\varepsilon\vec E$$`},
 {t:'Mật độ điện mặt liên kết',f:r`$$\sigma'_{lk}=P_n=\varepsilon_0(\varepsilon-1)E_n$$`},
 {t:'Điện trường trong điện môi',f:r`$$\vec E=\vec E_0+\vec E',\qquad E=E_0-E'=\frac{E_0}{\varepsilon},\qquad E'=\chi E=\frac{\sigma'}{\varepsilon_0}$$`}
]},
{h:'Năng lượng điện trường',items:[
 {t:'Mật độ và tổng năng lượng',f:r`$$w_e=\frac12\varepsilon_0\varepsilon E^2=\frac12DE,\qquad W=\frac12\int_V\varepsilon_0\varepsilon E^2dV$$`}
]},
{h:'Điện môi phân tầng trong tụ phẳng',items:[
 {t:'Hai lớp điện môi song song với bản tụ',f:'$D$ liên tục nên $D_1=D_2$, tức $\\varepsilon_1E_1=\\varepsilon_2E_2$. Hiệu điện thế mỗi lớp $U_i=E_id_i$.'},
 {t:'Hai nửa tụ phân chia dọc',f:'$E_1=E_2=U/d$ (hai nửa mắc song song: $C=C_1+C_2$).'}
]}
],
mcq:[
{n:41,q:'Trên bề mặt vật dẫn, điện trường tại mọi điểm vuông góc với bề mặt, điều này dẫn tới:',o:['Điện tích phân bố đều tại mọi điểm trên bề mặt.','Điện trường tại mọi điểm trên bề mặt là như nhau.','Điện thế tại mọi điểm trên bề mặt là như nhau.','Lực điện thực hiện công khác không khi di chuyển điện tích trên bề mặt.'],a:'C'},
{n:42,q:'Quả cầu kim loại cô lập, tích điện, được nhúng vào chất lỏng điện môi hằng số ε. Ta có:',o:['Điện thế quả cầu không thay đổi.','Điện thế quả cầu giảm.','Điện thế quả cầu tăng.','Điện tích quả cầu giảm.'],a:'B',e:'$V=\\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon R}$ giảm ε lần.'},
{n:43,q:'Khi xảy ra phân cực điện môi đối với khối điện môi không đồng chất thì:',o:['Tất cả các phân tử điện môi đều không trở thành lưỡng cực điện.','Tổng mômen lưỡng cực điện phân tử trong toàn khối luôn bằng không.','Có sự xuất hiện điện tích trên bề mặt và bên trong khối điện môi.','Chỉ có sự xuất hiện điện tích trên bề mặt khối điện môi.'],a:'C'},
{n:44,q:'Đặt thanh điện môi vào điện trường đều có đường sức song song với thanh thì ở một trong hai đầu thanh xuất hiện:',o:['Điện tích dương.','Các ion dương.','Điện tích của các phân tử.','(A) và (C) đúng.'],a:'A'},
{n:45,q:'Tụ phẳng lấp đầy bởi hai điện môi $\\varepsilon_1,\\varepsilon_2$ như hình vẽ. So sánh độ lớn cường độ điện trường trong hai điện môi:',o:['$E_1=E_2$','$\\varepsilon_1E_1=\\varepsilon_2E_2$','$\\varepsilon_1E_2=\\varepsilon_2E_1$','$(\\varepsilon_1-1)E_2=(\\varepsilon_2-1)E_1$'],a:'B',fig:41,note:'Cần xem hình: đáp án B ứng với hai lớp điện môi xếp song song với bản tụ (D liên tục).'},
{n:46,q:'Tụ phẳng lấp đầy bởi hai điện môi $\\varepsilon_1,\\varepsilon_2$ như hình vẽ. So sánh độ lớn vectơ cảm ứng điện trong hai điện môi:',o:['$D_1=D_2$','$\\varepsilon_1D_1=\\varepsilon_2D_2$','$\\varepsilon_1D_2=\\varepsilon_2D_1$','$(\\varepsilon_1-1)D_2=(\\varepsilon_2-1)D_1$'],a:'C',fig:41,note:'Đáp án C ($D_1/\\varepsilon_1=D_2/\\varepsilon_2$, tức $E_1=E_2$) ứng với cách bố trí hai điện môi xếp cạnh nhau, khác với câu 45. Cần đối chiếu hình trong PDF.'},
{n:47,q:'Tụ phẳng lấp đầy bởi hai điện môi như hình vẽ. So sánh hiệu điện thế (năng lượng) trong hai điện môi:',o:['$U_1=U_2$','$\\varepsilon_1U_1=\\varepsilon_2U_2$','$\\varepsilon_1U_2=\\varepsilon_2U_1$','$(\\varepsilon_1-1)U_2=(\\varepsilon_2-1)U_1$'],a:'B',fig:42,note:'Với hai lớp song song bản tụ: $D$ chung, $U_i=\\dfrac{Dd_i}{\\varepsilon_0\\varepsilon_i}$, nên $\\varepsilon_1U_1d_2=\\varepsilon_2U_2d_1$; đáp án B đúng khi $d_1=d_2$. Cần đối chiếu hình.'}
],
essay:[
{n:10,q:'Sự phân cực điện môi là gì? Giải thích hiện tượng. Định nghĩa, công thức vectơ phân cực. Liên hệ giữa vectơ phân cực và mật độ điện mặt liên kết. Công thức E và D trong điện môi.',a:r`<ul>
<li><b>Phân cực điện môi:</b> thanh điện môi đặt trong điện trường xuất hiện điện tích ở bề mặt. Các điện tích này gọi là <b>điện tích liên kết</b> (không dịch chuyển tự do), sinh điện trường phụ $\vec E'$. Điện trường tổng hợp: $\vec E=\vec E_0+\vec E'$.</li>
<li><b>Phân tử không phân cực:</b> $\vec E_0=0\Rightarrow\vec p_e=0$; có $\vec E_0$ thì phân tử bị phân cực thành lưỡng cực $\vec p_e=\alpha\varepsilon_0\vec E$ hướng theo điện trường; mặt giới hạn xuất hiện điện tích liên kết trái dấu.</li>
<li><b>Phân tử phân cực:</b> không có $\vec E_0$ thì $\sum\vec p_{ei}=0$ do chuyển động nhiệt; có $\vec E_0$ thì $\vec p_e$ xoay theo điện trường (bị nhiệt làm tản ra), trong lòng $\sum q_i=0$, mặt giới hạn xuất hiện điện tích trái dấu.</li>
<li><b>Vectơ phân cực:</b> tổng mômen lưỡng cực trên một đơn vị thể tích, $\vec P_e=\dfrac{\sum\vec p_{ei}}{\Delta V}=n_0\vec p_e=\varepsilon_0\chi_e\vec E$. Phân tử không phân cực: $\chi_e=n_0\alpha$. Phân tử phân cực (trường yếu): $\chi_e=\dfrac{n_0p_e^2}{3\varepsilon_0kT}$. Trường mạnh, T thấp thì đạt bão hòa.</li>
<li><b>Liên hệ với $\sigma'$:</b> xét khối trụ xiên có đường sinh song song $\vec E$: $P_e=\dfrac{\sigma'\Delta S\,L}{\Delta S\,L\cos\alpha}\Rightarrow\sigma'=P_e\cos\alpha=P_{en}$. Vậy $\sigma'$ bằng hình chiếu của $\vec P_e$ lên pháp tuyến mặt giới hạn.</li>
<li><b>E và D:</b> $E=E_0-E'$ với $E'=\sigma'/\varepsilon_0=\chi_eE$, suy ra $E=\dfrac{E_0}{1+\chi_e}=\dfrac{E_0}{\varepsilon}$. Điện cảm: $\vec D=\varepsilon_0\varepsilon\vec E=\varepsilon_0\vec E+\vec P_e$.</li></ul>`}
],
ex:[
{n:12,q:'Tụ phẳng chứa điện môi ε = 5, $d=0{,}4$ cm, $U=1000$ V. Tính: (a) E trong điện môi; (b) mật độ điện mặt trên hai bản tụ; (c) mật độ điện mặt liên kết trên điện môi.',a:r`<p><b>a)</b> $E=\dfrac Ud=\dfrac{1000}{0{,}4\cdot10^{-2}}=2{,}5\cdot10^5$ V/m.</p>
<p><b>b)</b> $\sigma=\varepsilon_0\varepsilon E=5\cdot8{,}86\cdot10^{-12}\cdot2{,}5\cdot10^5=1{,}1\cdot10^{-5}$ C/m² (gốc ghi $110{,}75\cdot10^{-7}$).</p>
<p><b>c)</b> $\sigma'=(\varepsilon-1)\varepsilon_0E=4\cdot8{,}86\cdot10^{-12}\cdot2{,}5\cdot10^5=8{,}86\cdot10^{-6}$ C/m².</p>`},
{n:13,q:'Giữa hai bản tụ phẳng có một tấm thủy tinh (ε = 6). Diện tích mỗi bản 150 cm². Hai bản hút nhau một lực $6\\cdot10^{-3}$ N. Tính mật độ điện tích liên kết trên mặt thủy tinh.',a:r`<p>Công đưa hai bản sát lại bằng năng lượng tụ: $Fd=\dfrac{Q^2}{2C}=\dfrac{\sigma^2S^2}{2}\dfrac{d}{\varepsilon\varepsilon_0S}\Rightarrow\sigma=\sqrt{\dfrac{2\varepsilon\varepsilon_0F}{S}}$.</p>
<p>Mà $\sigma=\varepsilon\varepsilon_0E$ và $\sigma'=(\varepsilon-1)\varepsilon_0E$ nên $\sigma'=\dfrac{\varepsilon-1}{\varepsilon}\sigma=\dfrac56\sqrt{\dfrac{2\cdot6\cdot8{,}86\cdot10^{-12}\cdot6\cdot10^{-3}}{0{,}015}}\approx5{,}43\cdot10^{-6}$ C/m².</p>`}
]
});
