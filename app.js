const countries=[
 {name:'France',map:'France',flag:'🇫🇷',lat:46.5,lon:2.5,hint:'Ce pays européen a pour capitale Paris.',fact:'La France se trouve en Europe de l’Ouest.'},
 {name:'Japon',map:'Japan',flag:'🇯🇵',lat:37,lon:138,hint:'Ce pays d’Asie est formé de nombreuses îles. Sa capitale est Tokyo.',fact:'Le Japon est composé de milliers d’îles.'},
 {name:'Égypte',map:'Egypt',flag:'🇪🇬',lat:27,lon:30,hint:'Le Nil traverse ce pays africain célèbre pour ses pyramides.',fact:'La capitale de l’Égypte est Le Caire.'},
 {name:'Brésil',map:'Brazil',flag:'🇧🇷',lat:-11,lon:-53,hint:'Dans ce pays d’Amérique du Sud, on parle portugais.',fact:'Le Brésil est le plus grand pays d’Amérique du Sud.'},
 {name:'Canada',map:'Canada',flag:'🇨🇦',lat:57,lon:-105,hint:'Une feuille d’érable rouge figure sur son drapeau.',fact:'Le Canada est situé en Amérique du Nord.'},
 {name:'Australie',map:'Australia',flag:'🇦🇺',lat:-25,lon:134,hint:'Ce pays d’Océanie est connu pour ses kangourous.',fact:'La capitale de l’Australie est Canberra.'},
 {name:'Italie',map:'Italy',flag:'🇮🇹',lat:42.5,lon:12.5,hint:'Ce pays européen a une forme de botte.',fact:'La capitale de l’Italie est Rome.'},
 {name:'Inde',map:'India',flag:'🇮🇳',lat:22,lon:79,hint:'Ce pays d’Asie abrite le Taj Mahal.',fact:'La capitale de l’Inde est New Delhi.'},
 {name:'Islande',map:'Iceland',flag:'🇮🇸',lat:65,lon:-19,hint:'Cette île du nord de l’Europe est connue pour ses volcans et ses geysers.',fact:'La capitale de l’Islande est Reykjavik.'},
 {name:'Kenya',map:'Kenya',flag:'🇰🇪',lat:0.5,lon:38,hint:'Ce pays d’Afrique de l’Est est connu pour ses grandes plaines où vivent des lions.',fact:'La capitale du Kenya est Nairobi.'},
 {name:'Mexique',map:'Mexico',flag:'🇲🇽',lat:23,lon:-102,hint:'Ce pays d’Amérique du Nord est connu pour ses tacos.',fact:'La capitale du Mexique s’appelle Mexico.'},
 {name:'Chine',map:'China',flag:'🇨🇳',lat:35,lon:104,hint:'Ce grand pays d’Asie possède une très longue muraille.',fact:'La capitale de la Chine est Pékin.'},
 {name:'Espagne',map:'Spain',flag:'🇪🇸',lat:40,lon:-4,hint:'Ce pays européen se trouve au sud de la France.',fact:'La capitale de l’Espagne est Madrid.'},
 {name:'Portugal',map:'Portugal',flag:'🇵🇹',lat:39.5,lon:-8,hint:'Ce pays européen est voisin de l’Espagne et longe l’océan Atlantique.',fact:'La capitale du Portugal est Lisbonne.'},
 {name:'Allemagne',map:'Germany',flag:'🇩🇪',lat:51,lon:10,hint:'Ce pays européen est voisin de la France et sa capitale est Berlin.',fact:'L’Allemagne se trouve en Europe centrale.'},
 {name:'Royaume-Uni',map:'United Kingdom',flag:'🇬🇧',lat:54,lon:-3,hint:'Ce pays insulaire comprend notamment l’Angleterre et l’Écosse.',fact:'La capitale du Royaume-Uni est Londres.'},
 {name:'Irlande',map:'Ireland',flag:'🇮🇪',lat:53,lon:-8,hint:'Cette île européenne est célèbre pour ses paysages très verts.',fact:'La capitale de l’Irlande est Dublin.'},
 {name:'Belgique',map:'Belgium',flag:'🇧🇪',lat:50.8,lon:4.5,hint:'Ce petit pays européen est voisin du nord de la France.',fact:'La capitale de la Belgique est Bruxelles.'},
 {name:'Pays-Bas',map:'Netherlands',flag:'🇳🇱',lat:52,lon:5.5,hint:'Ce pays européen est connu pour ses moulins et ses tulipes.',fact:'La capitale des Pays-Bas est Amsterdam.'},
 {name:'Suisse',map:'Switzerland',flag:'🇨🇭',lat:47,lon:8,hint:'Ce pays d’Europe est traversé par les Alpes.',fact:'La ville fédérale de la Suisse est Berne.'},
 {name:'Autriche',map:'Austria',flag:'🇦🇹',lat:47.5,lon:14,hint:'Ce pays européen des Alpes a pour capitale Vienne.',fact:'L’Autriche ne possède pas de côte maritime.'},
 {name:'Grèce',map:'Greece',flag:'🇬🇷',lat:39,lon:22,hint:'Ce pays méditerranéen est connu pour ses nombreuses îles et ses temples antiques.',fact:'La capitale de la Grèce est Athènes.'},
 {name:'Norvège',map:'Norway',flag:'🇳🇴',lat:64,lon:12,hint:'Ce pays du nord de l’Europe est célèbre pour ses fjords.',fact:'La capitale de la Norvège est Oslo.'},
 {name:'Suède',map:'Sweden',flag:'🇸🇪',lat:63,lon:16,hint:'Ce pays du nord de l’Europe est voisin de la Norvège.',fact:'La capitale de la Suède est Stockholm.'},
 {name:'Finlande',map:'Finland',flag:'🇫🇮',lat:64,lon:26,hint:'Ce pays du nord de l’Europe est connu pour ses nombreux lacs.',fact:'La capitale de la Finlande est Helsinki.'},
 {name:'Danemark',map:'Denmark',flag:'🇩🇰',lat:56,lon:10,hint:'Ce pays du nord de l’Europe est le pays d’origine des briques LEGO.',fact:'La capitale du Danemark est Copenhague.'},
 {name:'Pologne',map:'Poland',flag:'🇵🇱',lat:52,lon:19,hint:'Ce pays européen se trouve à l’est de l’Allemagne.',fact:'La capitale de la Pologne est Varsovie.'},
 {name:'Ukraine',map:'Ukraine',flag:'🇺🇦',lat:49,lon:32,hint:'Ce grand pays d’Europe a un drapeau bleu et jaune.',fact:'La capitale de l’Ukraine est Kyiv.'},
 {name:'Roumanie',map:'Romania',flag:'🇷🇴',lat:46,lon:25,hint:'Ce pays d’Europe abrite une partie des montagnes des Carpates.',fact:'La capitale de la Roumanie est Bucarest.'},
 {name:'Turquie',map:'Turkey',flag:'🇹🇷',lat:39,lon:35,hint:'Ce pays se trouve à la fois en Europe et en Asie.',fact:'La capitale de la Turquie est Ankara.'},
 {name:'Russie',map:'Russia',flag:'🇷🇺',lat:60,lon:90,hint:'Ce très vaste pays s’étend sur l’Europe et l’Asie.',fact:'La capitale de la Russie est Moscou.'},
 {name:'Maroc',map:'Morocco',flag:'🇲🇦',lat:32,lon:-6,hint:'Ce pays du nord-ouest de l’Afrique se trouve en face de l’Espagne.',fact:'La capitale du Maroc est Rabat.'},
 {name:'Algérie',map:'Algeria',flag:'🇩🇿',lat:28,lon:3,hint:'Ce grand pays d’Afrique du Nord comprend une partie du Sahara.',fact:'La capitale de l’Algérie est Alger.'},
 {name:'Tunisie',map:'Tunisia',flag:'🇹🇳',lat:34,lon:9.5,hint:'Ce pays d’Afrique du Nord se trouve au bord de la mer Méditerranée.',fact:'La capitale de la Tunisie est Tunis.'},
 {name:'Sénégal',map:'Senegal',flag:'🇸🇳',lat:14.5,lon:-14.5,hint:'Ce pays se trouve sur la côte ouest de l’Afrique.',fact:'La capitale du Sénégal est Dakar.'},
 {name:'Côte d’Ivoire',map:'Ivory Coast',flag:'🇨🇮',lat:7.5,lon:-5.5,hint:'Ce pays d’Afrique de l’Ouest est connu pour sa production de cacao.',fact:'La capitale de la Côte d’Ivoire est Yamoussoukro.'},
 {name:'Ghana',map:'Ghana',flag:'🇬🇭',lat:8,lon:-2,hint:'Ce pays d’Afrique de l’Ouest est voisin de la Côte d’Ivoire.',fact:'La capitale du Ghana est Accra.'},
 {name:'Nigeria',map:'Nigeria',flag:'🇳🇬',lat:9.5,lon:8,hint:'Ce pays très peuplé se trouve en Afrique de l’Ouest.',fact:'La capitale du Nigeria est Abuja.'},
 {name:'Cameroun',map:'Cameroon',flag:'🇨🇲',lat:6,lon:12,hint:'Ce pays africain possède une côte sur le golfe de Guinée.',fact:'La capitale du Cameroun est Yaoundé.'},
 {name:'Éthiopie',map:'Ethiopia',flag:'🇪🇹',lat:9,lon:40,hint:'Ce pays d’Afrique de l’Est est connu comme l’un des berceaux du café.',fact:'La capitale de l’Éthiopie est Addis-Abeba.'},
 {name:'Tanzanie',map:'United Republic of Tanzania',flag:'🇹🇿',lat:-6,lon:35,hint:'Dans ce pays d’Afrique de l’Est se trouve le mont Kilimandjaro.',fact:'La capitale de la Tanzanie est Dodoma.'},
 {name:'Afrique du Sud',map:'South Africa',flag:'🇿🇦',lat:-30,lon:25,hint:'Ce pays se trouve à la pointe sud de l’Afrique.',fact:'L’Afrique du Sud possède trois capitales : Pretoria, Le Cap et Bloemfontein.'},
 {name:'Madagascar',map:'Madagascar',flag:'🇲🇬',lat:-19,lon:47,hint:'Cette grande île africaine est connue pour ses lémuriens.',fact:'La capitale de Madagascar est Antananarivo.'},
 {name:'États-Unis',map:'United States of America',flag:'🇺🇸',lat:39,lon:-99,hint:'Ce grand pays d’Amérique du Nord se trouve au sud du Canada.',fact:'La capitale des États-Unis est Washington, D.C.'},
 {name:'Cuba',map:'Cuba',flag:'🇨🇺',lat:22,lon:-79,hint:'Cette île des Caraïbes se trouve au sud des États-Unis.',fact:'La capitale de Cuba est La Havane.'},
 {name:'Colombie',map:'Colombia',flag:'🇨🇴',lat:4,lon:-73,hint:'Ce pays se trouve au nord-ouest de l’Amérique du Sud.',fact:'La capitale de la Colombie est Bogota.'},
 {name:'Pérou',map:'Peru',flag:'🇵🇪',lat:-10,lon:-75,hint:'Ce pays d’Amérique du Sud abrite le Machu Picchu.',fact:'La capitale du Pérou est Lima.'},
 {name:'Chili',map:'Chile',flag:'🇨🇱',lat:-34,lon:-71,hint:'Ce pays long et étroit longe l’océan Pacifique en Amérique du Sud.',fact:'La capitale du Chili est Santiago.'},
 {name:'Argentine',map:'Argentina',flag:'🇦🇷',lat:-36,lon:-64,hint:'Ce pays d’Amérique du Sud est connu pour le tango.',fact:'La capitale de l’Argentine est Buenos Aires.'},
 {name:'Bolivie',map:'Bolivia',flag:'🇧🇴',lat:-17,lon:-64,hint:'Ce pays d’Amérique du Sud abrite le grand désert de sel d’Uyuni.',fact:'La capitale de la Bolivie est Sucre. Le gouvernement siège à La Paz.'},
 {name:'Venezuela',map:'Venezuela',flag:'🇻🇪',lat:7,lon:-66,hint:'Ce pays au nord de l’Amérique du Sud abrite le Salto Ángel, une immense cascade.',fact:'La capitale du Venezuela est Caracas.'},
 {name:'Corée du Sud',map:'South Korea',flag:'🇰🇷',lat:36,lon:128,hint:'Ce pays d’Asie de l’Est est situé au sud de la Corée du Nord.',fact:'La capitale de la Corée du Sud est Séoul.'},
 {name:'Mongolie',map:'Mongolia',flag:'🇲🇳',lat:47,lon:104,hint:'Ce pays d’Asie est situé entre la Russie et la Chine.',fact:'La capitale de la Mongolie est Oulan-Bator.'},
 {name:'Népal',map:'Nepal',flag:'🇳🇵',lat:28.2,lon:84,hint:'Ce pays d’Asie abrite une partie de l’Himalaya et le mont Everest.',fact:'La capitale du Népal est Katmandou.'},
 {name:'Pakistan',map:'Pakistan',flag:'🇵🇰',lat:30,lon:70,hint:'Ce pays d’Asie se trouve à l’ouest de l’Inde.',fact:'La capitale du Pakistan est Islamabad.'},
 {name:'Thaïlande',map:'Thailand',flag:'🇹🇭',lat:15.5,lon:101,hint:'Ce pays d’Asie du Sud-Est a pour capitale Bangkok.',fact:'La Thaïlande se trouve en Asie du Sud-Est.'},
 {name:'Vietnam',map:'Vietnam',flag:'🇻🇳',lat:16,lon:106,hint:'Ce pays allongé se trouve sur la côte est de l’Asie du Sud-Est.',fact:'La capitale du Vietnam est Hanoï.'},
 {name:'Indonésie',map:'Indonesia',flag:'🇮🇩',lat:-2,lon:118,hint:'Ce grand pays d’Asie du Sud-Est est composé de milliers d’îles.',fact:'L’Indonésie est située entre les océans Indien et Pacifique.'},
 {name:'Philippines',map:'Philippines',flag:'🇵🇭',lat:12,lon:122,hint:'Ce pays d’Asie du Sud-Est est formé de milliers d’îles.',fact:'La capitale des Philippines est Manille.'},
 {name:'Arabie saoudite',map:'Saudi Arabia',flag:'🇸🇦',lat:24,lon:45,hint:'Ce pays d’Asie de l’Ouest possède de grands déserts et borde la mer Rouge.',fact:'La capitale de l’Arabie saoudite est Riyad.'},
 {name:'Iran',map:'Iran',flag:'🇮🇷',lat:32,lon:54,hint:'Ce grand pays d’Asie de l’Ouest a pour capitale Téhéran.',fact:'L’Iran possède des côtes sur la mer Caspienne et le golfe Persique.'},
 {name:'Nouvelle-Zélande',map:'New Zealand',flag:'🇳🇿',lat:-41,lon:173,hint:'Ce pays d’Océanie se trouve au sud-est de l’Australie.',fact:'La capitale de la Nouvelle-Zélande est Wellington.'}
];
const $=id=>document.getElementById(id);
const ROUND_COUNT=15;
function shuffle(array){const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let rounds=[],index=0,correctCount=0,answered=false,finished=false,lon=0,lat=0,zoom=1,texture,nextTimer=null,countdownInterval=null,remainingMs=3000,countdownStarted=0,countdownPaused=false;
const smallCountries=new Set(['Belgium','Netherlands','Switzerland','Austria','Denmark','Portugal','Ireland','Iceland','Greece','Nepal','South Korea','Senegal','Tunisia','Ghana','Ivory Coast','Cuba','United Kingdom']);
const atlas=document.createElement('canvas');atlas.width=4096;atlas.height=2048;const ac=atlas.getContext('2d',{willReadFrequently:true});
let missedCountries = [];
function buildTexture(target){
 ac.fillStyle='#33778a';ac.fillRect(0,0,atlas.width,atlas.height);
 // Meridians and parallels remain faintly visible over the ocean.
 ac.strokeStyle='#418292';ac.lineWidth=1.5;ac.beginPath();
 for(let i=1;i<24;i++){const x=i*atlas.width/24;ac.moveTo(x,0);ac.lineTo(x,atlas.height)}
 for(let i=1;i<12;i++){const y=i*atlas.height/12;ac.moveTo(0,y);ac.lineTo(atlas.width,y)}
 ac.stroke();
 for(const feature of worldData){
  const highlighted=feature.name===target;
  ac.fillStyle=highlighted?'#f4c65f':'#96b982';ac.strokeStyle=highlighted?'#ffe6a0':'#618668';ac.lineWidth=(highlighted?2.3:1)*atlas.width/1440;
  const polygons=feature.geometry.type==='Polygon'?[feature.geometry.coordinates]:feature.geometry.coordinates;
  for(const polygon of polygons){ac.beginPath();for(const ring of polygon){ring.forEach(([x,y],i)=>{const px=(x+180)*atlas.width/360,py=(90-y)*atlas.height/180;i?ac.lineTo(px,py):ac.moveTo(px,py)});ac.closePath()}ac.fill('evenodd');ac.stroke()}
 }
 texture=ac.getImageData(0,0,atlas.width,atlas.height).data;
}
const canvas=$('globe'),ctx=canvas.getContext('2d');
const overview=$('overview'),overviewCtx=overview.getContext('2d');
function drawGlobe(target,targetCtx,viewZoom,isOverview){
 const width=target.width,height=target.height,size=Math.min(width,height);
 const centerX=width/2,centerY=height/2;
 const image=targetCtx.createImageData(width,height),data=image.data,rad=size*155/360*viewZoom,clat=lat*Math.PI/180,clon=lon*Math.PI/180,cos=Math.cos(clat),sin=Math.sin(clat);
 let countryVisible=false;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const nx=(x-centerX)/rad,ny=(centerY-y)/rad,d=nx*nx+ny*ny;if(d>1)continue;
  const z=Math.sqrt(1-d),latitude=Math.asin(ny*cos+z*sin),longitude=clon+Math.atan2(nx,z*cos-ny*sin);
  let u=Math.floor((((longitude/(2*Math.PI)+.5)%1+1)%1)*atlas.width),v=Math.max(0,Math.min(atlas.height-1,Math.floor((.5-latitude/Math.PI)*atlas.height)));
  const source=(v*atlas.width+u)*4,dest=(y*width+x)*4,shade=.76+.24*z;
  if(texture[source]===244 && texture[source+1]===198 && texture[source+2]===95)countryVisible=true;
  data[dest]=texture[source]*shade;data[dest+1]=texture[source+1]*shade;data[dest+2]=texture[source+2]*shade;data[dest+3]=255;
 }
 targetCtx.putImageData(image,0,0);
 if(!isOverview)$('recenter').hidden=countryVisible;
 // A ring helps locate small countries without covering their shape.
 const country=rounds[index];
 if(country && (isOverview||smallCountries.has(country.map))){
  const targetLat=country.lat*Math.PI/180,delta=country.lon*Math.PI/180-clon;
  const visibility=sin*Math.sin(targetLat)+cos*Math.cos(targetLat)*Math.cos(delta);
  if(visibility>0){
   const px=centerX+rad*Math.cos(targetLat)*Math.sin(delta);
   const py=centerY-rad*(cos*Math.sin(targetLat)-sin*Math.cos(targetLat)*Math.cos(delta));
   targetCtx.strokeStyle='#fff3b0';targetCtx.lineWidth=isOverview?2:2*size/360;targetCtx.beginPath();targetCtx.arc(px,py,isOverview?5:12*size/360,0,Math.PI*2);targetCtx.stroke();
  }
 }
}
function renderGlobe(){
 const box=canvas.getBoundingClientRect();
 if(!box.width || !box.height)return;
 // Match the visible viewport and bound the work of rotating a high-density screen.
 const density=Math.min(window.devicePixelRatio || 1,2,Math.sqrt(1000000/(box.width*box.height)));
 const width=Math.max(1,Math.round(box.width*density)),height=Math.max(1,Math.round(box.height*density));
 if(canvas.width!==width)canvas.width=width;
 if(canvas.height!==height)canvas.height=height;
 $('zoomIn').disabled=zoom>=5;
 $('zoomOut').disabled=zoom<=.7;
 drawGlobe(canvas,ctx,zoom,false);
 drawGlobe(overview,overviewCtx,1,true);
}
// Fit the country outline nearest the chosen map centre, ignoring distant territories.
function initialZoom(country){
 const feature=worldData.find(item=>item.name===country.map);
 if(!feature)return 1.35;
 const polygons=feature.geometry.type==='Polygon'?[feature.geometry.coordinates]:feature.geometry.coordinates;
 const toRad=Math.PI/180,centerLat=country.lat*toRad,cos=Math.cos(centerLat),sin=Math.sin(centerLat);
 let best=null;
 for(const polygon of polygons){
  const ring=polygon[0];if(!ring||!ring.length)continue;
  let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
  for(const [longitude,latitude] of ring){
   const latRad=latitude*toRad,delta=((((longitude-country.lon)+180)%360+360)%360-180)*toRad;
   const x=Math.cos(latRad)*Math.sin(delta);
   const y=cos*Math.sin(latRad)-sin*Math.cos(latRad)*Math.cos(delta);
   const front=sin*Math.sin(latRad)+cos*Math.cos(latRad)*Math.cos(delta);
   if(front<0)continue;
   minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
  }
  if(!Number.isFinite(minX))continue;
  const dx=Math.max(minX,0,-maxX),dy=Math.max(minY,0,-maxY);
  const distance=Math.hypot(dx,dy),area=(maxX-minX)*(maxY-minY);
  if(!best||distance<best.distance-0.001||(Math.abs(distance-best.distance)<0.001&&area>best.area))best={minX,maxX,minY,maxY,distance,area};
 }
 if(!best)return 1.35;
 const extent=Math.max(Math.abs(best.minX),Math.abs(best.maxX),Math.abs(best.minY),Math.abs(best.maxY),0.01);
 return Math.max(1,Math.min(3.2,90/(155*extent)));
}
function start(){
 stopCountdown();
 rounds=shuffle(countries).slice(0,ROUND_COUNT);
 index=0;correctCount=0;finished=false;missedCountries=[];
 $('review').open=false;
 $('game').hidden=false;$('endScreen').hidden=true;$('restart').hidden=false;
 show();
}
function show(){
 const c=rounds[index];answered=false;lon=c.lon;lat=c.lat;zoom=initialZoom(c);
 $('round').textContent='Manche '+(index+1)+' sur '+rounds.length;
 $('progress').max=rounds.length;$('progress').value=index+1;
 $('hint').hidden=false;$('hintText').hidden=true;$('hintText').textContent=c.hint;
 $('hintButton').setAttribute('aria-expanded','false');
 $('feedback').hidden=true;$('countdown').hidden=true;$('countdown').classList.remove('running','paused');$('next').hidden=true;
 const choices=$('choices');choices.replaceChildren();choices.hidden=false;
 const options=shuffle([c,...shuffle(countries.filter(x=>x!==c)).slice(0,3)]);
 options.forEach((option,i)=>{
  const button=document.createElement('button'),key=document.createElement('kbd');
  key.textContent=String(i+1);key.setAttribute('aria-hidden','true');
  button.className='choice';button.setAttribute('aria-keyshortcuts',key.textContent);
  button.append(key,option.name);button.onclick=()=>answer(option);choices.append(button);
 });
 buildTexture(c.map);renderGlobe();
}
function answer(option){
 if(answered || finished)return;
 const country=rounds[index],right=option===country;
 answered=true;
 if(right)correctCount++;else missedCountries.push(country);
 for(const button of $('choices').children)button.disabled=true;
 $('choices').hidden=true;$('hint').hidden=true;
 $('feedback').className='feedback '+(right?'feedback--right':'feedback--wrong');
 $('feedbackIcon').textContent=right?'✓':'⌖';
 $('feedbackTitle').textContent=right?'Bonne réponse !':'Le pays doré était…';
 $('countryFlag').textContent=country.flag;$('countryName').textContent=country.name;$('countryFact').textContent=country.fact;
 $('chosenCountry').hidden=right;
 $('chosenCountry').textContent=right?'':'Tu avais choisi '+option.name+'.';
 $('feedback').setAttribute('aria-describedby',right?'countryName countryFact':'countryName countryFact chosenCountry');
 $('feedback').hidden=false;$('next').hidden=false;
 $('nextLabel').textContent=index===rounds.length-1?'Voir le résultat':'Suivant';
 $('feedback').focus({preventScroll:true});
 if(!right && !$('recenter').hidden)$('recenter').click();
 startCountdown();
}
function advance(){
 if(!answered||finished)return;
 stopCountdown();
 if(index<rounds.length-1){
  const returnFocus=$('feedback')===document.activeElement || $('next')===document.activeElement || $('pauseCountdown')===document.activeElement;
  index++;show();
  if(returnFocus){
   $('choices').firstElementChild.focus({preventScroll:true});
   if(matchMedia('(max-width: 760px)').matches && $('gameHeader').getBoundingClientRect().top<0){
    $('gameHeader').scrollIntoView({block:'start'});
   }
  }
  return;
 }
 finished=true;
 $('finalScore').textContent=correctCount+' bonne'+(correctCount>1?'s':'')+' réponse'+(correctCount>1?'s':'')+' sur '+rounds.length;
 $('review').hidden=missedCountries.length===0;
 $('reviewCountries').replaceChildren(...missedCountries.map(country=>{
  const item=document.createElement('li');item.textContent=country.flag+' '+country.name;return item;
 }));
 $('game').hidden=true;$('restart').hidden=true;$('endScreen').hidden=false;$('replay').focus();
}
function stopCountdown(){
 clearTimeout(nextTimer);clearInterval(countdownInterval);nextTimer=null;countdownInterval=null;countdownPaused=false;
}
function updateCountdown(){
 const left=countdownPaused?remainingMs:Math.max(0,remainingMs-(performance.now()-countdownStarted));
 $('countdownText').textContent=countdownPaused?'En pause':(index===rounds.length-1?'Fin dans ':'Question suivante dans ')+Math.ceil(left/1000)+' s';
}
function resumeCountdown(){
 countdownPaused=false;countdownStarted=performance.now();$('countdown').classList.remove('paused');
 $('pauseCountdown').textContent='Pause';$('pauseCountdown').setAttribute('aria-pressed','false');
 updateCountdown();countdownInterval=setInterval(updateCountdown,200);nextTimer=setTimeout(advance,remainingMs);
}
function startCountdown(){
 stopCountdown();remainingMs=3000;$('countdown').hidden=false;void $('countdown').offsetWidth;
 $('countdown').classList.add('running');resumeCountdown();
}
$('pauseCountdown').onclick=()=>{
 if(countdownPaused){resumeCountdown();return}
 remainingMs=Math.max(0,remainingMs-(performance.now()-countdownStarted));
 clearTimeout(nextTimer);clearInterval(countdownInterval);nextTimer=null;countdownInterval=null;countdownPaused=true;
 $('countdown').classList.add('paused');$('pauseCountdown').textContent='Reprendre';$('pauseCountdown').setAttribute('aria-pressed','true');updateCountdown();
};
$('next').onclick=advance;
$('replay').onclick=()=>{start();$('choices').firstElementChild.focus({preventScroll:true})};
document.addEventListener('keydown',event=>{
 if(event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey || answered || finished)return;
 if(/^[1-4]$/.test(event.key)){
  event.preventDefault();$('choices').children[Number(event.key)-1].click();
 }
});
$('restart').onclick=()=>{if((index>0||answered)&&!finished&&!confirm('Recommencer la partie ? Ta progression sera perdue.'))return;start()};
$('hintButton').onclick=()=>{
 const open=$('hintText').hidden;
 $('hintText').hidden=!open;$('hintButton').setAttribute('aria-expanded',String(open));
};
$('recenter').onclick=()=>{const c=rounds[index];lon=c.lon;lat=c.lat;zoom=initialZoom(c);renderGlobe()};
$('zoomIn').onclick=()=>{zoom=Math.min(5,zoom+.25);renderGlobe()};$('zoomOut').onclick=()=>{zoom=Math.max(.7,zoom-.2);renderGlobe()};
const themeButton=$('theme');
function setTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light';
 themeButton.setAttribute('aria-pressed',String(dark));
 themeButton.querySelector('use').setAttribute('href',dark?'#sun':'#moon');
 themeButton.title=dark?'Activer le mode clair':'Activer le mode sombre';
}
setTheme(document.documentElement.dataset.theme==='dark');
themeButton.onclick=()=>{
 const dark=document.documentElement.dataset.theme!=='dark';
 setTheme(dark);
 try{localStorage.setItem('terrablocs-theme',dark?'dark':'light')}catch(error){}
};
const fullscreenButton=$('fullscreen');
if(document.fullscreenEnabled && document.documentElement.requestFullscreen){
 fullscreenButton.hidden=false;
 fullscreenButton.onclick=async()=>{
  try{
   $('fullscreen-status').hidden=true;
   if(document.fullscreenElement) await document.exitFullscreen();
   else await document.documentElement.requestFullscreen();
  }catch(error){
   $('fullscreen-status').textContent='Plein écran indisponible. Tu peux réessayer.';
   $('fullscreen-status').hidden=false;
  }
 };
 document.addEventListener('fullscreenchange',()=>{
  const active=Boolean(document.fullscreenElement);
  fullscreenButton.querySelector('use').setAttribute('href',active?'#collapse':'#expand');
  fullscreenButton.title=active?'Quitter le plein écran':'Activer le plein écran';
  fullscreenButton.setAttribute('aria-pressed',String(active));
 });
}
let drag=null,renderPending=false;
function scheduleGlobeRender(){if(renderPending)return;renderPending=true;requestAnimationFrame(()=>{renderPending=false;renderGlobe()})}
canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drag)return;lon-=(e.clientX-drag.x)*.5/zoom;lat=Math.max(-85,Math.min(85,lat+(e.clientY-drag.y)*.5/zoom));drag={x:e.clientX,y:e.clientY};scheduleGlobeRender()});
canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
start();
if(window.ResizeObserver)new ResizeObserver(scheduleGlobeRender).observe(canvas.parentElement);
else window.addEventListener('resize',scheduleGlobeRender);
document.documentElement.classList.remove('loading');
