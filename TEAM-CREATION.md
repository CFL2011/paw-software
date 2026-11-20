# Owner team creation

Calling Data → Create team / upload image. Select the batch and phase first.

- A PNG/JPEG/WebP screenshot (up to 10 MB) is read locally using pinned, same-origin Tesseract.js 6.0.1, tesseract.js-core 6.0.0 and @tesseract.js-data/eng 1.0.0 (best_int). No image is sent to an external OCR service or stored in the database.
- The parser recognizes spreadsheet-style columns with leader titles above Name / Phone Number headers. International titles set the calling group on that leader and their members. Arbitrary photo layouts or unclear text can fail; the editable draft is never automatically saved.
- Manual creation uses three steps: Leader name/phone/country, number of members with separate name/phone/country cards, then a complete confirmation. Members link to the leader automatically; countries are persisted and India/international groups must match. Image creation remains a separate choice with its existing editable draft.
- Owner can add/remove draft rows, edit names/phones, select roles/leaders/groups, or create the entire roster manually. Existing people have an Edit button in the same dialog; existing transfer safeguards remain in Team & roles.
- Names are English. Phone is optional and never inferred from a name. Review checkbox is required. Bulk save validates all rows before any roster mutation and uses the existing revision CAS transaction. Existing contacts, calls and allocation records are untouched.
- Existing exact name/role/phase entries are skipped. Conflicting leader/group changes must use Edit/Transfer. Team import does not activate login access or create passwords. All bulk APIs are main Owner only.

Validation: synthetic two-column OCR image recognized through Tesseract, parsed into three leaders/six members, including international mapping. Automated tests cover permissions, atomic rejection, duplicate retries, English names, group matching and bundled asset responses. No real team or participant records were modified during validation.

Saved teams are displayed in Calling Data above the contact pool as responsive leader cards with numbered member names and phones. The view reads active users for the selected batch/phase; it is Owner-only. Members without an active leader are displayed separately, never silently hidden. Both image and manual creation use the same stored roster.

Manual member count now stays in sync with the requested number and is revalidated at review, confirmation and the server. Saved leader cards support Edit leader, Add member, Edit member/leader link, and Remove. Assigned members must transfer their work before removal; unassigned members are deactivated without deleting history. Changing a leader link preserves member IDs and calls and updates master assignment display metadata transactionally. Allocation now uses Leader → scoped Member → call count for both Mission master and During data.

Owner-only assigned-member trial: a private link with trialMember and trialBatch opens the selected real member roster and assigned contacts as a scoped Member UI. /api/member-trial validates the main Owner, targets an active member and returns only that member/leader and their records. No membership, password, sharing or login permissions are changed. Calls and remarks are simulated in browser memory; all writes remain blocked and tel dialing remains disabled. A locked phase can be opened only inside this explicit Owner trial and is labelled accordingly. Exit restores the Owner batch. This is not a separate member authentication session.
