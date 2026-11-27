Use `IconButton` for compact, self-evident actions (menu, close, language switch).

```jsx
<IconButton label="Menü" variant="ghost"><Icon name="menu" size={22} /></IconButton>
```

`sm` and `md` are both 44 px (the touch minimum); `sm` only uses a smaller chamfer.

`variant="danger"` is a bare icon in the error colour for removing or withdrawing (e.g. a player from the roster); always pair it with a confirmation.
