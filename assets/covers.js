/* Drawings for the review covers. Each one is drawn here, so no film poster or book cover is used.
   Colours: currentColor is the ink, A is the accent, B is the cover's background. */
(function(){
const A='var(--a)',B='var(--c)',T='var(--t)';
const s=(inner)=>'<svg viewBox="0 0 100 100" fill="currentColor" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>';
window.COVER_ART={
 robot:s('<circle cx="72" cy="24" r="13" fill="'+A+'"/><circle cx="77" cy="20" r="11" fill="'+B+'"/>'+
  '<path d="M50 38V25" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="23" r="4" fill="'+A+'"/>'+
  '<rect x="28" y="38" width="44" height="34" rx="7"/><circle cx="41" cy="53" r="6" fill="'+B+'"/><circle cx="59" cy="53" r="6" fill="'+B+'"/>'+
  '<circle cx="41" cy="53" r="2.5" fill="'+A+'"/><circle cx="59" cy="53" r="2.5" fill="'+A+'"/><rect x="42" y="63" width="16" height="3" rx="1.5" fill="'+B+'"/>'+
  '<rect x="34" y="75" width="32" height="15" rx="4"/><circle cx="50" cy="82" r="3" fill="'+A+'"/>'),
 glove:s('<path d="M14 38h12M10 48h16M14 58h12" stroke="'+A+'" stroke-width="3" fill="none"/>'+
  '<rect x="32" y="20" width="42" height="48" rx="20"/><ellipse cx="34" cy="54" rx="9" ry="13"/>'+
  '<path d="M46 30q14-4 22 6" stroke="'+B+'" stroke-width="2.5" fill="none" opacity=".6"/>'+
  '<rect x="38" y="66" width="32" height="20" rx="4" fill="'+A+'"/><path d="M44 72h20M44 79h20" stroke="'+B+'" stroke-width="2"/>'),
 wallpaper:s('<g opacity=".85">'+[18,50,82].map(x=>[18,50,82].map(y=>
  '<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+A+'"/><path d="M'+x+' '+(y-12)+'q6 6 0 12q-6-6 0-12M'+x+' '+(y+12)+'q6-6 0-12q-6 6 0 12M'+(x-12)+' '+y+'q6-6 12 0q-6 6-12 0M'+(x+12)+' '+y+'q-6-6-12 0q6 6 12 0"/>').join('')).join('')+'</g>'+
  '<path d="M100 54L54 100H100Z" fill="'+B+'"/><path d="M100 54L54 100L64 66Z" fill="'+T+'" opacity=".9"/>'),
 train:s('<circle cx="50" cy="34" r="30" fill="'+A+'" opacity=".55"/>'+
  '<rect x="26" y="22" width="48" height="52" rx="11"/><rect x="33" y="30" width="34" height="19" rx="4" fill="'+B+'"/>'+
  '<circle cx="38" cy="62" r="4.5" fill="'+A+'"/><circle cx="62" cy="62" r="4.5" fill="'+A+'"/><rect x="44" y="59" width="12" height="6" rx="2" fill="'+B+'"/>'+
  '<path d="M40 76L28 96M60 76L72 96" stroke="currentColor" stroke-width="3"/><path d="M36 83h28M32 90h36" stroke="'+A+'" stroke-width="2.5"/>'),
 eye:s('<path d="M20 30l4 8M34 22l2 9M50 19v9M66 22l-2 9M80 30l-4 8" stroke="currentColor" stroke-width="3"/>'+
  '<path d="M10 52Q50 18 90 52Q50 86 10 52Z"/><circle cx="50" cy="52" r="17" fill="'+A+'"/><circle cx="50" cy="52" r="8" fill="'+B+'"/>'+
  '<circle cx="55" cy="47" r="3" fill="'+T+'"/>'),
 cherry:s('<path d="M36 62Q42 34 64 18M64 64Q60 38 64 18" stroke="currentColor" stroke-width="3" fill="none"/>'+
  '<path d="M64 18Q78 10 86 22Q72 28 64 18Z"/><circle cx="34" cy="68" r="14" fill="'+A+'"/><circle cx="64" cy="70" r="14" fill="'+A+'"/>'+
  '<circle cx="29" cy="63" r="3.5" fill="'+T+'" opacity=".7"/><circle cx="59" cy="65" r="3.5" fill="'+T+'" opacity=".7"/>'),
 lotus:s('<path d="M50 72Q24 74 10 58Q32 52 50 72ZM50 72Q76 74 90 58Q68 52 50 72Z"/>'+
  '<path d="M50 72Q28 62 24 38Q44 44 50 72ZM50 72Q72 62 76 38Q56 44 50 72Z"/>'+
  '<path d="M50 24Q63 46 50 72Q37 46 50 24Z" fill="'+A+'"/><path d="M28 82h44M36 89h28" stroke="currentColor" stroke-width="3"/>'),
 starhouse:s('<path d="M50 8l3.5 9h9.5l-7.5 6 3 9-8.5-5.5-8.5 5.5 3-9-7.5-6h9.5z" fill="'+A+'"/>'+
  '<path d="M50 36v-6M38 40l-3-4M62 40l3-4" stroke="'+A+'" stroke-width="2"/>'+
  '<path d="M22 60L50 40L78 60Z"/><rect x="28" y="58" width="44" height="30"/>'+
  '<rect x="45" y="70" width="10" height="18" fill="'+B+'"/><rect x="33" y="64" width="8" height="8" fill="'+A+'"/><rect x="59" y="64" width="8" height="8" fill="'+A+'"/>'),
 record:s('<circle cx="46" cy="54" r="36"/><circle cx="46" cy="54" r="29" fill="none" stroke="'+B+'" stroke-width="1" opacity=".55"/>'+
  '<circle cx="46" cy="54" r="22" fill="none" stroke="'+B+'" stroke-width="1" opacity=".55"/><circle cx="46" cy="54" r="12" fill="'+A+'"/><circle cx="46" cy="54" r="2.5" fill="'+B+'"/>'+
  '<circle cx="86" cy="14" r="5" fill="'+A+'"/><path d="M86 14L70 44l-6 2" stroke="'+A+'" stroke-width="3" fill="none"/>'),
 belljar:s('<path d="M30 82V44Q30 18 50 18Q70 18 70 44V82" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="15" r="4"/>'+
  '<rect x="22" y="82" width="56" height="7" rx="2"/><path d="M50 81V58M50 70q-8-2-10-9q8 0 10 9" stroke="'+A+'" stroke-width="2.5" fill="none"/>'+
  '<circle cx="50" cy="52" r="7" fill="'+A+'"/><path d="M37 42Q37 29 45 24" stroke="currentColor" stroke-width="2" fill="none" opacity=".55"/>'),
 pawn:s('<circle cx="50" cy="26" r="11"/><rect x="39" y="38" width="22" height="5" rx="2" fill="'+A+'"/>'+
  '<path d="M42 44h16Q58 62 66 76H34Q42 62 42 44Z"/><rect x="28" y="76" width="44" height="9" rx="3"/>'+
  '<ellipse cx="50" cy="92" rx="26" ry="3" fill="'+A+'" opacity=".7"/>'),
 tiger:s(/* a white tiger's face */'<circle cx="25" cy="27" r="12" fill="#fbf3e6" stroke="currentColor" stroke-width="2.5"/><circle cx="75" cy="27" r="12" fill="#fbf3e6" stroke="currentColor" stroke-width="2.5"/>'+
  '<circle cx="25" cy="28" r="6"/><circle cx="75" cy="28" r="6"/>'+
  '<path d="M50 20C73 20 86 35 87 52L96 60L86 63L92 71L82 72C76 84 64 91 50 91C36 91 24 84 18 72L8 71L14 63L4 60L13 52C14 35 27 20 50 20Z" fill="#fbf3e6" stroke="currentColor" stroke-width="2.5"/>'+
  '<path d="M50 21v12M41 23q1 7 5 11M59 23q-1 7-5 11M28 35q9 1 13 8M72 35q-9 1-13 8M14 50q8-1 14 4M86 50q-8-1-14 4M13 61q8-2 13 2M87 61q-8-2-13 2M22 74q6-4 11-3M78 74q-6-4-11-3" stroke="currentColor" stroke-width="3.5" fill="none"/>'+
  '<path d="M29 51Q37 43 45 51Q37 57 29 51ZM55 51Q63 43 71 51Q63 57 55 51Z" fill="#6cb7c8" stroke="currentColor" stroke-width="1.6"/>'+
  '<ellipse cx="37" cy="50.5" rx="1.7" ry="4.3"/><ellipse cx="63" cy="50.5" rx="1.7" ry="4.3"/><circle cx="38.6" cy="48.6" r="1" fill="#fff"/><circle cx="64.6" cy="48.6" r="1" fill="#fff"/>'+
  '<ellipse cx="43" cy="72" rx="9" ry="7" fill="#fffaf3"/><ellipse cx="57" cy="72" rx="9" ry="7" fill="#fffaf3"/>'+
  '<circle cx="40" cy="71" r="1"/><circle cx="44" cy="74" r="1"/><circle cx="38" cy="75" r="1"/><circle cx="60" cy="71" r="1"/><circle cx="56" cy="74" r="1"/><circle cx="62" cy="75" r="1"/>'+
  '<path d="M44 61Q50 58 56 61Q53 67 50 68Q47 67 44 61Z" fill="#e7889a" stroke="currentColor" stroke-width="1.6"/>'+
  '<path d="M50 68v5M50 73q-4 4-8 2M50 73q4 4 8 2M34 70l-14-2M34 74l-13 3M66 70l14-2M66 74l13 3" stroke="currentColor" stroke-width="1.6" fill="none"/>'),
 foodrain:s(/* a cloud raining meatballs onto a plate of spaghetti */'<path d="M24 42a13 13 0 0 1 2-26a18 18 0 0 1 33-5a15 15 0 0 1 20 10a11 11 0 0 1-1 21Z"/>'+
  '<path d="M30 48v7M50 47v5M70 48v7M40 62v5M61 61v5" stroke="currentColor" stroke-width="2" opacity=".6"/>'+
  '<circle cx="30" cy="62" r="6" fill="'+A+'"/><circle cx="50" cy="59" r="6" fill="'+A+'"/><circle cx="70" cy="62" r="6" fill="'+A+'"/>'+
  '<path d="M26 84Q28 70 50 70Q72 70 74 84Z" fill="#f2c867"/><path d="M32 82q4-9 14-7M42 83q6-10 18-5M56 83q4-6 12-3" stroke="#b9822c" stroke-width="1.8" fill="none"/>'+
  '<circle cx="43" cy="73" r="6" fill="'+A+'"/><circle cx="57" cy="74" r="6" fill="'+A+'"/>'+
  '<path d="M14 83h72q-6 11-18 11H32Q20 94 14 83Z"/>'),
 reel:s('<circle cx="50" cy="50" r="32"/>'+[0,72,144,216,288].map(a=>{const r=a*Math.PI/180;return '<circle cx="'+(50+17*Math.cos(r)).toFixed(1)+'" cy="'+(50+17*Math.sin(r)).toFixed(1)+'" r="7" fill="'+B+'"/>';}).join('')+
  '<circle cx="50" cy="50" r="5" fill="'+A+'"/><path d="M82 50q8 20-10 34" stroke="'+A+'" stroke-width="4" fill="none"/>'),
 book:s('<path d="M50 30Q34 20 14 24V78Q34 74 50 84Z"/><path d="M50 30Q66 20 86 24V78Q66 74 50 84Z" opacity=".8"/>'+
  '<path d="M22 36q12-2 22 3M22 46q12-2 22 3M22 56q12-2 22 3" stroke="'+B+'" stroke-width="2" fill="none"/><path d="M62 18v26l5-4 5 4V18" fill="'+A+'"/>')
};
window.coverHTML=function(r,i,esc){
 const tone=/^t[0-5]$/.test(r.tone||'')?r.tone:'t'+(i%6);
 const art=window.COVER_ART[r.art]||window.COVER_ART[r.type==='Book'?'book':'reel'];
 return '<span class="cov '+tone+(r.type==='Book'?' book':'')+'" aria-hidden="true"><small>'+esc(r.type)+' · '+esc(r.year)+'</small><i class="art">'+art+'</i><b>'+esc(r.title)+'</b><em>Reviewed · No. '+String(i+1).padStart(2,'0')+'</em></span>';
};
})();
