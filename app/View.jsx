import React,{useState} from 'react'
function Dashboard({s,submit}){
const [selected,pick]=useState([])
return <article><h2>Choose seats</h2><div className="seats">{Array.from({length:100},(_,i)=>{
 const n=i+1, hold=s.seating.holds.find(r=>r.state!=='expired'&&r.seats.includes(n))
 return <button key={n} title={hold?.state||'Available'} disabled={!!hold} aria-pressed={selected.includes(n)} onClick={()=>pick(selected.includes(n)?selected.filter(x=>x!==n):[...selected,n])}>{n}</button>})}</div>
<p>{selected.length} seats · {selected.length*1500} minor units</p><button disabled={!selected.length} onClick={()=>{submit({to:'seating',op:'hold',args:{seats:selected.join(','),buyer:'Sam',seconds:'120'}});pick([])}}>Hold for Sam</button></article>
}

export default function View({s,submit}){return <><article><h2>Gate monitor</h2><p>{s.admission.passes.filter(x=>x.used).length} admitted · {s.admission.scans.filter(x=>x.result!=='Admitted').length} rejected</p>{s.admission.passes.filter(r=>!r.used&&!r.voided).map(r=><button key={r.id} onClick={()=>submit({to:'admission',op:'scan',args:{code:r.code||r.id,gate:'Demo'}})}>Scan seat {r.seat}</button>)}</article><Dashboard s={s} submit={submit}/></>}
