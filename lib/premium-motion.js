// Shared deterministic vector artwork, in caption-local pixels. No DOM or network dependencies.
export const PREMIUM = [
['Frog Pop','Lilita One','#A6FF3D','#4D9A00'],['Neon Ripple','Bungee','#FF5CF0','#8A5CFF'],['Banner Slam','Anton','#FFD23F','#FF7AA8'],['Paper Cutout','Bungee','#FFD23F','#5FE0FF'],['Bloom Burst','Righteous','#7FE7FF','#B58AFF'],['Half Wash','Anton','#FF3D8B','#6A2CFF'],['Sticker Portal','Lilita One','#DFFF36','#FF4FA0'],['Comic Split','Bungee','#FFE33D','#FF76AD'],['Liquid Ribbon','Righteous','#66F8FF','#E9A2FF'],['Magazine Flip','Anton','#FFF3DF','#FF754A'],['Glass Signal','Poppins','#A9E6FF','#8B9CFF'],['Inflatable Orbit','Lilita One','#FF9CDB','#CFFF55'],['Cinema Aperture','Poppins','#FFD899','#B7D7FF'],['Marker Studio','Poppins','#CAFF73','#74D8FF'],['Prism Shutter','Righteous','#74FAFF','#E779FF'],['Graffiti Riot','Anton','#D5FF36','#FF527F'],['Hologram Deck','Poppins','#7DF8E9','#A594FF'],['Cinema Letterbox','Poppins','#FFDA99','#B7D7FF'],['Pop Art Panels','Bungee','#FFE34D','#FF65A8'],['Liquid Ink','Lilita One','#B4FF74','#64DFFF'],['Signal Story','Poppins','#76E8C4','#EAFAFF'],['Candy Machine','Lilita One','#FF8BDB','#B9FF55'],['Editorial Fold','Anton','#FFF1D9','#FF8257'],['Aurora Lens','Righteous','#A9A5FF','#75FFDA']];
export const premiumId = i => `pm-${i}`;
export const premiumIndex = id => typeof id === 'string' && /^pm-(?:[0-9]|1[0-9]|2[0-3])$/.test(id) ? Number(id.slice(3)) : -1;
export const isPremium = id => premiumIndex(id) >= 0;
export const premiumForWord = (w, st) => w.style?.animation || st.anim;
const clamp = n => Math.max(0,Math.min(1,n));
export function premiumWord(id, elapsed, active) { const i=premiumIndex(id); if(i<0||!active)return {scale:1,opacity:1,dx:0,dy:0}; const p=clamp(elapsed/.32), k=1-(1-p)**3; const soft=[10,12,13,16,17,20,22,23].includes(i); return {scale:1+(soft?.06:.22)*Math.sin(Math.PI*p),opacity:1,dx:0,dy:(soft?.08:.25)*(1-k)}; }
export function premiumArt(id, age, x,y,w,h,px,wide=false) {
 const i=premiumIndex(id); if(i<0)return []; const [, ,a,b]=PREMIUM[i], p=clamp(age/.42), k=1-(1-p)**3, f=1-p, u=px, result=[];
 const poly=(pts,color,opacity=1)=>{if(opacity>0)result.push({points:pts.map(([a,b])=>[x+a,y+b]),color,opacity:clamp(opacity)});};
 const rect=(cx,cy,ww,hh,c,o=1,skew=0)=>poly([[cx-ww/2+skew,cy-hh/2],[cx+ww/2+skew,cy-hh/2],[cx+ww/2-skew,cy+hh/2],[cx-ww/2-skew,cy+hh/2]],c,o);
 const oval=(cx,cy,rx,ry,c,o=1)=>poly(Array.from({length:24},(_,j)=>[cx+rx*Math.cos(j*Math.PI/12),cy+ry*Math.sin(j*Math.PI/12)]),c,o);
 const star=(cx,cy,r,c,o=1,n=5)=>poly(Array.from({length:n*2},(_,j)=>{let t=j*Math.PI/n,rr=j%2?r*.4:r;return[cx+rr*Math.cos(t),cy+rr*Math.sin(t)]}),c,o);
 const rail=(c=a)=>rect(0,h*.65,w*k,u*.09,c,.95);
 const plate=(c='#171126',o=.9)=>rect(0,0,w+u*.45,h+u*.25,c,o);
 const bits=(n=5)=>{for(let j=0;j<n;j++){let t=j*6.283/n+age*2;star(Math.cos(t)*(w*.5+u*(.3+k*.6)),Math.sin(t)*u*(.7+k*.5),u*.13,j%2?a:b,f*.85,4)}};
 switch(i){
 case 0:oval(0,0,w*.58+u*.15,h*.68,b,.9);oval(0,-u*.06,w*.58+u*.15,h*.62,a);for(const d of [-1,1]){oval(d*w*.22,-h*.7,u*.15,u*.15,'#FFFFFF');oval(d*w*.22+u*.04,-h*.7,u*.06,u*.07,'#152B08')}bits();break;
 case 1:oval(0,0,w*.65+u*k,h*.8+u*k,b,f*.3);oval(0,0,w*.58,h*.65,a,.25);plate('#1A0B3A',.82);bits(4);break;
 case 2:rect(0,u*.1,(w+u*.7)*k,h*1.35,b,.9,u*.18);rect(0,0,(w+u*.7)*k,h*1.15,a,.95,u*.18);break;
 case 3:rect(u*.09,u*.12,w+u*.4,h*1.15,'#15101F');rect(0,0,w+u*.4,h*1.12,a,1,u*.08);rect(-w*.4,-h*.55,u*.45,u*.15,'#FFFFFF',.8,u*.08);bits(7);break;
 case 4:for(let j=3;j>0;j--)oval(0,0,w*.5+u*j*.22*k,h*.5+u*j*.22*k,a,f*.12);bits(7);break;
 case 5:oval(0,h*.65,w*.9+u,h*1.6*k,b,.65);oval(0,h*.8,w*.8+u*.4,h*1.2*k,a,.5);bits(3);break;
 case 6:oval(0,0,w*.62+u*k,h*.85+u*k,a,f*.5);oval(0,0,w*.57,h*.7,'#21143C');bits(8);break;
 case 7:rect(0,0,w+u*.6,h*1.35,b,.85,u*.25);star(0,0,Math.max(w*.58,h*.85),a,.9,8);plate('#21142C',.85);break;
 case 8:rect(0,u*.35,w+u*.8,h*.55,b,.7,u*.3);rect(0,-u*.25,(w+u*.7)*k,h*.65,a,.6,-u*.3);rail();break;
 case 9:rect(u*.12,u*.12,w+u*.5,h*1.2,b,.8);rect(0,0,w+u*.4,h*1.1,a,1,u*.08);rect(-w*.4,-h*.55,u*.35,u*.12,'#FFFFFF',.8);break;
 case 10:plate('#142B43',.72);rect(0,-h*.62,w+u*.4,u*.035,a,.85);rect((k-.5)*w,0,u*.12,h,b,f*.35);rail();break;
 case 11:oval(0,0,w*.6,h*.8,'#3A236B',.95);for(let j=0;j<5;j++){let t=j*1.26+age*2;oval(Math.cos(t)*(w*.6+u*.2),Math.sin(t)*h*.8,u*.15,u*.15,j%2?a:b,.9)}break;
 case 12:plate('#101923',.65);rect(0,-h*.7,w*k,u*.035,a,.8);rail(b);break;
 case 13:rect(0,h*.42,w*k,u*.28,a,.65,u*.1);rect(-w*.55,0,u*.05,h,b,.9);rect(w*.55,0,u*.05,h,b,.9);break;
 case 14:for(let j=0;j<5;j++)rect((j-2)*w/5,0,w/5*k+u*.04,h*1.35,j%2?a:b,.55,u*.18);rail();break;
 case 15:for(let j=0;j<6;j++)star(Math.cos(j)*w*.48,Math.sin(j)*h*.55,u*(.3+k*.2),j%2?a:b,.7,6);plate('#17202A',.88);bits(6);break;
 case 16:rect(u*.14,-u*.15,w+u*.5,h*1.2,b,.35);plate('#102C40',.85);rect((k-.5)*w,0,u*.05,h*1.2,a,.8);rail();break;
 case 17:rect(0,-h*.7,w+u*.7,u*.18,'#101015',.9);rect(0,h*.7,w+u*.7,u*.18,'#101015',.9);rail(a);break;
 case 18:rect(-w*.25,0,w*.65,h*1.4,a,.85,u*.15);rect(w*.25,0,w*.65,h*1.4,b,.85,-u*.15);plate('#25142B',.88);bits(4);break;
 case 19:for(let j=0;j<5;j++)oval((j-2)*w*.22,Math.sin(j+age*3)*u*.25,w*.25,h*.65,j%2?a:b,.5);plate('#17352B',.8);break;
 case 20:plate('#102C35',.88);rect(-w*.58,0,u*.12,h,a);rail();break;
 case 21:oval(0,0,w*.62,h*.75,b,.85);oval(0,-u*.06,w*.58,h*.65,a,.8);bits(6);break;
 case 22:rect(0,u*.1,w+u*.5,h*1.25,b,.8,u*.12);rect(0,0,w+u*.4,h*1.1,a,.95);poly([[w*.35,-h*.55],[w*.55,-h*.55],[w*.55,-h*.25]],b);break;
 case 23:oval(0,0,w*.65+u*k,h*.9+u*k,b,f*.25);rect(0,h*.45,w+u*.4,u*.22,a,.5,u*.2);rail(b);break;
 }
 return result.map(s=>({...s,opacity:s.opacity*(wide?.78:1)}));
}
export function artworkForLayout(layout,st,t,wide=false){return layout.lines.flatMap(line=>line.words.flatMap(item=>{const w=item.word,id=premiumForWord(w,st);return isPremium(id)&&t>=w.s&&t<w.e?premiumArt(id,t-w.s,item.x,line.y,item.width,item.px*1.15,item.px,wide):[]}));}
