import {randomUUID} from 'node:crypto'
const protectedMode=()=>process.env.NODE_ENV==='production'||process.env.LAB_AUTH==='required'||!!process.env.LAB_PROTECTED
import {check,find,qty} from '../core/db.js'
export default {seed:{passes:[],scans:[],changes:[]},actions:{
 replacePass(s,a,e,t){
  const r=find(s.passes,a.id);check(!r.used&&!r.voided)
  r.code=randomUUID();s.changes.push({...a,action:'replaced',at:t})
 },
 voidPass(s,a,e,t){
  const r=find(s.passes,a.id);check(!r.used&&!r.voided)
  r.voided=true;s.changes.push({...a,action:'void',at:t})
 },
 issue(s,a){for(const seat of a.seats)s.passes.push({id:a.id+'-'+seat,seat,buyer:a.buyer,used:false,code:protectedMode()?randomUUID():a.id+'-'+seat})},
 scan(s,a,e,t){const r=s.passes.find(x=>!x.voided&&(!protectedMode()||x.code!==x.id)&&(x.code||(!protectedMode()&&x.id))===a.code);const result=!r?'Invalid':r.used?'Already used':'Admitted';if(r)r.used=true;s.scans.push({gate:a.gate,pass:r?.id,result,time:new Date(t).toISOString()});return result}
}}
