CH.push({
id:'ch1',title:'Chương 1 – Điện trường tĩnh',pages:'tr. 4–25',
theory:[
{h:'Lực và cường độ điện trường',items:[
 {t:'Định luật Coulomb',f:r`$$\vec F=\frac{1}{4\pi\varepsilon\varepsilon_0}\frac{q_1q_2}{r^2}\frac{\vec r}{r},\qquad \varepsilon_0=8{,}86\cdot10^{-12}\ \mathrm{C^2/(N\,m^2)}$$`},
 {t:'Điện tích điểm',f:r`$$\vec E=\frac{\vec F}{q_0}=\frac{q}{4\pi\varepsilon\varepsilon_0r^2}\frac{\vec r}{r}$$`},
 {t:'Hệ liên tục (chia dq rồi tích phân)',f:r`$$\vec E=\int d\vec E=\int\frac{dq}{4\pi\varepsilon\varepsilon_0r^2}\frac{\vec r}{r}$$`},
 {t:'Lưỡng cực điện (trên trung trực)',f:r`$$p_e=ql,\qquad E=\frac{p_e}{4\pi\varepsilon\varepsilon_0r^3}$$`}
]},
{h:'Điện trường của các vật mang điện đều',items:[
 {t:'Dây thẳng dài vô hạn (mật độ dài λ)',f:r`$$E=\frac{|\lambda|}{2\pi\varepsilon\varepsilon_0r}$$`},
 {t:'Vành tròn bán kính R, điện tích q, điểm trên trục cách tâm h',f:r`$$E=\frac{qh}{4\pi\varepsilon\varepsilon_0\,(R^2+h^2)^{3/2}}\quad(\text{tại tâm }E=0)$$`},
 {t:'Đĩa tròn bán kính R (mật độ mặt σ), điểm trên trục cách tâm h',f:r`$$E=\frac{\sigma}{2\varepsilon\varepsilon_0}\left(1-\frac{h}{\sqrt{R^2+h^2}}\right)$$`},
 {t:'Mặt phẳng vô hạn (đĩa với R→∞)',f:r`$$E=\frac{\sigma}{2\varepsilon\varepsilon_0}$$`},
 {t:'Hai mặt phẳng song song, trái dấu ±σ',f:r`$$E_{\text{giữa}}=\frac{\sigma}{\varepsilon\varepsilon_0},\qquad E_{\text{ngoài}}=0$$`},
 {t:'Mặt cầu mang điện đều (r ≥ R)',f:r`$$E=\frac{q}{4\pi\varepsilon\varepsilon_0r^2}\ ;\quad E=0\ \text{khi }r<R$$`},
 {t:'Thanh dài L, điểm trên đường kéo dài, cách đầu gần d',f:r`$$E=\frac{Q}{4\pi\varepsilon_0\,d\,(d+L)}$$`}
]},
{h:'Định lý Ostrogradski – Gauss',items:[
 {t:'Phát biểu',f:r`$$\oint_S\vec D\cdot d\vec S=\sum q_i,\qquad \vec D=\varepsilon\varepsilon_0\vec E$$`},
 {t:'Cách dùng',f:'Chọn mặt Gauss đối xứng (cầu, trụ, hộp trụ) sao cho $D$ không đổi trên mặt; tính điện tích chứa bên trong rồi suy ra $E$.'}
]},
{h:'Điện thế, công, liên hệ E – V',items:[
 {t:'Điện thế',f:r`$$V_M=\int_M^\infty\vec E\cdot d\vec s,\qquad dV=\frac{dq}{4\pi\varepsilon\varepsilon_0r}$$`},
 {t:'Công của lực điện',f:r`$$A_{MN}=\int_M^N q_0\vec E\cdot d\vec s=q_0(V_M-V_N),\qquad dA=-q_0\,dV$$`},
 {t:'Thế năng của q₀ trong trường điện tích điểm q',f:r`$$W=\frac{q_0q}{4\pi\varepsilon\varepsilon_0r}\quad(W_\infty=0)$$`},
 {t:'Liên hệ E – V',f:r`$$E_s=-\frac{dV}{ds},\qquad \vec E=-\nabla V$$`},
 {t:'Hiệu điện thế các dạng cơ bản',f:r`$$\text{2 mặt phẳng: }\frac{\sigma d}{\varepsilon\varepsilon_0};\quad\text{cầu: }\frac{q}{4\pi\varepsilon\varepsilon_0}\Big(\frac1{R_1}-\frac1{R_2}\Big);\quad\text{trụ: }\frac{\lambda}{2\pi\varepsilon\varepsilon_0}\ln\frac{R_2}{R_1}$$`},
 {t:'Điện thế quả cầu (V = 0 ở vô cùng)',f:r`$$V=\frac{q}{4\pi\varepsilon\varepsilon_0R}$$`},
 {t:'Mặt đẳng thế',f:'Các mặt đẳng thế không cắt nhau; công trên mặt đẳng thế bằng 0; $\\vec E$ vuông góc với mặt đẳng thế và hướng theo chiều điện thế giảm.'}
]},
{h:'Mẹo dấu và cận tích phân',items:[
 {f:'$E$, $F$ là vectơ: tính độ lớn với $|q|$, chiều xét riêng theo dấu. $V$, $W$, $A$ là vô hướng: giữ nguyên dấu của $q$ và cộng đại số.'},
 {f:'Tích phân cộng dồn nguồn (thanh, vành…): cận chạy hết vật mang điện. Tích phân công/hiệu điện thế: cận là điểm đầu và điểm cuối theo đúng thứ tự đề bài.'}
]}
],
mcq:[
{n:1,q:'Phát biểu nào sau đây là SAI?',o:['Hai điện tích cùng dấu thì đẩy nhau, trái dấu thì hút nhau.','Điện tích của một hệ cô lập luôn không đổi.','Điện tích của electron là điện tích nguyên tố.','Lực tương tác giữa các điện tích điểm tỉ lệ nghịch với khoảng cách giữa chúng.'],a:'D',e:'Lực Coulomb tỉ lệ nghịch với bình phương khoảng cách.'},
{n:2,q:'Phát biểu nào sau đây là SAI?',o:['Vectơ cường độ điện trường đặc trưng cho điện trường về phương diện tác dụng lực.','Trong điện môi đẳng hướng, cường độ điện trường giảm ε lần so với chân không.','Đơn vị đo cường độ điện trường là V/m.','Điện trường tĩnh là điện trường có cường độ E không đổi tại mọi điểm.'],a:'D',e:'Điện trường tĩnh là điện trường do điện tích đứng yên gây ra, không nhất thiết đều.'},
{n:3,q:'Điện tích điểm $q<0$ đặt trên trục của một vành khuyên tâm O mang điện dương rồi được thả tự do. Kết luận đúng?',o:['q dịch chuyển về phía vành khuyên, đến tâm O thì dừng lại.','q dịch chuyển nhanh dần về phía vành khuyên, qua tâm O và tiếp tục đi thẳng chậm dần, rồi dừng lại đổi chiều chuyển động.','q đứng yên tại M.','q dịch chuyển từ M ra xa tâm O.'],a:'B',e:'q bị hút về vành, qua tâm (E=0 tại O) rồi bị kéo ngược lại nên dao động quanh O.'},
{n:4,q:'Điện tích điểm dương q, khối lượng m, ban đầu đứng yên, được thả trong điện trường đều $\\vec E$ hướng theo chiều dương trục Ox (bỏ qua trọng lực, sức cản). Chuyển động của q:',o:['Thẳng nhanh dần đều theo chiều dương Ox với gia tốc $qE/m$.','Thẳng nhanh dần đều theo chiều âm Ox với gia tốc $qE/m$.','Thẳng đều theo chiều dương Ox.','Thẳng đều theo chiều âm Ox.'],a:'A'},
{n:5,q:'Phát biểu nào đúng về cường độ điện trường tại M do điện tích điểm Q gây ra?',o:['Tỉ lệ nghịch với khoảng cách từ Q đến M.','Phụ thuộc vào giá trị điện tích thử q đặt tại M.','Hướng ra xa Q nếu Q > 0.','A, B, C đều đúng.'],a:'C',e:'E tỉ lệ nghịch với $r^2$ và không phụ thuộc điện tích thử.'},
{n:6,q:'Điện trường có $\\vec E=E_x\\vec i+E_y\\vec j+E_z\\vec k$ với $E_x,E_y,E_z$ là hằng số. Đây là điện trường:',o:['Điện trường xoáy.','Điện trường tĩnh, đều.','Điện trường tĩnh, không đều.','Điện trường biến thiên.'],a:'B'},
{n:7,q:'Hai điện tích điểm $Q_1,Q_2$ gây tại M các vectơ $\\vec E_1,\\vec E_2$. Phát biểu đúng về điện trường tổng hợp tại M?',o:['$\\vec E=\\vec E_1+\\vec E_2$ nếu $Q_1,Q_2$ cùng dấu.','$\\vec E=\\vec E_1-\\vec E_2$ nếu $Q_1,Q_2$ trái dấu.','Luôn được tính bởi $\\vec E=\\vec E_1+\\vec E_2$.','$E=E_1+E_2$.'],a:'C',e:'Nguyên lý chồng chất là phép cộng vectơ, luôn đúng.'},
{n:8,q:'$\\vec e_r$ là vectơ đơn vị hướng từ Q đến M, r là khoảng cách Q–M, q là điện tích thử. Biểu thức xác định $\\vec E$ do Q gây ra tại M?',o:['$\\vec E=\\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0r^2}\\vec e_r$','$\\vec E=\\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0r^2}\\vec e_r$','$\\vec E=\\dfrac{Qq}{4\\pi\\varepsilon\\varepsilon_0r^2}\\vec e_r$','$\\vec E=\\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0r^3}\\vec e_r$'],a:'A'},
{n:9,q:'Mặt phẳng (P) vô hạn, tích điện đều mật độ mặt σ. Cường độ điện trường tại M trong không khí, cách (P) một khoảng a:',o:['$E=\\sigma/\\varepsilon_0$','$E=2\\sigma/\\varepsilon_0$','$E=\\sigma/(2\\varepsilon_0)$','$E=\\sigma/(2a\\varepsilon_0)$'],a:'C',e:'Điện trường của mặt phẳng vô hạn là đều, không phụ thuộc khoảng cách a.'},
{n:10,q:'Vòng dây tròn bán kính R tích điện đều, tổng điện tích Q, đặt trong không khí. Cường độ điện trường tại tâm vòng dây:',o:['$E=k|Q|/R^2$','$E=k|Q|/(\\sqrt2R^2)$','$E=k|Q|/(2\\sqrt2R^2)$','$E=0$'],a:'D',e:'Các dE đối xứng qua tâm triệt tiêu nhau.'},
{n:11,q:'Sợi dây thẳng dài vô hạn trong không khí, mật độ điện dài λ. Cường độ điện trường tại M cách dây h ($k=9\\cdot10^9$):',o:['$E=k|\\lambda|/h$','$E=2k|\\lambda|/h$','$E=k|\\lambda|/h^2$','$E=k|\\lambda|/(2h)$'],a:'B',e:'$E=\\dfrac{|\\lambda|}{2\\pi\\varepsilon_0h}=\\dfrac{2k|\\lambda|}{h}$ vì $k=\\dfrac1{4\\pi\\varepsilon_0}$.'},
{n:12,q:'Phát biểu nào SAI?',o:['Thông lượng của $\\vec E$ gửi qua mặt (S) gọi là điện thông $\\Phi_E$.','Điện thông là đại lượng vô hướng, có thể dương, âm hoặc bằng không.','Điện thông gửi qua một mặt (S) bất kì luôn bằng không.','Đơn vị điện thông trong SI là vôn mét (V·m).'],a:'C'},
{n:13,q:'Đường sức của điện trường là đường:',o:['vuông góc với $\\vec E$ tại điểm đó.','mà tiếp tuyến tại mỗi điểm trùng với phương của $\\vec E$ tại điểm đó.','mà pháp tuyến tại mỗi điểm trùng với phương của $\\vec E$.','do các hạt nam châm sắt từ vẽ nên.'],a:'B'},
{n:14,q:'Điện tích q di chuyển trong điện trường của Q từ M đến N, cách Q lần lượt $r_M,r_N$ (không khí). Công của lực điện trường:',o:['$A=q\\left(\\dfrac{kQ}{r_M}-\\dfrac{kQ}{r_N}\\right)$','$A=|q|\\left(\\dfrac{kQ}{r_M}-\\dfrac{kQ}{r_N}\\right)$','$A=q\\left(\\dfrac{kQ}{r_N}-\\dfrac{kQ}{r_M}\\right)$','$A=|Qq|\\left(\\dfrac{k}{r_M}-\\dfrac{k}{r_N}\\right)$'],a:'A',e:'$A=q(V_M-V_N)$ và phải giữ dấu của q, Q.'},
{n:15,q:'Công thức của định lý Ostrogradski – Gauss về điện trường:',o:['$\\Phi_E=\\int_{(S)}\\vec E\\cdot d\\vec S$','$\\oint_{(S)}\\vec D\\cdot d\\vec S=\\sum q_i^{\\text{trong}(S)}$','$\\oint_{(C)}\\vec E\\cdot d\\vec\\ell=0$','$\\oint_{(S)}\\vec E\\cdot d\\vec S=\\sum q_i^{\\text{trong}(S)}$'],a:'B',e:'D đúng với mọi môi trường; D trừ ε₀ε mới ra E.'},
{n:16,q:'Hai quả cầu kim loại nhỏ giống hệt, tích điện cùng dấu $q_1\\ne q_2$, đặt cách nhau r trong không khí thì đẩy nhau lực $F_1$. Cho chúng chạm nhau rồi đưa về vị trí cũ thì chúng:',o:['Hút nhau một lực $F_2>F_1$.','Đẩy nhau một lực $F_2<F_1$.','Đẩy nhau một lực $F_2>F_1$.','Không tương tác nữa.'],a:'C',e:'Sau khi chạm, mỗi quả mang $\\frac{q_1+q_2}{2}$, và $\\left(\\frac{q_1+q_2}{2}\\right)^2>q_1q_2$ khi $q_1\\ne q_2$.'},
{n:17,q:'Diện tích phẳng S nằm trong mặt phẳng (Oxy), điện trường đều $\\vec E=a\\vec i+b\\vec j$ (a, b > 0). Thông lượng điện trường qua S:',o:['$\\sqrt{a^2+b^2}\\,S$','$aS$','$0$','$bS$'],a:'C',e:'Pháp tuyến của S là $\\vec k$, vuông góc với $\\vec E$.'},
{n:18,q:'Đĩa tròn bán kính R tích điện đều σ, trong không khí. Phát biểu nào SAI về $\\vec E$ tại điểm ngoài đĩa, gần tâm O?',o:['Vuông góc với mặt phẳng đĩa.','Hướng ra xa đĩa nếu σ > 0.','$E=0$.','Hướng lại gần đĩa nếu σ < 0.'],a:'C'},
{n:19,q:'Phát biểu nào về đường sức điện là SAI?',o:['Đường sức điện có phương trùng với phương của lực điện trường.','Đường sức điện đi ra từ điện tích dương và kết thúc ở điện tích âm.','Qua một điểm chỉ vẽ được duy nhất một đường sức điện.','Tập hợp các đường sức của điện trường gọi là điện phổ.'],a:'A',note:'Câu này khá mơ hồ (đường sức trùng phương với lực với mọi điện tích, chỉ chiều thì tùy dấu). Làm theo đáp án gốc.'},
{n:20,q:'Hai mặt phẳng vô hạn, tích điện đều $+\\sigma$ và $-\\sigma$, trong không khí, song song, cách nhau $2a$. Chọn gốc điện thế tại mặt $+\\sigma$. Điện thế tại điểm cách đều hai mặt phẳng (cách mỗi mặt a):',o:['$V=\\dfrac{a\\sigma}{2\\varepsilon_0}$','$V=-\\dfrac{a\\sigma}{2\\varepsilon_0}$','$V=\\dfrac{a\\sigma}{\\varepsilon_0}$','$V=-\\dfrac{a\\sigma}{\\varepsilon_0}$'],a:'D',e:'Điện trường giữa hai mặt $E=\\sigma/\\varepsilon_0$, đi từ mặt + sang mặt −: $V=-Ea=-\\dfrac{a\\sigma}{\\varepsilon_0}$.'}
],
essay:[
{n:1,q:'Phát biểu định luật Coulomb. Định nghĩa điện trường. Nêu đặc điểm của vectơ cường độ điện trường. Phát biểu nguyên lý chồng chất điện trường.',a:r`<ul>
<li><b>Định luật Coulomb:</b> lực tương tác giữa hai điện tích điểm có phương nằm trên đường nối hai điện tích, cùng dấu thì đẩy, trái dấu thì hút, độ lớn tỉ lệ thuận với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách: $F=\dfrac{q_1q_2}{4\pi\varepsilon_0\varepsilon r^2}=\dfrac{kq_1q_2}{\varepsilon r^2}$. Chân không có $\varepsilon=1$.</li>
<li><b>Điện trường:</b> là khoảng không gian xung quanh điện tích, có đặc trưng là gây lực điện lên các điện tích đặt trong nó.</li>
<li><b>Vectơ $\vec E$:</b> phương trên đường nối q và điểm xét; chiều ra xa q nếu q > 0, lại gần q nếu q < 0; độ lớn $E=\dfrac{|Q|}{4\pi\varepsilon\varepsilon_0r^2}$.</li>
<li><b>Chồng chất:</b> $\vec E=\vec E_1+\vec E_2+\dots+\vec E_n=\sum\vec E_i$.</li></ul>`},
{n:2,q:'Cách xác định $\\vec E$ của điện tích điểm, hệ điện tích điểm rời rạc, hệ phân bố liên tục. Áp dụng cho lưỡng cực điện, dây thẳng dài vô hạn, vành tròn, đĩa tròn tích điện đều.',a:r`<ul>
<li><b>Điện tích điểm:</b> $\vec E=\dfrac{q}{4\pi\varepsilon\varepsilon_0r^2}\dfrac{\vec r}{r}$.</li>
<li><b>Hệ rời rạc:</b> cộng vectơ $\vec E=\sum\vec E_i$.</li>
<li><b>Hệ liên tục:</b> chia vật thành phần tử $dq$, tính $d\vec E$ rồi lấy tích phân $\vec E=\int\dfrac{dq}{4\pi\varepsilon\varepsilon_0r^2}\dfrac{\vec r}{r}$.</li>
<li><b>Lưỡng cực</b> ($\vec p_e=q\vec l$), điểm trên trung trực: $E=2E_1\cos\alpha=\dfrac{ql}{4\pi\varepsilon\varepsilon_0r_1^3}=\dfrac{p_e}{4\pi\varepsilon\varepsilon_0r_1^3}$.</li>
<li><b>Dây dài vô hạn:</b> $dq=\lambda dx$, $x=r\tan\alpha\Rightarrow dx=\dfrac{r\,d\alpha}{\cos^2\alpha}$, chỉ thành phần vuông góc dây còn lại:
$$E=\int_{-\pi/2}^{\pi/2}\frac{\lambda\cos\alpha\,d\alpha}{4\pi\varepsilon\varepsilon_0r}=\frac{\lambda}{2\pi\varepsilon\varepsilon_0r}$$</li>
<li><b>Vành tròn</b> (điểm trên trục cách tâm h): $dq=\dfrac{q}{2\pi}d\varphi$, $\cos\varphi'=\dfrac{h}{\sqrt{r^2+h^2}}$, chỉ thành phần dọc trục còn lại:
$$E=\frac{qh}{4\pi\varepsilon\varepsilon_0(r^2+h^2)^{3/2}}$$</li>
<li><b>Đĩa tròn:</b> chia thành các vành bán kính r, $dq=\sigma\,2\pi r\,dr$:
$$E=\int_0^R\frac{\sigma\,2\pi h\,r\,dr}{4\pi\varepsilon\varepsilon_0(r^2+h^2)^{3/2}}=\frac{\sigma}{2\varepsilon\varepsilon_0}\left(1-\frac{h}{\sqrt{R^2+h^2}}\right)$$
Khi $R\to\infty$ thu được mặt phẳng vô hạn: $E=\dfrac{\sigma}{2\varepsilon\varepsilon_0}$.</li></ul>`},
{n:3,q:'Phát biểu và chứng minh định lý Ostrogradski–Gauss. Áp dụng cho mặt cầu, mặt phẳng vô hạn, hai mặt phẳng trái dấu, mặt trụ dài vô hạn mang điện đều.',a:r`<ul>
<li><b>Phát biểu:</b> điện thông qua một mặt kín bằng tổng đại số các điện tích chứa trong mặt đó: $\oint_S\vec D\,d\vec S=\sum q_i$.</li>
<li><b>Chứng minh (với điện tích điểm):</b> $d\varphi_e=\vec D\,d\vec S=D_n\,dS$. Với mặt cầu tâm q, bán kính r có $D=\dfrac{q}{4\pi r^2}$ nên $\varphi_e=\dfrac{q}{4\pi r^2}4\pi r^2=q$. Hệ nhiều điện tích suy ra bằng chồng chất.</li>
<li><b>Mặt cầu mang điện đều</b> (r > R): $D\cdot4\pi r^2=q\Rightarrow E=\dfrac{q}{4\pi\varepsilon\varepsilon_0r^2}$; bên trong (r < R): $E=0$.</li>
<li><b>Mặt phẳng vô hạn</b> (mặt Gauss hình trụ, thông lượng qua mặt bên bằng 0): $2D\,S=\sigma S\Rightarrow D=\dfrac\sigma2$, $E=\dfrac{\sigma}{2\varepsilon\varepsilon_0}$.</li>
<li><b>Hai mặt phẳng trái dấu:</b> giữa hai mặt $D_1,D_2$ cùng chiều nên $E=\dfrac{\sigma}{\varepsilon\varepsilon_0}$; ngoài hai mặt $E=0$.</li>
<li><b>Mặt trụ dài vô hạn</b> (mặt Gauss trụ bán kính r, dài l): $D\cdot2\pi rl=\lambda l\Rightarrow E=\dfrac{\lambda}{2\pi\varepsilon\varepsilon_0r}$.</li></ul>`},
{n:4,q:'Tính công của lực tĩnh điện. Từ đó chứng tỏ trường tĩnh điện là trường thế.',a:r`<ul>
<li>$dA=\vec F\,d\vec s=q_0\vec E\,d\vec s=\dfrac{q_0q}{4\pi\varepsilon\varepsilon_0r^2}\,dr$ (vì $ds\cos\alpha=dr$).</li>
<li>$A_{MN}=\displaystyle\int_{r_M}^{r_N}\frac{q_0q}{4\pi\varepsilon\varepsilon_0}\frac{dr}{r^2}=\frac{q_0q}{4\pi\varepsilon\varepsilon_0r_M}-\frac{q_0q}{4\pi\varepsilon\varepsilon_0r_N}$.</li>
<li>Công chỉ phụ thuộc điểm đầu và điểm cuối, không phụ thuộc dạng đường đi. Với đường cong kín, $A=q_0\oint\vec E\,d\vec s=0\Rightarrow\oint\vec E\,d\vec s=0$. Vậy trường tĩnh điện là <b>trường thế</b>.</li></ul>`},
{n:5,q:'Dẫn ra công thức thế năng của điện tích trong điện trường. Định nghĩa, ý nghĩa của điện thế và hiệu điện thế. Định nghĩa và tính chất của mặt đẳng thế.',a:r`<ul>
<li><b>Thế năng:</b> công của lực tĩnh điện bằng độ giảm thế năng: $A_{MN}=W_M-W_N$. Với điện tích điểm q: $W=\dfrac{q_0q}{4\pi\varepsilon\varepsilon_0r}+C$, chọn $W_\infty=0\Rightarrow C=0$. Hệ điện tích: $W=\sum\dfrac{q_0q_i}{4\pi\varepsilon\varepsilon_0r_i}$. Tổng quát $W_M=\int_M^\infty q_0\vec E\,d\vec s$.</li>
<li><b>Điện thế:</b> $V=W/q_0$, chỉ phụ thuộc điện tích gây trường và vị trí điểm xét. Về trị số bằng công của lực tĩnh điện khi dịch chuyển một đơn vị điện tích dương từ điểm đó ra vô cùng.</li>
<li><b>Hiệu điện thế</b> $V_M-V_N$ bằng công của lực tĩnh điện khi dịch chuyển một đơn vị điện tích dương từ M đến N.</li>
<li><b>Mặt đẳng thế</b> là quỹ tích các điểm cùng điện thế. Tính chất: không cắt nhau; công trên mặt đẳng thế bằng 0; $\vec E$ vuông góc với mặt đẳng thế.</li></ul>`},
{n:6,q:'Mối liên hệ giữa cường độ điện trường và điện thế. Áp dụng cho hai mặt phẳng song song trái dấu, mặt cầu, mặt trụ.',a:r`<ul>
<li>$dA=q_0\vec E\,d\vec s=-q_0\,dV\Rightarrow dV=-\vec E\,d\vec s$, nên $E_s=-\dfrac{dV}{ds}$.</li>
<li>Kết luận: $\vec E$ hướng theo chiều điện thế giảm; hình chiếu của $\vec E$ trên một phương bằng độ giảm điện thế trên một đơn vị dài của phương đó.</li>
<li><b>Hai mặt phẳng song song</b> (cách nhau d, $E=\frac{\sigma}{\varepsilon\varepsilon_0}$): $V_1-V_2=Ed=\dfrac{\sigma d}{\varepsilon\varepsilon_0}$.</li>
<li><b>Mặt cầu:</b> $-dV=\dfrac{q\,dr}{4\pi\varepsilon\varepsilon_0r^2}\Rightarrow V_1-V_2=\dfrac{q}{4\pi\varepsilon\varepsilon_0}\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$. Cho $R_1=R$, $R_2=\infty$: $V=\dfrac{q}{4\pi\varepsilon\varepsilon_0R}$.</li>
<li><b>Mặt trụ</b> ($E=\frac{\lambda}{2\pi\varepsilon\varepsilon_0r}=\frac{\sigma R}{\varepsilon\varepsilon_0r}$): $V_1-V_2=\dfrac{\lambda}{2\pi\varepsilon\varepsilon_0}\ln\dfrac{R_2}{R_1}$.</li></ul>`}
],
ex:[
{n:1,q:'Tụ phẳng nằm ngang, đường sức hướng từ trên xuống, $d=2$ cm, $U=10$ V. Hạt bụi $m=2\\cdot10^{-7}$ g nằm cân bằng chính giữa. $g=10$ m/s². (a) Tính điện tích hạt bụi. (b) Điện áp đột ngột giảm một nửa: hạt chuyển động về phía nào, sau bao lâu tới bản cực, vận tốc khi chạm?',a:r`<p><b>a)</b> Cân bằng: lực điện hướng lên, mà $\vec E$ hướng xuống nên hạt mang điện <b>âm</b>.
$$|q|=\frac{mgd}{U}=\frac{2\cdot10^{-10}\cdot10\cdot0{,}02}{10}=4\cdot10^{-12}\ \mathrm C$$</p>
<p><b>b)</b> Lực điện (hướng lên) giảm còn một nửa nên nhỏ hơn trọng lực, hạt rơi xuống về phía bản âm (bản dưới):
$$a=g-\frac{qU'}{md}=10-5=5\ \mathrm{m/s^2}$$
Quãng đường $d/2=\dfrac{at^2}{2}\Rightarrow t=\sqrt{d/a}\approx0{,}063$ s; $v=at\approx0{,}32$ m/s.</p>`},
{n:2,q:'Từ bản dương của tụ phẳng, một electron bay ra với vận tốc đầu $v_0$ dọc đường sức. $U=1{,}82$ V, $d=4$ cm, $m_e=9{,}1\\cdot10^{-31}$ kg, $|e|=1{,}6\\cdot10^{-19}$ C. (a) $v_0$ nhỏ nhất để tới bản âm. (b) Với $v_0=4\\cdot10^5$ m/s, electron lại gần bản âm nhất bao nhiêu và sau bao lâu thì quay lại bản dương?',a:r`<p><b>a)</b> Cần $\dfrac{mv_0^2}{2}\ge eU\Rightarrow v_0\ge\sqrt{\dfrac{2eU}{m}}=8\cdot10^5$ m/s.</p>
<p><b>b)</b> $a=\dfrac{|e|U}{md}=8\cdot10^{12}$ m/s² (giảm tốc). Quãng đường đi được trước khi dừng: $S=\dfrac{v_0^2}{2a}=0{,}01$ m $=1$ cm, nên cách bản âm gần nhất $d'=4-1=3$ cm. Thời gian quay lại bản dương: $t=\dfrac{2v_0}{a}=10^{-7}$ s.</p>`},
{n:3,q:'Ba con lắc đơn giống nhau, $m=10$ g, dây $l=20$ cm, $g=10$ m/s², $k=9\\cdot10^9$. (a) Treo hai con lắc cùng điểm O, tích điện q như nhau, góc giữa hai dây là 60°. Tính q. (b) Treo cả ba vào O, tích điện Q như nhau, chúng tạo thành tam giác đều cạnh $a=10$ cm. Tính Q.',a:r`<p><b>a)</b> Góc 60° nên khoảng cách hai quả cầu $r=l=20$ cm. Cân bằng: $\dfrac FP=\tan30^\circ\Rightarrow\dfrac{kq^2}{r^2}=mg\tan30^\circ$
$$|q|=r\sqrt{\frac{mg\tan30^\circ}{k}}=5\cdot10^{-7}\ \mathrm C$$</p>
<p><b>b)</b> Hợp lực của hai lực đẩy: $F_{12}=2F_1\cos30^\circ=\sqrt3\,\dfrac{kQ^2}{a^2}$. Góc lệch dây: $\sin\alpha=\dfrac{a/\sqrt3}{l}=\dfrac{\sqrt3}{6}$. Cân bằng: $\tan\alpha=\dfrac{F_{12}}{mg}$
$$|Q|=a\sqrt{\frac{mg\tan\alpha}{\sqrt3\,k}}\approx1{,}39\cdot10^{-7}\ \mathrm C$$</p>`},
{n:4,q:'Vòng dây tròn bán kính R tích điện đều Q > 0 trong chân không. (a) Xác định phương, chiều, độ lớn của $\\vec E$ tại M trên trục, cách tâm x. (b) R = 6 cm, x = 8 cm, Q = 2 nC.',a:r`<p><b>a)</b> Chia vòng thành $dQ$. Do đối xứng, thành phần vuông góc trục triệt tiêu. $\vec E$ nằm trên trục, hướng ra xa vòng:
$$E=\int\frac{k\,dQ}{r^2}\cos\alpha=\frac{kQx}{(x^2+R^2)^{3/2}}$$</p>
<p><b>b)</b> $E=\dfrac{9\cdot10^9\cdot2\cdot10^{-9}\cdot0{,}08}{(0{,}08^2+0{,}06^2)^{3/2}}=1440$ V/m.</p>`},
{n:5,q:'Đĩa tròn bán kính R, tích điện đều σ. Xác định $\\vec E$ tại M trên trục, cách tâm h. Suy ra E của mặt phẳng vô hạn.',a:r`<p>Chia đĩa thành các vành khăn bán kính x, bề rộng dx: $dq=\sigma\,2\pi x\,dx$, và (theo bài 4) $dE=\dfrac{dq\,h}{4\pi\varepsilon_0\varepsilon(x^2+h^2)^{3/2}}$. $\vec E$ nằm trên trục, hướng ra xa đĩa.
$$E=\frac{\sigma h}{4\varepsilon_0\varepsilon}\int_0^R\frac{2x\,dx}{(x^2+h^2)^{3/2}}=\frac{\sigma}{2\varepsilon_0\varepsilon}\left(1-\frac{h}{\sqrt{R^2+h^2}}\right)$$
Khi $R\to\infty$: $E=\dfrac{\sigma}{2\varepsilon_0\varepsilon}$.</p>`},
{n:6,q:'Thanh dài L tích điện đều Q > 0 trong chân không. (a) Tìm $\\vec E$ tại M trên đường thẳng chứa thanh, cách đầu gần d. (b) L = 8 cm, d = 2 cm, Q = 6 nC.',a:r`<p><b>a)</b> $\lambda=Q/L$, $dq=\lambda dx$, x tính từ M:
$$E=\int_d^{L+d}\frac{\lambda\,dx}{4\pi\varepsilon_0x^2}=\frac{\lambda}{4\pi\varepsilon_0}\left(\frac1d-\frac1{d+L}\right)=\frac{Q}{4\pi\varepsilon_0d(d+L)}$$
Hướng ra xa thanh.</p>
<p><b>b)</b> $E=\dfrac{9\cdot10^9\cdot6\cdot10^{-9}}{0{,}02\cdot0{,}10}=27\cdot10^3$ V/m.</p>`},
{n:7,q:'Mặt cầu kim loại tâm O, bán kính $b=9$ cm, điện tích $Q_1=-4\\cdot10^{-9}$ C. Bên trong, quả cầu rắn bán kính $a=5$ cm, $Q_2=8\\cdot10^{-9}$ C phân bố đều theo thể tích, đồng tâm. Dùng O–G tính E tại $r_1=4$ cm, $r_2=6$ cm, $r_3=10$ cm.',a:r`<ul>
<li>$r_1<a$: $D\cdot4\pi r_1^2=\left(\dfrac{r_1}{a}\right)^3Q_2\Rightarrow E_1=\dfrac{Q_2r_1}{4\pi\varepsilon_0a^3}=2{,}3\cdot10^4$ V/m.</li>
<li>$a<r_2<b$: $D\cdot4\pi r_2^2=Q_2\Rightarrow E_2=\dfrac{Q_2}{4\pi\varepsilon_0r_2^2}=2\cdot10^4$ V/m.</li>
<li>$r_3>b$: $D\cdot4\pi r_3^2=Q_1+Q_2\Rightarrow E_3=\dfrac{Q_1+Q_2}{4\pi\varepsilon_0r_3^2}=3600$ V/m.</li></ul>`},
{n:8,q:'Hai mặt cầu kim loại bán kính $R_1=r$ và $R_2=10r$ nối với nhau bằng dây dẫn dài. Trước khi nối, quả lớn có điện tích dương Q, quả nhỏ chưa tích điện. Tìm điện tích mỗi quả sau khi nối.',a:r`<p>Nối dây thì điện thế hai quả bằng nhau: $\dfrac{Q_1}{R_1}=\dfrac{Q_2}{R_2}\Rightarrow\dfrac{Q_1}{Q_2}=\dfrac1{10}$. Cùng với $Q_1+Q_2=Q$:
$$Q_1=\frac Q{11},\qquad Q_2=\frac{10Q}{11}$$</p>`},
{n:9,q:'Mặt cầu kim loại cô lập tích điện Q trong chân không. (a) Dùng O–G tìm E tại A cách tâm $r_A$ (ngoài mặt cầu). (b) Hiệu điện thế giữa A, B cách tâm $r_A<r_B$. Số liệu: Q = 5 nC, $r_B=2r_A=10$ cm.',a:r`<p><b>a)</b> $D\cdot4\pi r_A^2=Q\Rightarrow E=\dfrac{kQ}{r_A^2}$.</p>
<p><b>b)</b> $V_A-V_B=kQ\left(\dfrac1{r_A}-\dfrac1{r_B}\right)=9\cdot10^9\cdot5\cdot10^{-9}\left(\dfrac1{0{,}05}-\dfrac1{0{,}1}\right)=450$ V.</p>`}
]
});
