// 天公仔囝樂團 改版預覽：共用資料
var G = 'https://lh7-us.googleusercontent.com/sitesv-images-rt/';
var CERTS = [
  { name: '台北市文化局', group: '政府單位', img: G + 'APXyLQe_fMeCy52HdnAC1FDrDb41lac8pm52inaTQa9SbotX2K-RVPulcvgGK-BcU7Fo4fee1R4tsLh9mAO-QHmMxvRefjEb7Vkisw7_MWTcSXYUqw60rw8OvjJX-qB1U2ew0ke4xpSUejgvlKqlpZpGEtZZH74XESAQgTm-lCA9XgWHJgn0HYQEaau9sIdE0ERvmznZWSM4BEWaeuovJF7Hz3nq7UG6LXy5fBa2Wp1GxxA=w1280' },
  { name: '張榮發慈善基金會', group: '基金會', img: G + 'APXyLQcGvRHb-RpW5X6OpndAOM9hPplxGO7e454f4mDl-F8o4iPRTKhOWHDgwpWhxmTmEIMs1HTkuolOTvDzur69qJFQFq-tZrJlfxzNmr3cY-V6HsMWyXLMrj9d9a2jHhyXeZgIlT52nQJ_D9gJSXafhIin1UbauEIvKp1nsleMu7ZakjwJ1ZoCt6lqxV6yNtumHQLDKba-ecz_1rBd1zheCx_58fA6ZoiC62IjqQZNhv4=w1280' },
  { name: '台積電慈善基金會', group: '基金會', img: G + 'APXyLQepN7iIaQzHIBMUMrlQ5Rtkgp39-LiRVqURaJ-Gn1xj3vA8rvAyP9vPiN24RO8yeOTew6IHP8QSZ4hBwqg-dAN6-PUwuMUe18tILkTjfHS5MrexKoVa29yAaiNhNy37T_D9_YUSQ7_qntwkhB6rTKacPvDS4STM_coZcX63LP7iPi_wGepoV1oEdEC2xN1DFTnMYO3DcxgxRDVgSX7G5dRU-TBaQR_uGyrVxg=w1280' },
  { name: '技嘉科技', group: '企業', img: G + 'APXyLQdDgRqGLKDJxrQfDQAaoo9QwcPdMiXCT-lFn6WSqFDaKOQBiFYObd10H9evUgGKQ0fleaN4iGZZwHAiNgUMOjt_Ze6jg8Kh7Q1c0dQUeULGDdJtuwwrLme0aDDpDK_SuIfoYxZSFlXWv-XezTQznwKKKbQUvcATKGCiZ2NwOFCH6_Ym_79fz954aG1itcavCL4bi25RCDfsQtKfCUs0ns-FXkcBxUNmkY4HCWNBGf4=w1280' },
  { name: '中興工程顧問公司', group: '企業', img: G + 'APXyLQfpl20eaEXRF_a5TMhZsO7kVQfEvkzpshUJVynjAQQDB5S_sYdZx8_1lC-KMsBt3tEgSzitPJotgEJKuuBV58UW55GSr4WxwtMraIynYgk2KYX4OzI7b6CEZEu3Rd2HKoJzbnub2fhJe-DCm6X7bn4m10Jnam7rOhZUFZqJdC5pksr1nefjkvv07vXS1mnppItDjH8n5-mYVuAkbv91wrkhk7ljje-0-oJmPpftBtg=w1280' },
  { name: '美商應材', group: '企業', img: G + 'APXyLQeCrB7m-4reyxH5whFm-o4klN1ThBXs78-vGxrtb-dZmMOj6LDEFc4X-BLWIk5do6XjUR7afOPqa7CrlzA64WoRJlkCNOuSKYqqpKSof1udkG-zEy5-APFM9NLdislHED5yiqwrrw6mVq29grOKG9dlwmIJKOR5Rca8eYQo7Xel0wVT9t9X2fsxd5vq2nLH8Vm9-MEU7-EuCTXTc_3O2Lk0wmh4c4h4I4-INVjvVUo=w1280' },
  { name: 'Mega City 板橋大遠百', group: '百貨商場', img: G + 'APXyLQfov8g6AL7UCxQfiH4OysO2O0rHAFvJc_qYlkJxh5c33LRQF3oqDVGEHZLNzOWevd7BoUs77JDd_y_xi1Jt14kroV0l_l1CUfN_AqNOqc8Rti0Sz4A96RW2F9raO7_2jw43FubRLG41pdDgsXnk4w6LSQAcY819MDRDIGnyUJoWugrb4cWYLZerbAPt26g-djTUUGuueScF4NPSweCqJXk1xdbGkmh46E7U-_h8=w1280' },
  { name: '遠東 SOGO 百貨 中壢店', group: '百貨商場', img: G + 'APXyLQcDhAR-0nUVdYfcaOUNSNtp6MT5sOZz11tGYF1lPuO_1nJI7mIOOIcxXHMyOYqCtXRSbFEfavMCGhdK6doJVT_GcznpJCyi2xFOozNTxrO0ug5JOf6aQ2NmsQs_IhSgpEajnFKAr49GMHIE6YmLoKZ8rkDptrQ7vF6B5V9HoHXX09wDkDyEOgKxXGreLc3K2iabmB4fIM4ladR7kOuIClk-X4uYNH2eXQOs763l=w1280' },
  { name: '宏匯廣場 新莊店', group: '百貨商場', img: G + 'APXyLQeki284NK3NTY3mQOY50C-lzoyeUnkRemWBXuAq-vlxCuceAUlM4NCxsJmpCVDCCj2vsoUmG6eg1mleJMoBVIrdXuxofO_MUV0MkoWaFus_iebC5d76ZjEHjUQwN-PkkxvcQISt-5NJ7vuudNDbAvh1TA0_D7X6Q6xLOM1l5PPzCpSbuce6ZZ-TjD1SYMh9DAsZ-QTMsZmvVzNIkjhLL_IKeobPlndYMIZpbzvP=w1280' },
  { name: '鶯歌光點美學館', group: '藝文場域', img: G + 'APXyLQdWZ39pdDouNLIdU48HI3CO92UTarEdxdPUJKVmKRaFNsEP_g7ImC0mR3V4m2ZOZFkGK6zNKDRrwWILiP1q2k38E6VqhzQ4h0xKHbCxj1G8eOQprwcqip_gTNNkUUHE8NrC0tL3N7V7Qkf86ADU3zBPdUp4-FUcO3u86UrnGLwK11UgDHaygrdXbA4KFvGZWKWoh4zePzclparOFPnO4iU6PxaG6tfDiqnaxQ=w1280' },
  { name: '建國假日藝文特區攤商自治會', group: '藝文場域', img: G + 'APXyLQedyvQedlhrwK6DNj7HEhZFBqiBvS59Vccor1hjzsz1veep6Hc9skkGc9lBaaQ25h3633Ta8QSUWwTi704_OezKjlBP4rh0X6Pfg-Jqi86fF869OJNOFkqE9st-6AxVavUXbfHl2RIh9l8KKA2xxgpYuJML87TvyAzL9GYQq2wFjwAit1sO71R6BBTSS66eFAiGTZ9tvYwdO8KdoF_Fxms4XHoMkcuS9ZOM3BFql6k=w1280' }
];
var LOGO = G + 'APXyLQe6EPJgB364YZJ_ZBN0r1toMagj7MsgWL-nDeEvgC0fIq5IxklBUMomKU0MySPeQxhNugFdOtdiemKmbipriLc1RjeKU3PVV99qGR7A4YXQ1QWRhmMvRxn1YCioiXTGGyTtl9QDx0fwYJ8JyHzARvJ65CaLin2Jf1Rkf_43v5mbRnWc-NgKqsHiel-HYfc=w400';

var S = '街頭藝人', B = '邀約商演', P = '公益演出';
var SHOWS = [
  { year: '2026', note: '', items: [] },
  { year: '2025', note: '', items: [] },
  { year: '2024', note: '藝響天開-I・樂行一善', items: [
    ['2024.11.03', '樹林玄武堂公益捐米公益活動（藝響天開-I）', P],
    ['2024.09.28', '弱勢關懷公益音樂演出・桃園教養院（藝響天開-I）', P],
    ['2024.08.03', '關懷慰問弱勢巡迴演出・台灣關愛之家（藝響天開-I）', P],
    ['2024.07.21', '台灣關愛之家捐款・建國藝文特區場次（樂行一善）', P],
    ['2024.06.23', '台灣關愛之家捐款・建國藝文特區場次（樂行一善）', P],
    ['2024.04.21', '關懷 0403 花蓮震災募款・建國藝文特區場次（樂行一善）', P],
    ['2024.04.14', '關懷 0403 花蓮震災募款・鶯歌場次（樂行一善）', P]
  ] },
  { year: '2023', note: '創立元年', items: [
    ['2023.12.27', '新北市林口區街藝演出', S],
    ['2023.12.24', '新北市板橋區「花漾聖誕」演出', S],
    ['2023.12.17', '台北市建國假日藝文特區街藝演出', S],
    ['2023.12.17', '台北市南投同鄉會演出／大直典華', B],
    ['2023.12.08', '台北市「等路下午茶」演出／Hi-Q 褐藻生活館', B],
    ['2023.12.03', '桃園市「國際身心障礙者日」演出／遠東 SOGO 中壢店', B],
    ['2023.12.02', '新北市板橋區「花漾聖誕」演出', S],
    ['2023.11.26', '台北市建國假日藝文特區街藝演出', S],
    ['2023.11.25', '桃園市 112 年國際身障日表揚大會演出／中壢皇帝嶺餐廳', B],
    ['2023.11.19', '新北市板橋區演出', S],
    ['2023.11.11', '台北市建國假日花市 41 週年慶演出', B],
    ['2023.10.29', '台北市建國假日藝文特區街頭街藝演出', S],
    ['2023.10.28', '台北市 Hi-Q 褐藻生活館「等路下午茶」開場演出', B],
    ['2023.10.15', '建國假日藝文特區公益募款，當日所得全數捐贈（協助腦麻兒童手術及輪椅費用）', P],
    ['2023.10.14', '新北市板橋區演出', S],
    ['2023.10.08', '桃園市中壢區演出', S],
    ['2023.10.07', '新北市板橋區演出', S],
    ['2023.10.01', '桃園市桃園區演出', S],
    ['2023.09.30', '桃園市假日花市演出', S],
    ['2023.09.24', '新北市板橋區演出', S],
    ['2023.09.17', '台北市建國假日藝文特區街頭演出', S],
    ['2023.09.09', '台中市國際扶輪 3462 地區扶青社邀約演出（星享道酒店）', B],
    ['2023.09.03', '台北市建國假日藝文特區街頭演出', S],
    ['2023.08.25', '台北市聯聖集團晚宴演出', B],
    ['2023.08.20', '台北市建國假日藝文特區街藝演出', S],
    ['2023.08.19', '新北市板橋區演出', S],
    ['2023.08.06', '台北市建國假日藝文特區街藝演出', S],
    ['2023.07.29', '桃園市桃園區演出', S],
    ['2023.07.23', '台北市建國假日藝文特區演出', S],
    ['2023.07.16', '新北市板橋區演出', S],
    ['2023.07.13', '桃園市女子美容商業同業公會會員大會演出', B],
    ['2023.07.09', '台北市建國假日藝文特區演出', S],
    ['2023.06.25', '桃園市中壢區演出', S],
    ['2023.06.18', '台北市建國假日藝文特區演出', S],
    ['2023.06.10', '台北市建國假日藝文特區街藝演出', S],
    ['2023.06.04', '新北市板橋區演出', S],
    ['2023.06.03', '新北市板橋區演出', S],
    ['2023.05.28', '桃園市桃園區演出', S],
    ['2023.05.27', '桃園市桃園區演出', S],
    ['2023.05.21', '桃園市龍潭區演出', S],
    ['2023.05.20', '台北市建國假日藝文特區演出', S],
    ['2023.05.07', '台北市建國假日藝文特區演出', S],
    ['2023.04.29', '新北市春沐永續生活節演出／三峽國立臺北大學', B],
    ['2023.04.22', '台北市千歲盃全國 EMBA 棒壘球賽開場演出／內湖彩虹棒壘球場', B],
    ['2023.04.16', '台北市建國假日藝文特區演出', S],
    ['2023.03.26', '台北市華城扶輪社六周年社慶演出／大直典華', B],
    ['2023.03.19', '新北市「三峽綠茶季」演出／三峽臺北大學', B],
    ['2023.03.18', '新北市「三峽綠茶季」演出／三峽臺北大學', B],
    ['2023.03.12', '台北市建國假日藝文特區演出', S],
    ['2023.02.28', '桃園市戀戀魯冰花季／三水茗園演出', S],
    ['2023.02.25', '新北市安坑輕軌十四張站攤位演出', S],
    ['2023.02.03', '台北市士林開發春酒演出／西門町意舍酒店', B],
    ['2023.01.07', '桃園市捷毅國際演出／尊爵酒店', B]
  ] }
];

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function certCard(c) {
  return '<button type="button" class="cert" data-img="' + esc(c.img) + '" data-name="' + esc(c.name) + '">' +
    '<div class="cert-img"><img loading="lazy" src="' + esc(c.img) + '" alt="' + esc(c.name) + ' 感謝狀"></div>' +
    '<span>' + esc(c.name) + '</span></button>';
}
function bindLightbox() {
  var dlg = document.getElementById('dlg');
  if (!dlg) return;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.cert');
    if (!b) return;
    dlg.querySelector('img').src = b.dataset.img;
    dlg.querySelector('img').alt = b.dataset.name + ' 感謝狀';
    dlg.querySelector('.dlg-name').textContent = b.dataset.name;
    dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.dlg-close')) dlg.close(); });
}
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.brand-logo').forEach(function (i) { i.src = LOGO; });
  bindLightbox();
});
