const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const dark='#143343',bone='#fffbe1'
 function crab(i){
  const c=['#fb4833','#3488ed','#ffbf1d'][i]
  return [-1,1].map(v=>'<g transform="scale('+v+' 1)">'+path('M39 8Q81 34 85-22M40 21Q70 29 72 47M28 32Q44 39 46 51','none',dark,8)+path('M65-41Q62-13 91-16Q120-22 101-62L89-42L78-59Z',c,dark,5)+'</g>').join('')+rect(-60,-29,120,75,dark,34)+rect(-55,-24,110,65,c,29)+repeat(2,j=>dot(j*54-27,-25,17,bone,dark,5)+dot(j*54-27,-21,7,dark))+txt('RBG'[i],0,27,39,dark)
 }
 return sky('#037e97','#64dac2')+repeat(36,i=>rect((113*i)%692,(41*i)%361,35+i%44,4,'#afffef77',2))+path('M0 325Q180 265 373 312T700 316V520H0','#ffdc8b',bone,17)+repeat(15,i=>dot((331*i)%680,362+(45*i)%165,6,'#eeae56'))+repeat(s.q.length,i=>i?at(108+120*((i-1)%5),72+120*Math.floor((i-1)/5),crab(s.q[i]),0,.49):at(350,375,crab(s.q[i]),-4,1.58))+(!s.q.length?repeat(3,i=>at(157+i*190,347-120*(i%2),crab(i),-10+i*10,.9))+txt('SAFE!',350,120,78,bone):'')+txt(s.rescued,617,461,72,dark)
}

export {scene}
