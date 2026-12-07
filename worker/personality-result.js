export function personalityScoreCard(score,name,language,phone=''){
 const labels={
  en:['Dear','Your Personality Score','Strength','Weaknesses','Total','Congratulations!'],
  gu:['પ્રિય','તમારો વ્યક્તિત્વ સ્કોર','શક્તિ','નબળાઈઓ','કુલ','અભિનંદન!'],
  hi:['प्रिय','आपका व्यक्तित्व स्कोर','शक्ति','कमज़ोरियाँ','कुल','बधाई हो!'],
  mr:['प्रिय','तुमचा व्यक्तिमत्त्व स्कोअर','सामर्थ्य','कमकुवत बाजू','एकूण','अभिनंदन!'],
 }[language];
 const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const attrSafe=value=>safe(value).replaceAll('"','&quot;');
 const actions={en:['Download score','Send on WhatsApp'],gu:['સ્કોર ડાઉનલોડ કરો','WhatsApp પર મોકલો'],hi:['स्कोर डाउनलोड करें','WhatsApp पर भेजें'],mr:['स्कोअर डाउनलोड करा','WhatsApp वर पाठवा']}[language]||['Download score','Send on WhatsApp'];
 const categories={peaceful:'Peaceful',perfect:'Perfect',popular:'Popular',powerful:'Powerful'};
 const total=Object.values(score).reduce((sum,row)=>sum+row.total,0);
 const cell='padding:9px 8px;border:1px solid #dedfe2;overflow-wrap:anywhere';
 const rows=Object.entries(categories).map(([key,label])=>['strength','weakness','total'].map((field,index)=>
  '<tr'+(field==='total'?' style="background:#e0dede;font-weight:700"':'')+'><th scope="row" style="text-align:left;font-weight:inherit;'+cell+'">'+label+'</th><td style="'+cell+'">'+labels[index+2]+'</td><td style="text-align:right;font-variant-numeric:tabular-nums;'+cell+'">'+score[key][field]+'</td></tr>'
 ).join('')).join('');
 return '<section class="score-report" aria-label="'+labels[1]+'"><p style="margin:0 0 8px;font-size:1.35rem;font-weight:700;color:#ab4138">🎉 '+labels[5]+'</p><p style="margin:0 0 8px;color:#475873">'+labels[0]+' '+safe(name)+'!</p><h2 style="margin:0 0 18px;line-height:1.25">'+labels[1]+'</h2><table style="width:100%;border-collapse:collapse;table-layout:auto;font-size:clamp(.82rem,3.5vw,1rem)"><tbody>'+rows+
  '</tbody><tfoot style="background:#142136;color:white;font-weight:bold"><tr><th scope="row" style="text-align:left;'+cell+'">'+labels[4]+'</th><td style="'+cell+'">'+labels[4]+'</td><td style="text-align:right;'+cell+'">'+total+'</td></tr></tfoot></table><div class="score-actions" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px"><button type="button" onclick="downloadPersonalityScore(this)">'+actions[0]+'</button><button type="button" class="ghost" data-phone="'+attrSafe(phone)+'" onclick="sharePersonalityScore(this)">'+actions[1]+'</button></div></section>';
}
