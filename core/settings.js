export const portDefault=4150
export const project={
  "id": "concert_admission",
  "race": 0,
  "collection": "holds",
  "base": 0,
  "denial": [
    "checkout",
    "pay",
    {
      "id": "1",
      "outcome": "captured"
    }
  ],
  "services": [
    "seating",
    "checkout",
    "admission"
  ],
  "delay": 500
}
export const edges={
  "admission": [],
  "checkout": [
    "seating.commit"
  ],
  "seating": [
    "checkout.open",
    "checkout.refund",
    "admission.issue",
    "checkout.finish"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
