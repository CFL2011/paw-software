# PAW master calling source audit — 19 November 2026

Source (read-only): https://docs.google.com/spreadsheets/d/1WmPBpmU2VjpOZHqxvopPoegiV59AHdBRKD8h0Bfj2wg/edit

- Title: extra calling data.
- Main tab: `Sheet1`, sheetId 0; header row 1; columns A:C are `Sr No`, `Name`, `Mo. number`.
- Grid has 24,010 rows and 11 columns; actual populated data ends at row 23,065.
- Records excluding header: **23,064**.
- Nonempty names and phones: **23,064** each.
- Phone rows matching the Indian mobile format after checking optional 91 / national 0 prefix: **23,061**.
- Distinct valid normalized mobile numbers: **23,061**; duplicates among valid numbers: **0**.
- **3 numbers require review**, source rows **23,063–23,065**, serial numbers 23,062–23,064. Their digit length is 11 and they did not match the validated optional-prefix patterns. Do not silently trim or infer another country.
- No gender or country columns exist. India classification comes from the owner’s explicit instruction, not inferred from names or phone numbers.
- Names containing Gujarati script: **5**; names containing Devanagari: **48**. Preserve originals and verify a separate English display name before the eventual bulk import. There are also 8 rows with non-ASCII punctuation/Latin characters; those are not automatically a non-English language problem.
- Second tab has the exact title `internation ` (trailing space), sheetId 169624880; its bounded A1:Z1000 read returned no values.
- File modified time was unchanged throughout the read: 2026-11-19T05:49:42.333Z.

This audit did not edit the source Sheet, import participants, or allocate calling data. No names or phone numbers are stored in this source-code document. The normalized master pool and chunked import are now implemented in worker/master.js and migration 0001_master_people.sql. This audit is not an import receipt: read the live master import status to verify stored counts. The legacy small CSV importer still has its 1,000-row limit; the normalized master pool is the destination for this full Sheet dataset.
