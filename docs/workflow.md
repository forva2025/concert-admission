# Concert admission

Start with the [repository README](../README.md).

Choose a comma-separated group from seats 1 through 100. Each seat costs 1500 fictional minor units. Capture payment before the deadline and scan the generated demo pass twice. Use a one-second hold to simulate a late capture. Ticket codes are predictable test fixtures only.

## Service commands

- **seating** · `hold` — Reserve seats seats, buyer, seconds
- **checkout** · `pay` — Simulate payment id, outcome
- **admission** · `scan` — Check ticket code, gate

## Verification

Run `npm test` from this repository.


## Extended workflow

Replace a lost, unused ticket by reference and ensure the previous code is rejected. Void blocks further entry. Gate logs store references rather than scanned strings. Protected runs issue random codes. Demo codes remain predictable for existing tests. Never mix demo and protected databases. Code storage is still readable by trusted operators.

### Replace unused pass

POST /v1/admission/replacePass

    {"id":"1-1","reason":"Device lost"}

### Void unused pass

POST /v1/admission/voidPass

    {"id":"1-1","reason":"Order dispute"}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Test an expired capture, a replaced code and a simultaneous scan. Verify one refund for the expired capture and no raw scanned code in the scan history. Prior demo passes must be replaced in protected mode.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Separate gate rights and buyer access, protect codes at rest, test live seat updates and use a provider sandbox before considering any payment integration.
