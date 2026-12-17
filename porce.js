// Čtyři tvary pro celé a zlomkové množství.
const forms=`lžička|lžičky|lžiček|lžičky
lžíce|lžíce|lžic|lžíce
hrst|hrsti|hrstí|hrsti
cherry rajčátko|cherry rajčátka|cherry rajčátek|cherry rajčátka
menší krajíček|menší krajíčky|menších krajíčků|menšího krajíčku
kolečko|kolečka|koleček|kolečka
kapka|kapky|kapek|kapky
vejce|vejce|vajec|vejce
malá konzerva|malé konzervy|malých konzerv|malé konzervy
salátové srdíčko|salátová srdíčka|salátových srdíček|salátového srdíčka
červená cibule|červené cibule|červených cibulí|červené cibule
bageta|bagety|baget|bagety
plátek|plátky|plátků|plátku
kuřecí prso|kuřecí prsa|kuřecích prsou|kuřecího prsa
stroužek|stroužky|stroužků|stroužku
středně velká červená řepa|středně velké červené řepy|středně velkých červených řep|středně velké červené řepy
menší ledový salát|menší ledové saláty|menších ledových salátů|menšího ledového salátu
velká hruška|velké hrušky|velkých hrušek|velké hrušky
granátové jablko|granátová jablka|granátových jablek|granátového jablka
pórek|pórky|pórků|pórku
brambor|brambory|brambor|bramboru
cibule|cibule|cibulí|cibule
snítka|snítky|snítek|snítky
mrkev|mrkve|mrkví|mrkve
vodnice|vodnice|vodnic|vodnice
řapík|řapíky|řapíků|řapíku
kuřecí křídlo|kuřecí křídla|kuřecích křídel|kuřecího křídla
středně velká mrkev|středně velké mrkve|středně velkých mrkví|středně velké mrkve
konfitované kachní stehno|konfitovaná kachní stehna|konfitovaných kachních stehen|konfitovaného kachního stehna
hlávka|hlávky|hlávek|hlávky
středně velký brambor|středně velké brambory|středně velkých brambor|středně velkého bramboru
tuřín|tuříny|tuřínů|tuřínu
křehké těsto|křehká těsta|křehkých těst|křehkého těsta
menší cuketa|menší cukety|menších cuket|menší cukety
šalotka|šalotky|šalotek|šalotky
malá cuketa|malé cukety|malých cuket|malé cukety
rajče|rajčata|rajčat|rajčete
zralé avokádo|zralá avokáda|zralých avokád|zralého avokáda
menší cibule|menší cibule|menších cibulí|menší cibule
středně velká cibule|středně velké cibule|středně velkých cibulí|středně velké cibule
steak|steaky|steaků|steaku
neoloupaný stroužek|neoloupané stroužky|neoloupaných stroužků|neoloupaného stroužku
svazeček|svazečky|svazečků|svazečku
filet|filety|filetů|filetu
cuketa|cukety|cuket|cukety
citron|citrony|citronů|citronu
menší rejnok|menší rejnoci|menších rejnoků|menšího rejnoka
karotka|karotky|karotek|karotky
kreveta|krevety|krevet|krevety
dózička|dózičky|dóziček|dózičky
svatojakubská mušle|svatojakubské mušle|svatojakubských mušlí|svatojakubské mušle
svazek|svazky|svazků|svazku
miska|misky|misek|misky
broskev|broskve|broskví|broskve
vanilkový cukr|vanilkové cukry|vanilkových cukrů|vanilkového cukru
kulatý piškot|kulaté piškoty|kulatých piškotů|kulatého piškotu
středně velké jablko|středně velká jablka|středně velkých jablek|středně velkého jablka
křehké koláčové těsto|křehká koláčová těsta|křehkých koláčových těst|křehkého koláčového těsta`.split('\n').map(s=>s.split('|'));
const formIndex=q=>!Number.isInteger(q)?3:q===1?0:q<=4?1:2;
function adjusted(s,m){
 const part=s.match(/^(šťáva z |bílé části |asi |těstoviny pro )?(1\/3|\d*[½¼¾]|\d+(?:,\d+)?) (.*)$/);
 if(!part)return s;
 let [,p='',q,rest]=part;
 const n=m*(fractions[q]??(fractions[q.at(-1)]?Number(q.slice(0,-1))+fractions[q.at(-1)]:Number(q.replace(',','.'))));
 const i=formIndex(n),a=amount(n);
 if(p==='šťáva z ')return p+a+' '+(n>1&&i<3?'citronů':'citronu');
 if(p==='bílé části ')return 'pórek (bílá část) · '+a+' ks';
 if(p==='asi ')return 'menší čerstvé houby · asi '+a+' ks';
 if(p==='těstoviny pro ')return 'těstoviny · '+a+' '+(i===2?'porcí':'porce');
 if(rest.includes('nebo 30 g sušených'))rest=rest.replace('30 g',amount(30*m)+' g');
 if(rest.startsWith('malá konzerva'))rest='malá konzerva tuňáka ve vlastní šťávě (cca '+amount(90*m)+'–'+amount(100*m)+' g po odkapání celkem)';
 rest=rest.replace(', nasekané nahrubo',' (nasekat nahrubo)').replace(', nasekaný',' (nasekat)').replace(', nakrájené na plátky',' (nakrájet na plátky)').replace(', rozmačkané',' (rozmačkat)').replace(', oloupaný a nakrájený na kostičky',' (oloupat a nakrájet na kostičky)');
 for(const f of forms)for(const word of f)if(rest===word||rest.startsWith(word+' ')||rest.startsWith(word+','))return a+' '+f[i]+rest.slice(word.length);
 return a+' '+rest
}
