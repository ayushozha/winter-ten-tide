const start=l=>({l,q:[[0,1,1,0,1],[1,0,2,1,0,2,2],[0,2,1,0,1,2,1,0,2,2]][l],rescued:0,miss:false})
const step=(s,a)=>a!==s.q[0]?{...s,miss:true}:{...s,rescued:s.rescued+1,q:s.q.slice(1)}
const labels=s=>['Red','Blue','Gold'].slice(0,s.l?3:2)
const won=s=>!s.q.length
const lost=s=>s.miss
const status=s=>s.timeout?'The sea came in. Try again!':s.miss?'Wrong shell! Try the first crab again.':won(s)?s.rescued+' safely ashore!':s.rescued+' safe · Next up '+labels(s)[s.q[0]]+' · '+s.q.length+' left'

export {start,step,won,lost,status,labels}
