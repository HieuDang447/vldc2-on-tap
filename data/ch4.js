CH.push({
id:'ch4',title:'Chương 4 – Từ trường',pages:'tr. 45–70',
theory:[
{h:'Từ trường của dòng điện',items:[
 {t:'Biot–Savart–Laplace (phần tử dòng)',f:r`$$dB=\frac{\mu_0\mu}{4\pi}\frac{I\,dl\sin\theta}{r^2},\qquad \vec B=\mu_0\mu\vec H$$`},
 {t:'Dòng thẳng hữu hạn',f:r`$$B=\frac{\mu_0\mu I}{4\pi R}(\cos\theta_1-\cos\theta_2),\qquad H=\frac{I}{4\pi R}(\cos\theta_1-\cos\theta_2)$$`},
 {t:'Dòng thẳng dài vô hạn',f:r`$$B=\frac{\mu_0\mu I}{2\pi R},\qquad H=\frac{I}{2\pi R}$$`},
 {t:'Vòng dây tròn, điểm trên trục cách tâm h',f:r`$$B=\frac{\mu_0\mu IR^2}{2(R^2+h^2)^{3/2}},\qquad B_{\text{tâm}}=\frac{\mu_0\mu I}{2R}\quad(\vec P_m=I\vec S)$$`},
 {t:'Cuộn xuyến và ống dây thẳng dài',f:r`$$H=\frac{nI}{2\pi r}\ (\text{xuyến, }n=\text{số vòng}),\qquad H=n_0I\ (\text{ống dài, }n_0=N/l)$$`}
]},
{h:'Từ thông, Gauss, Ampere',items:[
 {t:'Từ thông',f:r`$$\Phi_m=\int_S\vec B\,d\vec S=\int_SB\,dS\cos\alpha\quad(\text{đơn vị Wb})$$`},
 {t:'Gauss cho từ trường',f:r`$$\oint_S\vec B\,d\vec S=0$$`},
 {t:'Định lý Ampere về dòng điện toàn phần',f:r`$$\oint_C\vec H\,d\vec l=\sum I_i$$ Dấu dòng điện theo quy tắc bàn tay phải so với chiều lấy tích phân.`}
]},
{h:'Lực từ',items:[
 {t:'Lực Ampere',f:r`$$d\vec F=I\,d\vec l\times\vec B,\qquad dF=IB\,dl\sin\alpha$$`},
 {t:'Hai dòng thẳng song song (chiều dài l, cách d)',f:r`$$F=\frac{\mu_0\mu I_1I_2\,l}{2\pi d}$$ Cùng chiều thì hút, ngược chiều thì đẩy.`},
 {t:'Công của lực từ, năng lượng khung',f:r`$$A=I\,\Delta\Phi_m=I(\Phi_{m2}-\Phi_{m1}),\qquad W_m=-\vec P_m\cdot\vec B$$`},
 {t:'Lực Lorentz',f:r`$$\vec F_L=q\vec v\times\vec B,\qquad F_L=|q|vB\sin\alpha$$ Không sinh công, chỉ đổi hướng vận tốc.`}
]},
{h:'Hạt mang điện trong từ trường đều',items:[
 {t:'v ⊥ B: quỹ đạo tròn',f:r`$$R=\frac{mv}{|q|B},\quad T=\frac{2\pi m}{|q|B},\quad\omega=\frac{|q|B}{m}$$ Chu kỳ không phụ thuộc vận tốc.`},
 {t:'v hợp với B một góc α: đường đinh ốc',f:r`$$R=\frac{mv\sin\alpha}{|q|B},\quad h=v_\parallel T=\frac{2\pi mv\cos\alpha}{|q|B}$$`},
 {t:'Chuyển động thẳng trong E ⊥ B',f:r`$$qE=qvB\ \Rightarrow\ v=\frac EB$$`}
]},
{h:'Dòng điện',items:[
 {t:'Mật độ dòng, định luật Ohm vi phân',f:r`$$j=\frac{dI}{dS_n},\quad\vec j=\sigma\vec E,\quad\sigma=\frac1\rho\quad(j=n_0ev)$$`},
 {t:'Suất điện động tổng quát',f:r`$$\xi=\oint_C\vec E^*\cdot d\vec s$$`}
]}
],
mcq:[
{n:48,q:'Cường độ từ trường của dòng điện thẳng dài vô hạn tại điểm cách dòng điện r (cường độ dòng I):',o:['$H=\\dfrac{I}{2\\pi r}$','$H=\\dfrac{I}{\\pi r}$','$H=\\dfrac{\\mu_0I}{\\pi r}$','$H=\\dfrac{\\mu_0I}{2\\pi r}$'],a:'A',note:'Phương án A trong PDF bị mất chữ I ở tử số; mình sửa lại thành $I/(2\\pi r)$ theo công thức đúng.'},
{n:49,q:'Đồ thị của từ trường tạo bởi dây dẫn thẳng dài vô hạn theo khoảng cách tới dây là:',o:['Đường tròn','Đường thẳng','Đường hyperbol','Đường parabol'],a:'C',e:'$H\\propto1/r$ nên đồ thị là hyperbol.'},
{n:50,q:'Biểu thức định lý Ampere:',o:['$\\oint H\\,dl=0$','$\\oint H\\,dl=\\mu_0\\sum I$','$\\oint B\\,dl=0$','$\\oint B\\,dl=\\mu_0\\sum I$'],a:'D'},
{n:51,q:'Trong định lý Ampere, dấu của dòng điện được xác định theo quy tắc:',o:['Bàn tay phải: uốn các ngón tay phải theo chiều lấy tích phân dọc đường kín, ngón cái choãi ra cho chiều dòng điện đóng góp dương.','Bàn tay phải: ngón cái choãi ra cho chiều dòng điện đóng góp âm.','Bàn tay trái: ngón cái choãi ra cho chiều dòng điện đóng góp dương.','Bàn tay trái: ngón cái choãi ra cho chiều dòng điện đóng góp âm.'],a:'A'},
{n:52,q:'Biểu thức từ thông (θ là góc giữa pháp tuyến $\\vec n$ của S và $\\vec B$):',o:['$\\varphi=BS$','$\\varphi=BS\\cos\\theta$','$\\varphi=BS\\sin\\theta$','$\\varphi=BS\\theta$'],a:'B'},
{n:53,q:'Phát biểu nào SAI? Từ trường có ở xung quanh:',o:['Các dòng điện','Các nam châm','Các điện tích đứng yên','Các vật nhiễm từ'],a:'C'},
{n:54,q:'Phát biểu nào không đúng về từ thông?',o:['Biểu thức định nghĩa $\\Phi=BS\\cos\\alpha$.','Đơn vị là Vêbe (Wb).','Từ thông đối với một mặt là tích phân mặt của cảm ứng từ trên toàn mặt đó.','Từ thông là đại lượng có hướng.'],a:'D',e:'Từ thông là đại lượng vô hướng (đại số).'},
{n:55,q:'Phát biểu nào KHÔNG đúng?',o:['Từ thông là một đại lượng vô hướng.','Từ thông qua mặt phẳng khung dây bằng 0 khi các đường sức từ song song với mặt phẳng khung.','Từ thông qua một mặt kín luôn khác 0.','Từ thông đối với một mặt kín bất kì bằng không.'],a:'C',src:'D',why:'Phát biểu C (từ thông qua mặt kín luôn khác 0) mới sai, vì định lý Gauss cho từ trường cho $\\oint\\vec B\\,d\\vec S=0$; còn D là phát biểu đúng.'},
{n:56,q:'Đơn vị của từ thông có thể là:',o:['T/m','T·m','T/m²','T·m²'],a:'D'},
{n:57,q:'Biểu thức định lý Gauss đối với từ trường:',o:['$\\oint B\\,dS=\\sum I/\\mu_0$','$\\oint B\\,dS=\\sum I$','$\\oint B\\,dS=\\sum q/\\varepsilon_0$','$\\oint B\\,dS=0$'],a:'D'},
{n:58,q:'Từ thông qua khung dây diện tích S trong từ trường đều đạt cực đại khi:',o:['các đường sức từ vuông góc với mặt phẳng khung.','các đường sức từ song song với mặt phẳng khung.','các đường sức từ hợp với mặt phẳng khung góc 0°.','các đường sức từ hợp với mặt phẳng khung góc 60°.'],a:'A'},
{n:59,q:'Biểu thức mô tả lực từ tác dụng lên dòng điện đặt trong từ trường:',o:['$\\vec F=q\\vec v\\times\\vec B$','$F=Bqv\\sin\\theta$','$\\vec F=I\\vec l\\times\\vec B$','$F=IlB\\cos\\theta$'],a:'C'},
{n:60,q:'Lực từ tác dụng lên dòng điện đặt trong từ trường. Phát biểu đúng:',o:['$\\vec F;\\vec B;\\vec l$ theo thứ tự hợp thành tam diện thuận.','$\\vec B;\\vec F;\\vec l$ theo thứ tự hợp thành tam diện thuận.','$\\vec l;\\vec F;\\vec B$ theo thứ tự hợp thành tam diện thuận.','$\\vec l;\\vec B;\\vec F$ theo thứ tự hợp thành tam diện thuận.'],a:'D'},
{n:61,q:'Phát biểu đúng:',o:['Hai dây dẫn có dòng điện cùng chiều thì đẩy nhau.','Hai dây dẫn có dòng điện cùng chiều thì hút nhau.','Hai dây dẫn có dòng điện ngược chiều thì hút nhau.','Hai dây dẫn có dòng điện thì không hút cũng không đẩy nhau.'],a:'B'},
{n:62,q:'Hai dòng điện song song, chiều dài l, cách nhau d, cường độ $I_1,I_2$. Lực do dòng $I_2$ tác dụng lên đoạn dài l của dòng $I_1$:',o:['$F=\\dfrac{\\mu_0I_1I_2}{2\\pi d}l$','$F=\\dfrac{\\mu_0I_1I_2}{\\pi d}l$','$F=\\dfrac{\\mu_0I_1I_2}{4\\pi d}l$','$F=\\dfrac{\\mu_0I_1I_2}{2\\pi l}d$'],a:'A'},
{n:63,q:'Cuộn dây N vòng, diện tích mỗi vòng S, đặt trong từ trường đều B, dòng điện I. Mômen lực từ lớn nhất tác dụng lên cuộn dây:',o:['$NISB$','$NIS$','$BIS$','$0$'],a:'A'},
{n:64,q:'Về đường cảm ứng từ, phát biểu nào SAI?',o:['Đường cảm ứng từ có tiếp tuyến tại mỗi điểm trùng với phương của $\\vec B$ tại điểm đó.','Tập hợp các đường cảm ứng từ cho cảm nhận trực quan về phân bố từ trường.','Độ lớn của $\\vec B$ tỉ lệ thuận với mật độ đường cảm ứng từ tại nơi khảo sát.','Nơi nào các đường cảm ứng từ đồng dạng với nhau thì tại đó có từ trường đều.'],a:'D',e:'Từ trường đều khi các đường cảm ứng từ song song, cách đều.'},
{n:65,q:'Các đường cảm ứng từ của dòng điện thẳng dài vô hạn KHÔNG có đặc điểm nào sau đây?',o:['Là những đường tròn đồng tâm.','Có chiều xác định theo quy tắc nắm tay phải.','Nằm trong các mặt phẳng vuông góc với dòng điện.','Chúng đồng dạng với nhau.'],a:'A',note:'Đề mơ hồ: cả bốn đặc điểm đều đúng với dòng thẳng dài. Làm theo đáp án gốc (A) và hỏi lại giảng viên nếu cần.'},
{n:66,q:'Đoạn dây thẳng có dòng điện I đặt trong từ trường. Chọn phát biểu đúng:',o:['Đoạn dây luôn bị lực từ tác dụng.','Lực từ có phương hợp với dây một góc bất kì.','Chiều của lực từ luôn xác định theo quy tắc bàn tay trái.','Lực có phương song song với dây dẫn.'],a:'C'},
{n:67,q:'Đoạn dây thẳng có dòng I, đặt trong từ trường đều và vuông góc với đường sức. Lực từ có phương:',o:['song song với các đường cảm ứng từ.','song song với dây dẫn.','vuông góc với dây dẫn và song song với các đường cảm ứng từ.','vuông góc với dây dẫn và vuông góc với đường cảm ứng từ.'],a:'D'},
{n:68,q:'Từ thông $\\Phi_m$ gửi qua mặt (S) cho biết:',o:['từ trường tại (S) mạnh hay yếu.','số đường cảm ứng từ gửi qua mặt (S) nhiều hay ít.','trong mặt (S) có nam châm hay không.','phân bố từ trường tại mặt (S).'],a:'B'},
{n:69,q:'Đường cảm ứng từ gây bởi nam châm thẳng có đặc điểm:',o:['Có chiều đi ra ở cực S và đi vào cực N.','Là đường khép kín.','Là đường tròn nằm trong mặt phẳng vuông góc với trục nam châm.','Là đường tròn nằm trong mặt phẳng chứa trục nam châm.'],a:'B'},
{n:70,q:'Mặt kín (S) bất kì trong không gian có từ trường. Phát biểu đúng:',o:['Nếu có một đường cảm ứng từ chui vào (S) thì nó sẽ chui ra khỏi (S).','Nếu trong mặt kín có nam châm thì đường cảm ứng từ chui ra khỏi (S) sẽ đi ra xa mà không chui vào.','Từ thông gửi qua (S) khác không nếu trong mặt kín có nam châm.','Từ thông gửi qua mặt kín bất kì bằng tổng các dòng điện xuyên qua mặt kín.'],a:'A'},
{n:71,q:'Bắn hạt điện tích q vào từ trường đều theo phương vuông góc với đường sức. Nhìn theo hướng của đường sức từ, ta thấy q:',o:['quay cùng chiều kim đồng hồ nếu q > 0 và ngược chiều nếu q < 0.','quay ngược chiều kim đồng hồ nếu q > 0 và cùng chiều nếu q < 0.','luôn quay cùng chiều kim đồng hồ.','luôn quay ngược chiều kim đồng hồ.'],a:'B'},
{n:72,q:'Bắn một điện tích q vào từ trường không đều. Phát biểu nào SAI?',o:['Tốc độ chuyển động của q không đổi.','Động năng của q không đổi.','Lực Lorentz tác dụng lên q có độ lớn không đổi.','Động lượng của q có độ lớn không đổi.'],a:'C',e:'Lực Lorentz không sinh công nên tốc độ, động năng không đổi; nhưng B thay đổi theo vị trí nên độ lớn lực đổi.'},
{n:73,q:'Electron bay vào từ trường đều với vận tốc v vuông góc $\\vec B$. Nhận xét nào KHÔNG đúng?',o:['Chu kỳ quay không phụ thuộc vào vận tốc.','Quỹ đạo là đường tròn.','Chu kỳ tỉ lệ nghịch với vận tốc.','Chu kỳ tỉ lệ thuận với gia tốc.'],a:'C',src:'A',why:'Phát biểu A là đúng ($T=2\\pi m/eB$ không phụ thuộc v). Các phát biểu không đúng là C và D, nên đề có vẻ lỗi.'},
{n:74,q:'Điện trường không đổi E hướng theo trục z, từ trường B hướng theo trục x. Điện tích $q>0$ khối lượng m bắt đầu chuyển động theo trục y với vận tốc v (bỏ qua trọng lực). Điện tích chuyển động thẳng khi v bằng:',o:['$E/B$','$qEB/m$','$mEB$','$EB/m$'],a:'A',e:'Chuyển động thẳng khi lực điện cân bằng lực Lorentz: $qE=qvB$.'},
{n:75,q:'Electron chuyển động trong từ trường đều, vận tốc vuông góc cảm ứng từ. Quỹ đạo là:',o:['Đường elip.','Đường thẳng.','Đường tròn.','Đường xoắn ốc.'],a:'C'},
{n:76,q:'Cường độ từ trường tại tâm một vòng dây tròn là H khi hiệu điện thế hai đầu vòng dây là U. Nếu bán kính vòng dây tăng gấp đôi nhưng H tại tâm không đổi thì hiệu điện thế hai đầu vòng dây phải:',o:['Tăng 2 lần.','Giảm 2 lần.','Giảm 4 lần.','Tăng 4 lần.'],a:'D',e:'$H=\\dfrac{I}{2R}$ nên R gấp đôi thì cần I gấp đôi. Chiều dài dây gấp đôi nên điện trở gấp đôi, $U=IR_{dây}$ tăng 4 lần.'},
{n:77,q:'Electron bay vào từ trường đều với vận tốc v vuông góc $\\vec B$. Nhận xét nào KHÔNG đúng?',o:['Quỹ đạo là đường tròn.','Bán kính quỹ đạo tỉ lệ thuận với vận tốc.','Chu kỳ quay tỉ lệ nghịch với vận tốc.','Chu kỳ quay không phụ thuộc vào vận tốc.'],a:'C'},
{n:78,q:'Quan hệ giữa vectơ cảm ứng từ $\\vec B$ và vectơ cường độ từ trường $\\vec H$:',o:['$\\vec H=\\mu\\mu_0\\vec B$','$\\vec H=\\dfrac{\\vec B}{\\mu\\mu_0}$','$\\vec B=\\dfrac{\\vec H}{\\mu\\mu_0}$','$\\dfrac{\\vec B}{\\vec H}=\\dfrac1{\\mu\\mu_0}$'],a:'B'},
{n:79,q:'Vectơ cường độ từ trường gây bởi yếu tố dòng $I\\,d\\vec l$ KHÔNG có đặc điểm nào sau đây?',o:['Phương vuông góc với mặt phẳng chứa $I\\,d\\vec l$ và điểm khảo sát.','Chiều theo quy tắc “cái đinh ốc”.','Độ lớn $dH=\\mu_0\\dfrac{Idl\\sin\\varphi}{4\\pi^2}$.','Điểm đặt tại điểm khảo sát.'],a:'C',e:'Đúng là $dH=\\dfrac{I\\,dl\\sin\\varphi}{4\\pi r^2}$ (với $dB=\\mu_0\\mu\\,dH$).'},
{n:80,q:'Về vectơ cảm ứng từ B do dòng thẳng dài vô hạn I gây ra tại M cách dòng h, phát biểu nào SAI?',o:['Phương: nằm trong mặt phẳng chứa dòng điện I và điểm M.','Chiều theo quy tắc nắm tay phải.','Độ lớn $B=\\dfrac{\\mu\\mu_0I}{2\\pi h}$.','Điểm đặt tại điểm khảo sát.'],a:'A',e:'$\\vec B$ vuông góc với mặt phẳng chứa dòng điện và M (đường cảm ứng từ là các đường tròn).'},
{n:81,q:'Về vectơ B do dòng I trong vòng dây tròn bán kính R gây ra tại M trên trục, cách tâm h, phát biểu nào SAI?',o:['Phương là trục của vòng dây.','Chiều luôn hướng xa tâm O.','Độ lớn $B=\\dfrac{\\mu\\mu_0IR^2}{2(R^2+h^2)^{3/2}}$.','Điểm đặt tại điểm khảo sát.'],a:'B',e:'Chiều xác định theo quy tắc nắm tay phải, phụ thuộc chiều dòng điện.'},
{n:82,q:'Ống dây hình xuyến có dòng điện I. Kết luận đúng:',o:['Bên ngoài ống dây không có từ trường.','Từ trường bên trong ống dây là từ trường đều.','$\\vec H$ luôn có phương qua tâm ống dây.','Độ lớn tỉ lệ nghịch với mật độ vòng dây.'],a:'A'},
{n:83,q:'Cường độ từ trường H trong lòng ống dây thẳng dài (solenoid):',o:['Có phương vuông góc trục ống dây.','Thay đổi theo khoảng cách từ điểm khảo sát tới trục.','Tỉ lệ nghịch với mật độ vòng dây.','Là từ trường đều.'],a:'D'},
{n:84,q:'Ba dây dẫn thẳng song song, vuông góc mặt phẳng hình vẽ, có dòng $I_1,I_2,I_3$. $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ sẽ chuyển động:',o:['Lên trên.','Xuống dưới.','Sang phải.','Sang trái.'],a:'D',fig:54,note:'Cần hình vẽ trong PDF (trang 54). Đáp án theo bảng gốc.'},
{n:85,q:'Ba dây dẫn thẳng song song, vuông góc mặt phẳng hình vẽ, có dòng $I_1,I_2,I_3$. $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ sẽ chuyển động:',o:['Lên trên.','Xuống dưới.','Sang phải.','Sang trái.'],a:'B',fig:54,note:'Cần hình vẽ trong PDF (trang 54). Đáp án theo bảng gốc.'}
],
essay:[
{n:11,q:'Định nghĩa, đặc điểm, ý nghĩa của vectơ mật độ dòng điện. Chứng minh định luật Ohm dạng vi phân. Biểu thức suất điện động tổng quát.',a:r`<ul>
<li><b>Mật độ dòng điện $\vec j$:</b> hướng là hướng chuyển động của hạt dương; độ lớn $j=\dfrac{dI}{dS_n}$ (A/m²). Đặc trưng cho độ mạnh và chiều của dòng điện tại từng điểm.</li>
<li><b>Ohm vi phân:</b> xét khối trụ nhỏ dài dl, đáy $dS_n$: $dI=\dfrac{V-(V+dV)}{R}=\dfrac{E\,dl}{\rho\,dl/dS_n}=\dfrac{E}{\rho}dS_n$. Vậy $j=\dfrac E\rho=\sigma E$, tức $\vec j=\sigma\vec E$ với $\sigma=1/\rho$ là điện dẫn suất.</li>
<li><b>Suất điện động:</b> công của lực tổng hợp khi chuyển q một vòng kín $A=\oint q(\vec E+\vec E^*)d\vec s$. Vì $\oint\vec E\,d\vec s=0$ nên $\xi=\dfrac Aq=\oint_C\vec E^*d\vec s$.</li></ul>`},
{n:12,q:'Tương tác từ là gì? Nội dung định luật Ampere. Định nghĩa từ trường. Đặc điểm của vectơ cảm ứng từ.',a:r`<ul>
<li><b>Tương tác từ:</b> tương tác giữa nam châm với nam châm, nam châm với dòng điện, hai dòng điện với nhau (do lực từ).</li>
<li><b>Định luật Ampere (chân không):</b> lực do $I\,d\vec l$ tác dụng lên $I'd\vec l'$: $dF'=\dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\theta\;I'dl'\sin\theta'}{r^2}$, $\mu_0=4\pi\cdot10^{-7}$ H/m. Phương vuông góc với mặt phẳng chứa $I'd\vec l'$ và $\vec n$; chiều sao cho $d\vec l',\vec n,d\vec F'$ là tam diện thuận. Dạng vectơ: $d\vec F'=\dfrac{\mu_0}{4\pi}\dfrac{I'd\vec l'\times(I\,d\vec l\times\vec r)}{r^3}$. Trong môi trường thay $\mu_0$ bằng $\mu_0\mu$.</li>
<li><b>Từ trường:</b> dạng vật chất tồn tại xung quanh dòng điện hoặc nam châm, gây lực từ lên dòng điện/nam châm khác đặt trong nó.</li>
<li><b>Cảm ứng từ $d\vec B$ do $I\,d\vec l$ gây tại M:</b> gốc tại M; phương vuông góc mặt phẳng chứa $I\,d\vec l$ và M; chiều sao cho $d\vec l,\vec r,d\vec B$ tam diện thuận; độ lớn $dB=\dfrac{\mu_0\mu}{4\pi}\dfrac{I\,dl\sin\theta}{r^2}$.</li></ul>`},
{n:13,q:'Nguyên lý chồng chất từ trường. Áp dụng cho dòng điện thẳng, dòng điện tròn.',a:r`<ul>
<li><b>Chồng chất:</b> $\vec B=\int d\vec B$ (một dòng điện); $\vec B=\sum\vec B_i$ (nhiều dòng điện).</li>
<li><b>Dòng thẳng AB:</b> mọi $d\vec B$ cùng phương, chiều. Với $\dfrac lR=\cot\theta$, $\dfrac Rr=\sin\theta$ suy ra $dl=\dfrac{R\,d\theta}{\sin^2\theta}$, $r=\dfrac{R}{\sin\theta}$:
$$B=\frac{\mu\mu_0I}{4\pi R}\int_{\theta_1}^{\theta_2}\sin\theta\,d\theta=\frac{\mu\mu_0I}{4\pi R}(\cos\theta_1-\cos\theta_2)$$</li>
<li><b>Vòng tròn</b> (điểm trên trục cách tâm h): ghép từng cặp phần tử đối xứng qua tâm, thành phần vuông góc trục triệt tiêu. Với $\theta=\pi/2$, $dB_n=dB\cos\beta=\dfrac{\mu\mu_0}{4\pi}\dfrac{IR\,dl}{r^3}$; $\oint dl=2\pi R$, $r=\sqrt{R^2+h^2}$:
$$B=\frac{\mu\mu_0IR^2}{2(R^2+h^2)^{3/2}}$$</li></ul>`},
{n:14,q:'Định nghĩa từ thông. Nội dung định lý Ostrogradski–Gauss đối với từ trường.',a:r`<ul>
<li><b>Từ thông</b> qua mặt S là thông lượng của $\vec B$ qua mặt: $d\phi_m=\vec B\,d\vec S$, $\phi_m=\int_{(S)}\vec B\,d\vec S$.</li>
<li><b>Định lý Gauss cho từ trường:</b> từ thông toàn phần qua mặt kín bất kì luôn bằng 0: $\oint_{(S)}\vec B\,d\vec S=0$. (Đường cảm ứng từ là đường khép kín, không có “điện tích từ”.)</li></ul>`},
{n:15,q:'Chứng minh định lý Ampere về dòng điện toàn phần. Áp dụng cho cuộn xuyến, ống dây thẳng dài vô hạn.',a:r`<ul>
<li><b>(C) bao quanh dòng I:</b> $\oint\vec H\,d\vec l=\oint H\,dl\cos\alpha=\dfrac{I}{2\pi}\oint\dfrac{dl\cos\alpha}{r}=\dfrac{I}{2\pi}\oint d\varphi=I$.</li>
<li><b>(C) không bao dòng I:</b> chia (C) thành hai phần, tổng độ biến thiên góc triệt tiêu: $\oint\vec H\,d\vec l=\dfrac{I}{2\pi}(\Delta\varphi-\Delta\varphi)=0$.</li>
<li>Kết luận: $\oint_C\vec H\,d\vec l=\sum I_i$ (các dòng điện mà (C) bao quanh).</li>
<li><b>Cuộn xuyến:</b> H bằng nhau trên đường tròn (C) bán kính r, tiếp tuyến: $2\pi rH=nI\Rightarrow H=\dfrac{nI}{2\pi r}$, $B=\dfrac{\mu\mu_0nI}{2\pi r}$.</li>
<li><b>Ống dây thẳng dài vô hạn</b> (xuyến với $R\to\infty$): $H=\dfrac{nI}{L}=n_0I$ ($n_0$ là số vòng trên một đơn vị dài).</li></ul>`},
{n:16,q:'Đặc điểm của lực từ (lực Ampere). Tác dụng của từ trường đều lên mạch kín. Công của lực từ.',a:r`<ul>
<li><b>Lực Ampere</b> $d\vec F=I\,d\vec l\times\vec B$: phương vuông góc mặt phẳng chứa $I\,d\vec l$ và $\vec B$; chiều sao cho $d\vec l,\vec B,d\vec F$ là tam diện thuận; độ lớn $dF=IB\,dl\sin\alpha$.</li>
<li><b>Khung chữ nhật trong từ trường đều:</b> các lực $\vec F_1,\vec F_2$ trên hai cạnh dọc trục quay ngược chiều, bằng nhau, bị triệt tiêu bởi phản lực. Hai lực $\vec F,\vec F'$ còn lại tạo ngẫu lực làm khung quay cho đến khi mặt phẳng khung vuông góc với $\vec B$ (Mômen cực đại: $M=NISB$).</li>
<li><b>Công của lực từ:</b> $dA=F\,ds=IlB\,ds=IB\,dS=I\,d\Phi_m$, nên $A=I(\Phi_{m2}-\Phi_{m1})$.</li></ul>`},
{n:17,q:'Đặc điểm của lực Lorentz. Chuyển động của hạt tích điện trong từ trường đều (kể cả khi v không vuông góc B).',a:r`<ul>
<li><b>Lực Lorentz</b> $\vec F_L=q\vec v\times\vec B$: vuông góc với $\vec v$ và $\vec B$; $q\vec v,\vec B,\vec F_L$ tam diện thuận; $F_L=|q|vB\sin\alpha$. Vì $\vec F_L\perp\vec v$ nên không sinh công, không đổi độ lớn vận tốc, chỉ đổi hướng (đóng vai trò lực hướng tâm).</li>
<li><b>$\vec v\perp\vec B$:</b> $|q|vB=\dfrac{mv^2}{R}$ nên quỹ đạo tròn $R=\dfrac{mv}{|q|B}$, $T=\dfrac{2\pi m}{|q|B}$, $\omega=\dfrac{|q|B}{m}$.</li>
<li><b>$(\vec v,\vec B)=\alpha$:</b> phân tích $v_\perp=v\sin\alpha$, $v_\parallel=v\cos\alpha$. Chuyển động là tròn đều trong mặt phẳng vuông góc $\vec B$ cộng chuyển động đều dọc $\vec B$, quỹ đạo là đường đinh ốc: $R=\dfrac{mv_\perp}{|q|B}$, $T=\dfrac{2\pi m}{|q|B}$, bước ốc $h=v_\parallel T=\dfrac{2\pi mv_\parallel}{|q|B}$.</li></ul>`}
],
ex:[
{n:14,q:'Dây đồng dài 3 m, tiết diện tròn đường kính $d=0{,}40$ mm, nối với $U=8$ V. Cho $\\mu=64$ g/mol, $D=8{,}9$ g/cm³, $\\rho=1{,}72\\cdot10^{-8}\\ \\Omega$m, $N_A=6{,}02\\cdot10^{23}$. Tìm (a) cường độ và mật độ dòng điện; (b) số electron qua tiết diện trong 1 s; (c) tốc độ định hướng trung bình của electron.',a:r`<p><b>a)</b> $R=\dfrac{\rho l}{\pi d^2/4}$, $I=\dfrac UR=\dfrac{U\pi d^2}{4l\rho}=\dfrac{8\pi(0{,}4\cdot10^{-3})^2}{4\cdot3\cdot1{,}72\cdot10^{-8}}\approx19{,}48$ A; $J=\dfrac{U}{l\rho}\approx1{,}55\cdot10^8$ A/m².</p>
<p><b>b)</b> $N_e=\dfrac Ie\approx1{,}22\cdot10^{20}$ electron/s.</p>
<p><b>c)</b> $J=n_0ev$, $n_0=\dfrac{N_AD}{\mu}\approx8{,}4\cdot10^{28}$ m⁻³ nên $v=\dfrac{J}{n_0e}\approx1{,}16\cdot10^{-2}$ m/s.</p>
<div class="note">Tài liệu gốc ghi $1{,}16\cdot10^{2}$ m/s. Theo mình tính lại thì số mũ phải là −2.</div>`},
{n:15,q:'Dây dẫn dài vô hạn uốn thành góc vuông, dòng điện 15 A. Tìm cường độ từ trường (a) tại A trên một cạnh góc vuông, cách O một đoạn OA = 3 cm; (b) tại B trên phân giác góc vuông, OB = 15 cm.',a:r`<p><b>a)</b> A nằm trên cạnh Oy nên cạnh này không gây từ trường tại A. Cạnh Ox là nửa đường thẳng bắt đầu từ O, $\theta_1=\pi/2$, $\theta_2=\pi$:
$$H_A=\frac{I(\cos\theta_1-\cos\theta_2)}{4\pi\,OA}=\frac{15(0+1)}{4\pi\cdot0{,}03}\approx39{,}8\ \mathrm{A/m}$$</p>
<p><b>b)</b> Khoảng cách từ B đến mỗi cạnh $d=OB\sin45^\circ$. Hai cạnh gây từ trường cùng chiều, mỗi cạnh $H=\dfrac{I}{4\pi d}\left(1+\dfrac{\sqrt2}{2}\right)$ nên
$$H_B=2\cdot\frac{I}{4\pi d}\left(1+\frac{\sqrt2}{2}\right)\approx38{,}4\ \mathrm{A/m}$$</p>`},
{n:16,q:'Hai vòng dây giống nhau bán kính R = 5 cm, song song, đồng trục, cách nhau a = 20 cm, dòng $I_1=I_2=3$ A cùng chiều. Tìm H tại tâm $O_1,O_2$ và tại điểm M giữa $O_1O_2$ (chính giữa).',a:r`<p>Tại điểm trên trục cách $O_1$ một đoạn x:
$$H(x)=\frac I2\left[\frac{R^2}{(R^2+x^2)^{3/2}}+\frac{R^2}{(R^2+(a-x)^2)^{3/2}}\right]$$</p>
<p>Tại $O_1$ ($x=0$) và $O_2$: $H=\dfrac I2\left[\dfrac1R+\dfrac{R^2}{(R^2+a^2)^{3/2}}\right]\approx30{,}43$ A/m.</p>
<p>Tại M ($x=a/2$): $H_M=\dfrac{IR^2}{(R^2+a^2/4)^{3/2}}\approx5{,}37$ A/m.</p>`},
{n:17,q:'Dòng I = 10 A chạy dọc thành ống mỏng hình trụ bán kính $R_2=8$ cm, rồi chạy ngược lại qua dây đặc hình trụ bán kính $R_1=1$ mm đặt trùng trục ống. Tìm (a) B tại $r_1=9$ cm và $r_2=2$ cm; (b) từ thông qua một đơn vị chiều dài của hệ (bỏ qua từ trường trong kim loại).',a:r`<p><b>a)</b> Ampere:<br>• $r_1=9$ cm (ngoài ống): $H\cdot2\pi r_1=I-I=0\Rightarrow B=0$.<br>• $r_2=2$ cm (giữa dây và ống): $H\cdot2\pi r_2=I\Rightarrow B=\dfrac{\mu_0I}{2\pi r_2}=10^{-4}$ T.</p>
<p><b>b)</b> Từ trường chỉ tập trung giữa dây và ống:
$$\frac{\Phi}{l}=\frac{\mu_0I}{2\pi}\ln\frac{R_2}{R_1}\approx0{,}88\cdot10^{-5}\ \mathrm{Wb/m}$$</p>`},
{n:18,q:'Electron bay vào từ trường đều $B=3\\cdot10^{-3}$ T với vận tốc $v=19\\cdot10^6$ m/s hợp với đường sức góc 30°. Tìm bán kính vòng xoắn và bước của đường đinh ốc.',a:r`<p>$R=\dfrac{mv\sin\alpha}{eB}=\dfrac{9{,}1\cdot10^{-31}\cdot19\cdot10^6\cdot\sin30^\circ}{1{,}6\cdot10^{-19}\cdot3\cdot10^{-3}}\approx18\cdot10^{-3}$ m.</p>
<p>$h=v\cos\alpha\cdot T=\dfrac{2\pi R}{\tan\alpha}\approx196\cdot10^{-3}$ m.</p>
<div class="note">Tài liệu gốc viết $v=19\cdot10^{6}$ nhưng thay số bằng $19\cdot10^{16}$ (lỗi đánh máy); kết quả cuối khớp với $v=19\cdot10^6$ m/s.</div>`},
{n:19,q:'Cạnh một dây dẫn thẳng dài có dòng $I_1=40$ A, đặt khung vuông ABCD có dòng $I_2=3$ A cùng mặt phẳng. Khung quay quanh trục song song với dây và đi qua trung điểm hai cạnh đối diện, trục cách dây $b=30$ mm. Cạnh khung $a=20$ mm. Tìm (a) lực tác dụng lên khung; (b) công để quay khung góc π quanh trục.',a:r`<p><b>a)</b> Lực lên hai cạnh vuông góc với dây (AB, CD) triệt tiêu nhau. Chỉ còn hai cạnh song song dây:
$$F=\frac{\mu_0I_1I_2a}{2\pi}\left(\frac1{b-a/2}-\frac1{b+a/2}\right)=\frac{\mu_0I_1I_2}{2\pi}\frac{a^2}{b^2-a^2/4}=1{,}2\cdot10^{-5}\ \mathrm N$$</p>
<p><b>b)</b> Từ thông qua khung: $\Phi=\dfrac{\mu_0I_1a}{2\pi}\ln\dfrac{b+a/2}{b-a/2}$. Khi quay π, từ thông đổi dấu: $\Delta\Phi=2\Phi$. Công:
$$A=I_2\Delta\Phi=\frac{\mu_0I_1I_2a}{\pi}\ln\frac{2b+a}{2b-a}\approx6{,}65\cdot10^{-7}\ \mathrm J$$</p>`}
]
});
