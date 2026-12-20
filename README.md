# n8n-nodes-evita-amenzi

n8n community node for the [Evita Amenzi API](https://github.com/gondas33/evita-amenzi-api): vehicle data for cars registered in Romania.

- **Vehicle > Get by Plate:** VIN, make, model, year, engine size, power, weight, seats and fuel for a Romanian plate number
- **Documents Check:** expiry dates of the RCA motor insurance (with the insurer), ITP inspection and rovinieta, and the ARR licence status, for a plate and VIN

The node can also be used as a tool by n8n AI agents.

[Română mai jos](#română)

## Install

In n8n: **Settings > Community nodes > Install**, enter `n8n-nodes-evita-amenzi`.

Self-hosted from the command line: `npm install n8n-nodes-evita-amenzi` in your n8n custom folder (`~/.n8n/custom`), then restart n8n.

## Credentials

1. Create an account at [api.evita-amenzi.ro/portal/signup](https://api.evita-amenzi.ro/portal/signup?src=n8n&lang=en). You get the key as soon as you confirm your email (it is also under **Settings** in the portal).
2. In n8n add an **Evita Amenzi API** credential and paste the key. The credential test is free.

The test plate `B123ABC` is free on every key, also with an empty balance, so you can build the workflow before buying credits.

## Operations

| Resource | Operation | Cost |
|:---|:---|:---|
| Vehicle | Get by Plate | 1 credit if found, free if not; `B123ABC` free |
| Documents Check | Start (plate + VIN) | 1 v2 credit |
| Documents Check | Get Result | free; `processing` until ready, then `completed` with the dates (delivered once) |
| Documents Check | List Open | free |
| Documents Check | Cancel | free, the credit is not returned |

A documents check usually needs a few polls: Start, then a **Wait** node and **Get Result** in a loop until `data.status` is `completed`.

Result fields: `data.inspection_data.rez_aid` RCA expiry, `aid_insurer` insurer, `rez_rar` ITP expiry, `rez_rov` rovinieta expiry, `rez_arr` ARR status. `data.fuel` on lookups: 1 petrol, 2 diesel, 3 electric, 4 petrol + LPG, 5 petrol + alcohol, 6 hybrid (petrol), 7 hybrid (diesel), 8 other.

Prices (list, VAT not included): EUR 0.15 per successful lookup, EUR 0.80 per documents check. Top up by card in the portal from EUR 50.

## Română

Nod n8n pentru [API-ul Evita Amenzi](https://evita-amenzi.ro/api-inmatriculare): VIN și date tehnice după numărul de înmatriculare, plus data de expirare RCA (cu asigurătorul), ITP, rovinietă și licența ARR.

Instalare: în n8n, **Settings > Community nodes > Install**, `n8n-nodes-evita-amenzi`. Cheia API o primești pe loc după ce îți faci cont pe [api.evita-amenzi.ro/portal/signup](https://api.evita-amenzi.ro/portal/signup?src=n8n). Numărul de test `B123ABC` e gratuit.

Exemple de folosire: verifici automat mașinile dintr-un tabel Google Sheets, completezi marca și modelul într-un CRM după număr, sau primești un mesaj când expiră RCA-ul sau ITP-ul unei mașini din flotă.

## License

MIT. Use of the API is subject to the [terms](https://evita-amenzi.ro/termeni-si-conditii/).
