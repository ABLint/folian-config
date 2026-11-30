# AI model catalogue maintenance

## Distribution and maintenance

`/v1/models` distributes a curated Folian catalogue. Desktop checks at startup and then
on a 24-hour interval; its manual refresh forces a request and retains the previous valid
catalogue when a request fails. The updated Studio client also checks at page load,
manual refresh, reconnect and after 24 hours, including when a background tab becomes visible. Neither client discovers new models directly from provider APIs.

The AI model catalogue audit workflow runs at 04:23 UTC and can also be dispatched manually.
Set repository Actions secrets `FOLIAN_AUDIT_OPENAI_API_KEY` and
`FOLIAN_AUDIT_ANTHROPIC_API_KEY` to give it Models API access. The workflow writes an
account-scoped report with missing and newly listed IDs to the run summary. Missing IDs
need lifecycle review. New IDs need capability and adapter review before publication.
Missing credentials are reported as incomplete.

`npm run audit:models`
can check exact catalogue IDs against the configured OpenAI and Anthropic Models APIs
when the respective API keys are supplied. `npm test` runs the offline schema audit and
does not verify provider availability. Gemini, OpenRouter, and OpenAI-compatible request
paths exist in application code, but are not part of the Beta model/provider catalogue;
Gemini is not in the Beta provider picker. OpenRouter and compatible endpoints allow
account-specific model IDs, so they do not have a single centrally curated model list.

## Manual release workflow

1. Review each supported provider's official model overview, API reference, release notes,
   and deprecation schedule. Do not use consumer-app availability as evidence of API access.
2. Verify exact IDs and limits from the official documentation. When credentials are
   available, run the provider Models API check. Mark `verificationStatus` as
   `documentation_only` unless a provider API response has verified the ID. A Models API
   listing alone does not prove Folian request compatibility.
3. Check the provider adapter and request profile for message format, reasoning controls,
   structured output, streaming, context budgeting, and output limits. Use a disposable
   project for representative workflow checks before calling an entry Folian-supported.
4. Keep one reasonably priced writing recommendation per provider. Preserve active saved
   IDs as `legacy_supported`; only use `deprecated` or `unavailable` when the provider
   publishes a lifecycle change or the authenticated Models API confirms the ID is gone.
5. Update `data/models.json`, increment its `configurationVersion`, and set `publishedAt`
   immediately before the configuration release. Keep the current schema when existing
   fields represent the required data.
6. Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`. Deploy this
   repository, then verify `/v1/models`, ETag/version, and refresh in Desktop and Studio.
   Preserve the current production commit as the rollback point.

## Current release evidence

Catalogue entries with `verificationStatus: documentation_only` have exact identifiers
and capabilities confirmed in the provider's public API documentation, but have not been
checked against an authenticated account or live Folian workflows. Do not describe them as
live-tested. Before enabling another provider in this shared catalogue, add its provider
metadata and API-discovery checks, verify adapter compatibility, and confirm the target
Desktop release understands that provider.

For rollback, restore the previous document contents in a new commit and publish them
with a higher configuration version so clients that reject downgrades can recover.
