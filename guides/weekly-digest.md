# Build a weekly digest

Suppose a store reports an incident on June 18 and TrustCheck adds it to the catalog on July 1. A report covering new additions for July 1–7 should include the store, even though the incident happened in June.

| Decision | Field | Reason |
| --- | --- | --- |
| Include an entry in the report | `addedDate` | When it became visible in the catalog |
| Show the incident timeline | `date` | When the breach occurred |
| Display the volume | `pwnCount` | Records in this entry |
| Explain the exposure | `fields` | Categories of affected data |

1. Fetch `GET /api/breaches?limit=120` once per run. Save the current date in UTC.
2. Include entries added today and the preceding six calendar days. Skip missing or invalid dates.
3. If all 120 slots are filled and the oldest addition still falls inside your window, mark the result as potentially incomplete. The endpoint returns a limited snapshot.
4. Label the report with the time window and number of entries actually shown. Keep weekly counters from `/api/stats` separate since the reporting windows may differ.
5. Save output after a successful request. Retain prior reports when the service is unavailable.

Try the [TrustCheck digest tool](https://github.com/trustcheckdev/trustcheck-digest) for Markdown and Atom output. Its offline example requires only Python.

[Back to public data](../README.md)
