CH.push({
id:'ch89',title:'Chương 8, 9 – Dao động & Sóng điện từ',pages:'tr. 94–101',
theory:[
{h:'Dao động điện từ',items:[
 {t:'Mạch LC điều hòa',f:r`$$I=I_0\cos(\omega_0t+\varphi),\quad\omega_0=\frac1{\sqrt{LC}},\quad T=2\pi\sqrt{LC},\quad W=\frac{q_0^2}{2C}=\frac12LI_0^2$$`},
 {t:'Mạch RLC tắt dần (chỉ dao động khi $R<2\\sqrt{L/C}$)',f:r`$$\beta=\frac R{2L},\quad I=I_0e^{-\beta t}\cos(\omega t+\varphi),\quad\omega=\sqrt{\frac1{LC}-\Big(\frac R{2L}\Big)^2}$$`},
 {t:'Giảm lượng loga',f:r`$$\delta=\ln\frac{A(t)}{A(t+T)}=\beta T$$`},
 {t:'Cưỡng bức (nguồn $\\xi=\\xi_0\\sin\\Omega t$), trạng thái ổn định',f:r`$$I_0=\frac{\xi_0}{\sqrt{R^2+\big(\Omega L-\frac1{\Omega C}\big)^2}},\quad\cot\Phi=-\frac{\Omega L-\frac1{\Omega C}}{R}$$ Cộng hưởng khi $\Omega=\omega_0=\dfrac1{\sqrt{LC}}$.`}
]},
{h:'Sóng điện từ',items:[
 {t:'Phương trình sóng và vận tốc',f:r`$$\Delta\vec E-\frac1{v^2}\frac{\partial^2\vec E}{\partial t^2}=0,\qquad v=\frac{c}{\sqrt{\varepsilon\mu}}=\frac cn$$`},
 {t:'Sóng phẳng đơn sắc',f:r`$$E=E_m\cos\omega\Big(t-\frac xv\Big),\quad H=H_m\cos\omega\Big(t-\frac xv\Big),\quad\lambda=vT$$ $\vec E\perp\vec H\perp\vec v$ (tam diện thuận), cùng pha, $\sqrt{\varepsilon_0\varepsilon}\,E=\sqrt{\mu_0\mu}\,H$.`},
 {t:'Mật độ năng lượng',f:r`$$w=\varepsilon_0\varepsilon E^2=\mu_0\mu H^2=\sqrt{\varepsilon_0\varepsilon\mu_0\mu}\,EH$$`},
 {t:'Mật độ năng thông (vectơ Poynting)',f:r`$$P=wv=EH,\qquad\vec P=\vec E\times\vec H$$`},
 {t:'Áp suất sóng điện từ ($0\\le k\\le1$)',f:r`$$p=(1+k)\,w$$`}
]}
],
mcq:[],
essay:[
{n:24,q:'Trình bày về dao động điện từ điều hòa, tắt dần và cưỡng bức.',a:r`<ul>
<li><b>Điều hòa (mạch LC):</b> $W_e+W_m=\text{const}$: $\dfrac12\dfrac{q^2}{C}+\dfrac12LI^2=\text{const}\Rightarrow\dfrac{d^2I}{dt^2}+\omega_0^2I=0$ với $\omega_0^2=\dfrac1{LC}$. Nghiệm $I=I_0\cos(\omega_0t+\varphi)$, $q=q_0\sin(\omega_0t+\varphi)$, $U=U_0\sin(\omega_0t+\varphi)$. Biên độ không đổi (dao động riêng).</li>
<li><b>Tắt dần (mạch RLC nối tiếp):</b> năng lượng giảm do nhiệt Joule: $-dW=RI^2dt$, suy ra $\dfrac{d^2I}{dt^2}+2\beta\dfrac{dI}{dt}+\omega_0^2I=0$ với $\beta=\dfrac R{2L}$. Khi $\omega_0>\beta$: $I=I_0e^{-\beta t}\cos(\omega t+\varphi)$, $\omega=\sqrt{\omega_0^2-\beta^2}$, $T=\dfrac{2\pi}{\omega}$. Biên độ $A=I_0e^{-\beta t}$ giảm theo hàm mũ; giảm lượng loga $\delta=\beta T$.</li>
<li><b>Cưỡng bức:</b> nguồn ngoài $\xi=\xi_0\sin\Omega t$: $\dfrac{d^2I}{dt^2}+2\beta\dfrac{dI}{dt}+\omega_0^2I=\dfrac{\xi_0\Omega}{L}\cos\Omega t$. Sau thời gian quá độ: $I=I_0\cos(\Omega t+\Phi)$ với $I_0=\dfrac{\xi_0}{Z}$, tổng trở $Z=\sqrt{R^2+(\Omega L-\tfrac1{\Omega C})^2}$ (cảm kháng $\Omega L$, dung kháng $\tfrac1{\Omega C}$). Cộng hưởng khi $\Omega=\omega_0$.</li></ul>`},
{n:25,q:'Định nghĩa sóng điện từ. Tính chất tổng quát. Đặc điểm, phương trình sóng phẳng đơn sắc. Năng lượng và năng thông sóng điện từ.',a:r`<ul>
<li><b>Sóng điện từ:</b> trường điện từ biến thiên lan truyền trong không gian.</li>
<li><b>Tính chất:</b> tồn tại trong chất và chân không; là sóng ngang ($\vec E,\vec H\perp$ phương truyền); vận tốc $v=\dfrac{c}{\sqrt{\varepsilon\mu}}$, $c=3\cdot10^8$ m/s, $\sqrt{\varepsilon\mu}=n$ là chiết suất tuyệt đối.</li>
<li><b>Sóng phẳng đơn sắc:</b> mặt sóng là các mặt phẳng song song; $\vec E,\vec H$ có phương không đổi, trị số là hàm sin của t; $\lambda=vT$. $\vec E\perp\vec H$; $\vec E,\vec H,\vec v$ tạo tam diện thuận; $\vec E,\vec H$ cùng pha và $\sqrt{\varepsilon_0\varepsilon}|\vec E|=\sqrt{\mu_0\mu}|\vec H|$.</li>
<li><b>Phương trình:</b> $E=E_m\cos\omega\left(t-\dfrac xv\right)$, $H=H_m\cos\omega\left(t-\dfrac xv\right)$ (Ox là phương truyền).</li>
<li><b>Năng lượng:</b> $w=\dfrac12\varepsilon_0\varepsilon E^2+\dfrac12\mu_0\mu H^2$; với sóng phẳng đơn sắc hai phần bằng nhau nên $w=\varepsilon_0\varepsilon E^2=\mu_0\mu H^2=\sqrt{\varepsilon_0\varepsilon}E\sqrt{\mu_0\mu}H$.</li>
<li><b>Năng thông:</b> $\vec P=w\vec v$, $P=wv=EH$ (với $v=\dfrac1{\sqrt{\varepsilon_0\varepsilon\mu_0\mu}}$); $\vec P=\vec E\times\vec H$.</li></ul>`}
],
ex:[
{n:25,q:'Mạch dao động $C=0{,}25\\ \\mu$F, $L=1{,}015$ H, $r=0$. Ban đầu tụ tích điện $Q_0=2{,}5\\cdot10^{-6}$ C. (a) Viết phương trình dao động của q và i. (b) Năng lượng điện từ. (c) Tần số.',a:r`<p><b>a)</b> $\omega_0=\dfrac1{\sqrt{LC}}\approx1{,}99\cdot10^3\approx2\cdot10^3$ rad/s. Tại $t=0$, $q=Q_0\Rightarrow\varphi=0$:
$$q=2{,}5\cdot10^{-6}\cos(2\cdot10^3t)\ \mathrm C,\qquad i=\frac{dq}{dt}=-5\cdot10^{-3}\sin(2\cdot10^3t)\ \mathrm A$$</p>
<p><b>b)</b> $W=\dfrac{Q_0^2}{2C}=12{,}5\cdot10^{-6}$ J.</p>
<p><b>c)</b> $f=\dfrac{1}{2\pi\sqrt{LC}}\approx\dfrac{10^3}{\pi}\approx318$ Hz.</p>`},
{n:26,q:'Mạch có $C=35{,}4\\ \\mu$F, $L=0{,}7$ H, $R=100\\ \\Omega$, đặt vào nguồn xoay chiều tần số 50 Hz, biên độ suất điện động $U_0=220$ V. Tìm biên độ cường độ dòng điện.',a:r`<p>$\Omega=2\pi f=100\pi$ rad/s; $\Omega L\approx220\ \Omega$; $\dfrac1{\Omega C}\approx90\ \Omega$.
$$I_0=\frac{U_0}{\sqrt{R^2+\big(\Omega L-\tfrac1{\Omega C}\big)^2}}=\frac{220}{\sqrt{100^2+130^2}}\approx1{,}34\ \mathrm A$$</p>`},
{n:27,q:'Hai tụ, mỗi tụ $C=2$ mF, mắc vào mạch dao động có $L=1$ mH, $R=5\\ \\Omega$. Dao động điện từ trong mạch thế nào nếu hai tụ (a) mắc song song; (b) mắc nối tiếp?',a:r`<p>Điều kiện dao động: $R<2\sqrt{L/C}$. Nếu $R\ge2\sqrt{L/C}$ thì không có dao động.</p>
<p><b>a)</b> Song song: $C_b=2C=4$ mF, $2\sqrt{L/C_b}=2\sqrt{0{,}25}=1\ \Omega<R$. Mạch <b>không dao động</b>.</p>
<p><b>b)</b> Nối tiếp: $C_b=\dfrac C2=1$ mF, $2\sqrt{L/C_b}=2\ \Omega<R$. Mạch <b>không dao động</b>.</p>
<div class="note">Tài liệu gốc ghi giá trị ở câu (a) là 3,16. Tính lại với $C_b=4$ mF, $L=1$ mH thì được 1 Ω. Kết luận “không dao động” vẫn đúng.</div>`}
]
});
