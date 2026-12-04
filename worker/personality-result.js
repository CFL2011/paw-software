export function personalityScoreCard(score,name,language){
 const labels={
  en:['Dear','Your Personality Score','Strength','Weaknesses','Total'],
  gu:['પ્રિય','તમારો વ્યક્તિત્વ સ્કોર','શક્તિ','નબળાઈઓ','કુલ'],
  hi:['प्रिय','आपका व्यक्तित्व स्कोर','शक्ति','कमज़ोरियाँ','कुल'],
  mr:['प्रिय','तुमचा व्यक्तिमत्त्व स्कोअर','सामर्थ्य','कमकुवत बाजू','एकूण'],
 }[language];
 const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const categories={peaceful:'Peaceful',perfect:'Perfect',popular:'Popular',powerful:'Powerful'};
 const total=Object.values(score).reduce((sum,row)=>sum+row.total,0);
 const rows=Object.entries(categories).map(([key,label])=>['strength','weakness','total'].map((field,index)=>
  '<tr'+(field==='total'?' style="background:#e0dede"':'')+'><th scope="row" style="text-align:left;font-weight:inherit">'+label+'</th><td>'+labels[index+2]+'</td><td>'+score[key][field]+'</td></tr>'
 ).join('')).join('');
 return '<section aria-label="'+labels[1]+'"><p style="font-size:1.35rem;font-weight:700;color:#ab4138">'+labels[0]+' '+safe(name)+'!</p><h2>'+labels[1]+'</h2><table style="width:100%;border-collapse:collapse;table-layout:auto"><tbody>'+rows+
  '</tbody><tfoot style="background:#142136;color:white;font-weight:bold"><tr><th scope="row">'+labels[4]+'</th><td>'+labels[4]+'</td><td>'+total+'</td></tr></tfoot></table></section>';
}
