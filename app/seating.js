import {check,find,qty} from '../core/db.js'
function expire(s,a,e,t){for(const r of s.holds)if(r.state==='held'&&r.until<=t)r.state='expired'}
export default {seed:{holds:[]},actions:{
 tick:expire,
 hold(s,a,e,t){
  expire(s,a,e,t)
  const seats=a.seats.split(',').map(qty)
  check(new Set(seats).size===seats.length&&seats.every(n=>n<=100),'Choose distinct seats 1–100')
  check(!s.holds.some(r=>r.state!=='expired'&&r.seats.some(n=>seats.includes(n))),'Seats unavailable')
  const row={id:String(s.holds.length+1),buyer:a.buyer,seats,until:t+1000*Math.min(300,qty(a.seconds)),state:'held',totalMinor:seats.length*1500}
  s.holds.push(row);e('checkout','open',row)
 },
 commit(s,a,e,t){expire(s,a,e,t);const r=find(s.holds,a.id)
  if(r.state!=='held')return e('checkout','refund',a)
  r.state='sold';e('admission','issue',r);e('checkout','finish',a)
 }
}}
