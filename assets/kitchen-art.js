/* Drawings for the kitchen page. All drawn here, no outside pictures.
   Gold #f2b84b, red #e2455a, cream #fff3dc, on the dark Creative side colours. */
(function(){
const steam=(xs,y)=>'<g class="steam" fill="none" stroke="#fff3dc" stroke-width="4" stroke-linecap="round" opacity=".7">'+xs.map((x,i)=>'<path style="animation-delay:'+(-i*0.9)+'s" d="M'+x+' '+y+'q-9-14 0-28q9-14 0-28"/>').join('')+'</g>';
const svg=(inner,vb)=>'<svg viewBox="'+(vb||'0 0 200 200')+'" aria-hidden="true">'+inner+'</svg>';
window.KITCHEN_ART={
 pasta:svg(steam([80,100,120],70)+
  '<ellipse cx="100" cy="150" rx="78" ry="12" fill="#0e080b" opacity=".5"/>'+
  '<path d="M26 104h148q-6 46-74 50q-68-4-74-50z" fill="#e2455a"/><path d="M26 104h148" stroke="#f2b84b" stroke-width="4"/>'+
  '<path d="M40 104q10-16 20 0t20 0t20 0t20 0t20 0t20 0" stroke="#f6d38a" stroke-width="7" fill="none" stroke-linecap="round"/>'+
  '<path d="M46 98q12-18 26-4q14 14 28-2q14-16 28 0q14 14 26-4" stroke="#efc06a" stroke-width="6" fill="none" stroke-linecap="round"/>'+
  '<circle cx="86" cy="90" r="10" fill="#c8324a"/><circle cx="118" cy="92" r="8" fill="#c8324a"/>'+
  '<path d="M100 84q10-12 22-6q-6 12-22 6z" fill="#5f9a6e"/><path d="M70 92q-6-12 4-18q6 10-4 18z" fill="#5f9a6e"/>'+
  '<path d="M150 60l-18 52M158 62l-18 52" stroke="#c9b6ae" stroke-width="4" stroke-linecap="round"/>'),
 cake:svg('<ellipse cx="100" cy="164" rx="80" ry="12" fill="#0e080b" opacity=".5"/>'+
  '<ellipse cx="100" cy="158" rx="72" ry="10" fill="#c9b6ae"/>'+
  '<rect x="40" y="96" width="120" height="58" rx="10" fill="#f6d79a"/><rect x="40" y="118" width="120" height="10" fill="#e2455a"/>'+
  '<path d="M40 102q0-12 14-12h92q14 0 14 12v6q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-14 0z" fill="#fff3dc"/>'+
  '<rect x="96" y="58" width="8" height="32" rx="3" fill="#f2b84b"/><path class="flame" d="M100 38q10 12 0 20q-10-8 0-20z" fill="#ffb347"/>'+
  '<circle cx="70" cy="88" r="7" fill="#c8324a"/><circle cx="130" cy="88" r="7" fill="#c8324a"/>'),
 pancake:svg(steam([86,112],56)+
  '<ellipse cx="100" cy="166" rx="80" ry="12" fill="#0e080b" opacity=".5"/><ellipse cx="100" cy="160" rx="76" ry="12" fill="#c9b6ae"/>'+
  '<ellipse cx="100" cy="146" rx="62" ry="14" fill="#c98a45"/><ellipse cx="100" cy="140" rx="62" ry="14" fill="#e3a95a"/>'+
  '<ellipse cx="100" cy="124" rx="60" ry="14" fill="#c98a45"/><ellipse cx="100" cy="118" rx="60" ry="14" fill="#e3a95a"/>'+
  '<ellipse cx="100" cy="102" rx="58" ry="14" fill="#c98a45"/><ellipse cx="100" cy="96" rx="58" ry="14" fill="#efbd6a"/>'+
  '<path d="M60 96q40 16 80 0q-4 10-10 12v18q-4 6-8 0v-14q-20 6-44 0v8q-4 6-8 0z" fill="#8a3a1f" opacity=".85"/>'+
  '<rect x="88" y="80" width="24" height="16" rx="3" fill="#fff3dc"/>'+
  '<circle cx="150" cy="152" r="7" fill="#e2455a"/><circle cx="162" cy="146" r="6" fill="#5a2e58"/>'),
 soup:svg(steam([78,100,122],78)+
  '<ellipse cx="100" cy="160" rx="80" ry="12" fill="#0e080b" opacity=".5"/>'+
  '<path d="M24 102h152q-4 52-76 56q-72-4-76-56z" fill="#f2b84b"/><ellipse cx="100" cy="102" rx="76" ry="14" fill="#e07a3f"/>'+
  '<path d="M80 100q10-8 20 0t20 0" stroke="#fff3dc" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  '<circle cx="66" cy="98" r="3" fill="#5f9a6e"/><circle cx="134" cy="104" r="3" fill="#5f9a6e"/><circle cx="120" cy="96" r="2.5" fill="#5f9a6e"/>'+
  '<path d="M150 70l-22 34" stroke="#c9b6ae" stroke-width="6" stroke-linecap="round"/><ellipse cx="126" cy="106" rx="9" ry="5" fill="#c9b6ae"/>'),
 hero:svg('<rect width="480" height="380" fill="#1d1219"/>'+
  '<g stroke="#2a1520" stroke-width="2">'+[0,1,2,3,4,5,6].map(i=>'<path d="M0 '+(i*40)+'H480"/>').join('')+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>'<path d="M'+(i*40+(0))+' 0V260"/>').join('')+'</g>'+
  '<rect x="30" y="84" width="200" height="10" rx="4" fill="#5a3a2a"/>'+
  '<g><rect x="44" y="40" width="34" height="44" rx="6" fill="#3a1626" stroke="#f2b84b" stroke-width="2"/><rect x="44" y="34" width="34" height="10" rx="3" fill="#f2b84b"/><rect x="50" y="56" width="22" height="14" rx="2" fill="#fff3dc"/></g>'+
  '<g><rect x="96" y="30" width="38" height="54" rx="6" fill="#3a1626" stroke="#f2b84b" stroke-width="2"/><rect x="96" y="24" width="38" height="10" rx="3" fill="#e2455a"/><circle cx="115" cy="60" r="8" fill="#e07a3f"/></g>'+
  '<g><rect x="152" y="46" width="30" height="38" rx="6" fill="#3a1626" stroke="#f2b84b" stroke-width="2"/><rect x="152" y="40" width="30" height="9" rx="3" fill="#f2b84b"/><circle cx="167" cy="66" r="6" fill="#5f9a6e"/></g>'+
  '<path d="M300 40v60" stroke="#5a4048" stroke-width="3"/><path d="M270 100h60l-10 26h-40z" fill="#f2b84b"/><ellipse class="glow" cx="300" cy="150" rx="110" ry="60" fill="#f2b84b" opacity=".08"/>'+
  '<rect y="260" width="480" height="120" fill="#3a1626"/><rect y="256" width="480" height="8" fill="#f2b84b"/>'+
  '<g class="steam" fill="none" stroke="#fff3dc" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M210 158q-12-18 0-36q12-18 0-36"/><path style="animation-delay:-1.2s" d="M240 154q-12-18 0-36q12-18 0-36"/><path style="animation-delay:-2.4s" d="M270 158q-12-18 0-36q12-18 0-36"/></g>'+
  '<path d="M300 150L340 70" stroke="#8a5a3c" stroke-width="8" stroke-linecap="round"/><ellipse cx="342" cy="64" rx="10" ry="16" transform="rotate(26 342 64)" fill="#8a5a3c"/>'+
  '<rect x="160" y="168" width="160" height="90" rx="20" fill="#e2455a"/><rect x="150" y="160" width="180" height="16" rx="8" fill="#c8324a"/>'+
  '<rect x="126" y="186" width="34" height="12" rx="6" fill="#c8324a"/><rect x="320" y="186" width="34" height="12" rx="6" fill="#c8324a"/>'+
  '<path d="M190 214h100" stroke="#fff3dc" stroke-width="3" opacity=".35" stroke-linecap="round"/>'+
  '<rect x="350" y="242" width="112" height="14" rx="7" fill="#8a5a3c"/><circle cx="380" cy="232" r="13" fill="#c8324a"/><path d="M380 220q6-6 10-2" stroke="#5f9a6e" stroke-width="3" fill="none"/>'+
  '<path d="M402 238l40-12q6 2 2 8l-40 8z" fill="#e07a3f"/><path d="M442 226l10-8M444 230l12-2" stroke="#5f9a6e" stroke-width="3" stroke-linecap="round"/>'+
  '<ellipse cx="78" cy="252" rx="54" ry="8" fill="#c9b6ae"/><path d="M56 250l6-30h32l6 30z" fill="#f6d79a"/><path d="M54 222q24-26 48 0z" fill="#fff3dc"/><circle cx="78" cy="200" r="6" fill="#e2455a"/>'+
  '<text x="240" y="330" text-anchor="middle" font-family="Abril Fatface,Georgia,serif" font-size="26" fill="#f2b84b">made at home ♡</text>','0 0 480 380')
};
})();
