---
'react-resource-router': patch
---

Scope `useQueryParam` to its enclosing router so components rendered without a router cannot read or update a previous router's query parameters.
