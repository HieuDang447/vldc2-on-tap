CH.push({
id:'ch7',title:'Chương 7 – Trường điện từ',pages:'tr. 88–93',
theory:[
{h:'Dòng điện dịch',items:[
 {t:'Mật độ dòng điện dịch',f:r`$$\vec J_{dịch}=\frac{\partial\vec D}{\partial t}=\varepsilon_0\frac{\partial\vec E}{\partial t}+\frac{\partial\vec P_e}{\partial t}$$`},
 {t:'Các quan hệ vật chất',f:r`$$\vec D=\varepsilon_0\varepsilon\vec E,\qquad\vec j_{dẫn}=\sigma\vec E,\qquad\vec B=\mu_0\mu\vec H$$`}
]},
{h:'Hệ phương trình Maxwell',items:[
 {t:'Maxwell–Faraday (luận điểm I: từ trường biến thiên sinh điện trường xoáy)',f:r`$$\oint_C\vec E\,d\vec l=-\int_S\frac{\partial\vec B}{\partial t}d\vec S,\qquad\mathrm{rot}\,\vec E=-\frac{\partial\vec B}{\partial t}$$`},
 {t:'Maxwell–Ampere (luận điểm II: điện trường biến thiên sinh từ trường)',f:r`$$\oint_C\vec H\,d\vec l=\int_S\Big(\vec J+\frac{\partial\vec D}{\partial t}\Big)d\vec S,\qquad\mathrm{rot}\,\vec H=\vec J+\frac{\partial\vec D}{\partial t}$$`},
 {t:'Gauss cho điện trường',f:r`$$\oint_S\vec D\,d\vec S=\sum q_i,\qquad\mathrm{div}\,\vec D=\rho$$`},
 {t:'Gauss cho từ trường',f:r`$$\oint_S\vec B\,d\vec S=0,\qquad\mathrm{div}\,\vec B=0$$`},
 {t:'Mật độ năng lượng điện từ',f:r`$$w=\frac12(\varepsilon_0\varepsilon E^2+\mu_0\mu H^2)=\frac12(ED+BH)$$`}
]}
],
mcq:[],
essay:[
{n:22,q:'Định nghĩa và đặc điểm của điện trường xoáy. Luận điểm I của Maxwell. Thành lập phương trình Maxwell–Faraday. Dòng điện dịch. Luận điểm II. Phương trình Maxwell–Ampere.',a:r`<ul>
<li><b>Điện trường xoáy:</b> từ trường biến thiên làm từ thông qua mạch kín biến thiên, sinh suất điện động $\xi=-\dfrac{d}{dt}\int_S\vec B\,d\vec S=-\int_S\dfrac{\partial\vec B}{\partial t}d\vec S=\oint_C\vec E\,d\vec l$. Điện trường này khác bản chất điện trường tĩnh vì lưu số dọc đường kín khác 0. Đặc điểm: đường sức là các đường cong kín; hình thành do từ trường biến thiên theo thời gian.</li>
<li><b>Luận điểm I:</b> bất kỳ từ trường nào biến đổi theo thời gian cũng sinh ra điện trường xoáy.</li>
<li><b>Maxwell–Faraday:</b> $\oint_C\vec E\,d\vec l=-\dfrac{d}{dt}\int_S\vec B\,d\vec S$; dạng vi phân $\mathrm{rot}\,\vec E=-\dfrac{\partial\vec B}{\partial t}$. Ý nghĩa: tính điện trường xoáy khi biết quy luật biến thiên của từ trường.</li>
<li><b>Dòng điện dịch:</b> dòng tương đương với điện trường biến thiên về phương diện sinh từ trường. Khác dòng dẫn: không phải chuyển dời có hướng của hạt mang điện, không tỏa nhiệt Joule–Lenz (trong chân không), nhưng vẫn gây từ trường. $\vec J_{dịch}=\dfrac{\partial\vec D}{\partial t}$ ($=\varepsilon_0\dfrac{\partial\vec E}{\partial t}$ trong chân không).</li>
<li><b>Luận điểm II:</b> bất kỳ điện trường nào biến đổi theo thời gian cũng sinh ra từ trường.</li>
<li><b>Maxwell–Ampere:</b> $I_{tp}=I_{dẫn}+I_{dịch}$ nên $\oint_C\vec H\,d\vec l=\int_S\Big(\vec J+\dfrac{\partial\vec D}{\partial t}\Big)d\vec S$; dạng vi phân $\mathrm{rot}\,\vec H=\vec J+\dfrac{\partial\vec D}{\partial t}$.</li></ul>`},
{n:23,q:'Trường điện từ là gì? Viết hệ phương trình Maxwell. Năng lượng của trường điện từ.',a:r`<ul>
<li><b>Trường điện từ:</b> điện trường và từ trường cùng tồn tại trong không gian tạo thành một trường thống nhất.</li>
<li><b>Hệ Maxwell:</b>
$$\oint\vec E\,d\vec l=-\int\frac{\partial\vec B}{\partial t}d\vec S\ \ \Big(\mathrm{rot}\,\vec E=-\tfrac{\partial\vec B}{\partial t}\Big)$$
$$\oint\vec H\,d\vec l=\int\Big(\vec J+\frac{\partial\vec D}{\partial t}\Big)d\vec S\ \ \Big(\mathrm{rot}\,\vec H=\vec J+\tfrac{\partial\vec D}{\partial t}\Big)$$
$$\oint\vec D\,d\vec S=\sum q_i\ \ (\mathrm{div}\,\vec D=\rho),\qquad\oint\vec B\,d\vec S=0\ \ (\mathrm{div}\,\vec B=0)$$
Kèm các phương trình môi trường: $\vec D=\varepsilon_0\varepsilon\vec E$, $\vec J=\sigma\vec E$, $\vec B=\mu_0\mu\vec H$.</li>
<li><b>Năng lượng:</b> $w=w_e+w_m=\dfrac12(\varepsilon_0\varepsilon E^2+\mu_0\mu H^2)=\dfrac12(ED+BH)$, $W=\int_Vw\,dV$.</li></ul>`}
],
ex:[
{n:23,q:'Tụ phẳng có điện môi ε = 5 mắc vào $u=200\\cos100\\pi t$ (V). Giá trị cực đại của mật độ dòng điện dịch là $0{,}56\\cdot10^{-3}$ A/m². Tìm khoảng cách giữa hai bản. $\\varepsilon_0=8{,}86\\cdot10^{-12}$.',a:r`<p>$|J_d|=\varepsilon_0\varepsilon\left|\dfrac{\partial E}{\partial t}\right|$, $E=\dfrac{U_0}{d}\cos\omega t\Rightarrow|J_d|_{max}=\dfrac{\varepsilon_0\varepsilon U_0\omega}{d}$
$$d=\frac{\varepsilon_0\varepsilon U_0\omega}{|J_d|_{max}}=5\cdot10^{-3}\ \mathrm m$$</p>`},
{n:24,q:'Trong dây dẫn kim loại ($\\varepsilon=2$, $\\sigma=5{,}8\\cdot10^7\\ \\Omega^{-1}$m⁻¹) có $E=E_0\\cos\\omega t$. Tỉ số giữa giá trị cực đại của mật độ dòng điện dịch và dòng điện dẫn là $3{,}06\\cdot10^{-12}$. Tìm chu kỳ biến đổi của dòng điện.',a:r`<p>$|J_d|_{max}=\varepsilon_0\varepsilon\omega E_0$, $|J|_{max}=\sigma E_0$, tỉ số $N=\dfrac{\varepsilon_0\varepsilon\omega}{\sigma}=\dfrac{2\pi\varepsilon_0\varepsilon}{\sigma T}$
$$T=\frac{2\pi\varepsilon_0\varepsilon}{\sigma N}=2\pi\cdot10^{-7}\ \mathrm s$$</p>`}
]
});
