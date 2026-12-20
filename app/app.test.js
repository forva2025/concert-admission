import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
const hold={seats:'1,2',seconds:30},pay={id:'1',outcome:'captured'}
test('no partial groups and one admission',()=>{
 const {act}=lab(app);act('seating','hold',hold)
 assert.throws(()=>act('seating','hold',{...hold,seats:'2,3'}))
 act('seating','hold',{...hold,seats:'3'})
 act('checkout','pay',pay)
 for(const expected of ['Admitted','Already used'])assert.equal(act('admission','scan',{code:'1-1'}),expected)
})
test('late capture after resale',()=>{
 const {act,advance,state}=lab(app);act('seating','hold',hold);advance(31000)
 act('seating','hold',hold);act('checkout','pay',pay)
 assert.equal(state.checkout.refunds.length,1);assert.equal(state.admission.passes.length,0)
})

test('replacement invalidates old code and void blocks entry',()=>{
 const {act,state}=lab(app)
 act('admission','issue',{id:'1',seats:[7]})
 const id='1-7'
 act('admission','replacePass',{id,reason:'lost'})
 const code=state.admission.passes[0].code
 assert.notEqual(code,id)
 assert.equal(act('admission','scan',{code:id}),'Invalid')
 act('admission','voidPass',{id})
 assert.equal(act('admission','scan',{code}),'Invalid')
 assert.equal(state.admission.scans[0].code,undefined)
})
