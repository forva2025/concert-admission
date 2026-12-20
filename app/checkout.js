import {check,find,qty} from '../core/db.js'
export default {seed:{orders:[],refunds:[]},actions:{
 open(s,a){s.orders.push({...a,state:'pending'})},
 pay(s,a,e){const r=find(s.orders,a.id);check(r.state==='pending');r.state=a.outcome;if(a.outcome==='captured')e('seating','commit',a)},
 refund(s,a){const r=find(s.orders,a.id);if(r.state!=='refunded'){r.state='refunded';s.refunds.push({id:r.id,amount:r.totalMinor})}},
 finish(s,a){find(s.orders,a.id).state='complete'}
}}
