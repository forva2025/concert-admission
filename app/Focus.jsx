import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.checkout.orders
 const allowed=forms.some(f=>f[0]==="checkout"&&f[1]==="pay")
 return <article className="focus">
  <h2>Order history</h2>
  {!records.length&&<p>Select seats to begin checkout.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{"Order "+r.id+" · "+r.buyer}</strong><div>{r.state+" · seats "+r.seats.join(", ")}</div></div>
   {allowed&&(r.state==="pending")&&<button onClick={()=>submit({to:'checkout',op:'pay',args:{id:r.id,outcome:"captured"}})}>Simulate capture</button>}
  </div>)}
 </article>
}
