import{O as e}from"./index-D6gIo2Th.js";import{a as t,s as n,t as r}from"./SolarZenith-CDdzVXlh.js";var i=Math.PI/180,a=e=>`<p class="sf-f">${e}</p>`,o=(e,t)=>{let n=new Date(Date.UTC(t,0,Math.round(e)));return`${n.getUTCDate()}/${n.getUTCMonth()+1}`};function s(s,c){let l=n(s.lat,s.lon,c),u=l.events[0],d=u?u.noon:l.best.noon,f=t(d),p=d.getTime()/864e5+2440587.5,m=(p-2451545)/36525,h=((280.46646+36000.76983*m)%360+360)%360,g=((357.52911+35999.05029*m)%360+360)%360,_=4*(15*s.tz-s.lon),v=720+_-f.eotMin,y=t=>`${Math.floor(t/60)} giờ ${e(t%60,1)} phút`,b=(t,n)=>`${t<0?`−`:`+`} ${e(Math.abs(t),n)}`,x=Math.asin(Math.max(-1,Math.min(1,s.lat/23.44)))/i,S=[81+x*365/360,81+(180-x)*365/360].map(e=>e<1?e+365:e).sort((e,t)=>e-t),C=r(d,s.tz);return`<details class="sf"><summary>Công thức tính</summary>
    <p><b>1. Điều kiện.</b> Mặt Trời lên thiên đỉnh khi xích vĩ δ của nó bằng vĩ độ φ của nơi đứng. Giữa trưa, độ cao Mặt Trời là</p>${a(`h = 90° − |φ − δ|`)}${a(`bóng của cọc cao H: b = H × tan|φ − δ|`)}
    <p><b>2. Xích vĩ chính xác</b> (sai khoảng 0,01°). Với JD là ngày Julius:</p>
    ${a(`T = (JD − 2451545) / 36525`)}
    ${a(`L₀ = 280,46646° + 36000,76983° T`)}
    ${a(`M = 357,52911° + 35999,05029° T`)}
    ${a(`C = (1,914602° − 0,004817° T) sin M + 0,019993° sin 2M + 0,000289° sin 3M`)}
    ${a(`Ω = 125,04° − 1934,136° T`)}
    ${a(`λ = L₀ + C − 0,00569° − 0,00478° sin Ω`)}
    ${a(`ε = 23,43929° − 0,01300° T + 0,00256° cos Ω`)}
    ${a(`sin δ = sin ε × sin λ`)}
    <p>Tính δ cho giữa trưa từng ngày, ngày nào |φ − δ| nhỏ nhất là ngày thiên đỉnh.</p>
    <p><b>3. Giờ giữa trưa thật</b> (kinh độ L, múi giờ Z, E là phương trình thời gian, tính bằng phút):</p>
    ${a(`giờ trưa = 12 giờ + 4 phút × (15 Z − L) − E`)}
    ${a(`E = 4 × (180/π) × [y sin 2L₀ − 2e sin M + 4ey sin M cos 2L₀ − ½ y² sin 4L₀ − 1¼ e² sin 2M]`)}
    <p>trong đó y = tan²(ε/2), e = 0,016709 − 0,000042 T.</p>
    <p><b>4. Thay số cho ${s.name}, ${C.slice(0,10)}</b> (φ = ${e(s.lat,2)}°, L = ${e(s.lon,2)}°):</p>
    <div class="tool-table"><table><tbody>
      <tr><td>JD</td><td>${e(p,4)}</td></tr><tr><td>T</td><td>${e(m,8)}</td></tr><tr><td>L₀; M</td><td>${e(h,3)}°; ${e(g,3)}°</td></tr>
      <tr><td>λ</td><td>${e(f.lambda,3)}°</td></tr><tr><td>ε</td><td>${e(f.obliquity,4)}°</td></tr><tr><td>δ</td><td>${e(f.dec,3)}°</td></tr>
      <tr><td>|φ − δ|</td><td>${e(Math.abs(s.lat-f.dec),3)}°</td></tr><tr><td>Bóng cọc 1 m</td><td>${e(100*Math.tan(Math.abs(s.lat-f.dec)*i),1)} cm</td></tr>
      <tr><td>E</td><td>${e(f.eotMin,2)} phút</td></tr><tr><td>Giờ trưa</td><td>12 giờ ${b(_,1)} ${b(-f.eotMin,1)} phút = ${y(v)}</td></tr>
    </tbody></table></div>
    ${u?`<p><b>5. Tính nhẩm bằng máy tính bỏ túi</b> (ở Việt Nam lệch nhiều nhất 3 ngày). n là số thứ tự ngày trong năm:</p>${a(`n₁ = 81 + (365/360) × arcsin(φ / 23,44°)`)}${a(`n₂ = 81 + (365/360) × (180° − arcsin(φ / 23,44°))`)}
    <p>Ra khoảng ${S.map(e=>o(e,c)).join(` và `)}. Tính chính xác: ${l.events.map(e=>r(e.noon,s.tz).slice(0,5)).join(` và `)}.</p>`:`<p>Vì φ lớn hơn ε nên không ngày nào δ bằng φ: ${s.name} không có ngày thiên đỉnh.</p>`}
    <p class="tool-note">Theo Jean Meeus, Astronomical Algorithms, chương 25 và 28. Bỏ qua chênh lệch giờ Trái Đất quay (khoảng 70 giây), không ảnh hưởng tới kết quả ở mức này.</p>
  </details>`}export{s as t};