# Redis Key Design

- `orderbook:{pair}:bids` (sorted set)
- `orderbook:{pair}:asks` (sorted set)
- `session:{userId}:{tokenId}`
- `ratelimit:{ip}:{route}`
- `price:{pair}`
