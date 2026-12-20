import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "seating.hold": "operator",
 "checkout.pay": "operator",
 "admission.scan": "admin",
 "admission.replacePass": "admin",
 "admission.voidPass": "admin"
}
const cols={
 "seating": [
  "holds"
 ],
 "checkout": [
  "orders",
  "refunds"
 ],
 "admission": [
  "passes",
  "scans",
  "changes"
 ]
}
import {requireValue} from '../core/access.js'
const owners={pay:['orders','buyer']}
export function bind(cmd,user){
 if(user.demo)return
 for(const field of ['buyer'])if(Object.hasOwn(cmd.args,field))cmd.args[field]=user.name
 if(cmd.op==='read')cmd.args.user=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='seating')data.holds=data.holds.map(x=>x.buyer===user.name?x:{seats:x.seats,state:x.state})
 if(service==='checkout'){own('orders','buyer');data.refunds=data.refunds.filter(x=>data.orders.some(o=>o.id===x.id))}
 if(service==='admission'){own('passes','buyer');data.changes=[];data.scans=[];if(user.role==='viewer')data.passes=[]}
 return data
}

const sharedOperations=new Set([
 "seating.hold"
])
