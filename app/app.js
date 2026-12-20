import seating from './seating.js'
import checkout from './checkout.js'
import admission from './admission.js'
export default {title:"Concert admission",services:{seating,checkout,admission},tools:[
  [
    "admission",
    "replacePass",
    "Replace unused pass",
    {
      "id": "1-1",
      "reason": "Device lost"
    }
  ],
  [
    "admission",
    "voidPass",
    "Void unused pass",
    {
      "id": "1-1",
      "reason": "Order dispute"
    }
  ]
],forms:[
  [
    "seating",
    "hold",
    "Reserve seats",
    {
      "seats": "1,2",
      "buyer": "Sam",
      "seconds": "120"
    }
  ],
  [
    "checkout",
    "pay",
    "Simulate payment",
    {
      "id": "1",
      "outcome": [
        "captured",
        "declined"
      ]
    }
  ],
  [
    "admission",
    "scan",
    "Check ticket",
    {
      "code": "1-1",
      "gate": "North"
    }
  ]
]}
