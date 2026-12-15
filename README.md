[![TrustCheck — Exposure intelligence](https://raw.githubusercontent.com/trustcheckdev/trustcheckdev/main/assets/hero.webp)](https://trustchecked.org/)

# TrustCheck public data

Build a service status panel, a feed of product updates or a weekly summary of newly cataloged breaches. These four endpoints return JSON over HTTPS and require no account or API key.

**[OpenAPI 3.1](./openapi.json)** · [Weekly digest guide](./guides/weekly-digest.md) · [Example client](./examples/catalog.mjs)

## Make a request

```sh
curl -fsS -G https://trustchecked.org/api/breaches --data-urlencode "q=Email addresses" --data "limit=10"
```

For an offline preview, run `node examples/catalog.mjs --sample` with Node.js 22+. The example reads the fictional entry embedded in the OpenAPI document. Remove `--sample` to read live metadata.

## Reference

| GET path | Use it for | Fields to read |
| --- | --- | --- |
| [`/api/health`](https://trustchecked.org/api/health) | Service availability | `ok`, `service`, `version`, `uptimeSeconds` |
| [`/api/stats`](https://trustchecked.org/api/stats) | Total and weekly counts | `totalBreaches`, `totalRecordsRaw`, `newThisWeekBreaches`, `newThisWeekRecords` |
| [`/api/announcements`](https://trustchecked.org/api/announcements) | Product news | `items[]` with ID, title, message, tag and creation time |
| [`/api/breaches`](https://trustchecked.org/api/breaches?limit=10) | Catalog metadata | `totalCatalog` and `items[]` sorted by latest addition |

The API returns envelopes for the two lists. SDKs may simplify these responses. For example, the Python method `announcements()` returns the list directly. The schema covers the fields used by these clients. Ignore additional fields.

### Filter the catalog

- `q` matches part of a breach title, domain or data class, ignoring case. Leave it empty for all categories.
- `limit` accepts 10 through 120. The default is 40.
- `totalCatalog` counts all catalog entries. Use the length of `items` for the number returned.
- `pwnCount` is a record count. A person can appear in multiple records. A catalog entry alone cannot establish that a particular account was affected.

### Handle errors

Check the HTTP status before decoding JSON. On a rate limit, pause and follow the server's retry guidance when available. Set a timeout and keep your last successful snapshot if the next request fails. Render external text as plain text.

## Choose a client

[Python](https://github.com/trustcheckdev/trustcheck-py) · [Go](https://github.com/trustcheckdev/trustcheck-go) · [TypeScript](https://github.com/trustcheckdev/trustcheck-js) · [PHP](https://github.com/trustcheckdev/trustcheck-php)

[TrustCheck](https://trustchecked.org/) · [Contact support](https://trustchecked.org/contact)
