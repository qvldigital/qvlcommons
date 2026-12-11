`ErrorState` for `not-found.tsx` and `error.tsx`. Calm, says what happened and what to do next; orange only for the main action, pink never.

```jsx
<ErrorState code="404" title="Seite nicht gefunden" description="Den Link gibt es nicht mehr. Von der Startseite aus findest du alles."
  action={<Button>Zur Startseite</Button>} />
```
