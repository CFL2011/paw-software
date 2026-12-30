# PAW Team Hub Pro • CFL registration receiver

This is a proposed inbound contract. Confirm that the CFL Dashboard can send this format, or configure an authorized server-side adapter. No live event is selected by default. The receiver does not sign in to CFL or poll its website.

## Owner and CFL administrator setup

1. Confirm the CFL event ID and the matching PAW batch's internal ID with both administrators. Verify the batch name and the During calling team. Do not use a display name in place of an ID.
2. In the PAW Team Hub Pro server environment set CFL_EVENT_ID and CFL_PAW_BATCH to these exact IDs. Configure CFL_WEBHOOK_SECRET as a secret on both servers. Use a fresh random token of at least 32 characters. Never put the token in chat, a URL, client code, or Git. Keep it unset until the mapping and sender are approved.
3. Configure a server-side POST after each completed registration. Use HTTPS, Content-Type application/json and Authorization Bearer followed by a space and the secret. The URL is https://paw-team-hub-pro.sajjadshaikh.chatgpt.site/api/cfl/registration
4. Test in a dedicated approved batch with During unlocked. Confirm a single unassigned participant in Master Data → During PAW Calling Team → History · Calling files. The same event sent twice must count once. Verify daily grouping by UTC. Check real-device access before enabling production.
5. To pause ingestion, remove the webhook secret or disable the sender. No deletion or points transfer is performed. A deleted contact may be recreated by replay, so stop retries before deleting a file.

## Example JSON with fictional data

```json
{"type":"registration.completed","eventId":"DEMO-EVENT","registrationId":"DEMO-001","name":"Demo Person","phone":"+91 90000 00000","region":"india","country":"India","kind":"first","email":"demo@example.org"}
```

The required string fields are type, eventId, registrationId, name, phone and region. Region is india or international. Include country code for international phones. Optional fields are country, state, city, gender, occupation, email and kind (first or repeater). The maximum body size is 16 KiB. Use only the required participant data. The receiver never assigns a caller, credits Blessings, or overwrites an existing contact.

## Delivery handling

201 means added. 200 means duplicate. 409 means check locks, batch and conflicting IDs or phone numbers manually. 401 means check the secret. 400, 413, 415 or 422 mean correct the payload. For 503 check configuration, then retry temporary conflicts with backoff using the same ID. Queue failures on the sender. Do not mark a failed registration as delivered.
