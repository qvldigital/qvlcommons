`InfoButton` hides a longer explanation until someone asks for it. Keep visible what people need to fill something in (format, required field) and notes that guard an action (a role is lost, a mail goes out, Safe Space).

```jsx
<h2>Level-Vorschläge</h2>
<InfoButton label="Mehr Infos zu Level-Vorschlägen">Die Vorschläge beruhen auf der Vorsaison.</InfoButton>
```

Place it **beside** a heading or `<label>`, never inside a heading, label, link, button or `<summary>`: inside them it changes their name or takes over their click. Pass a translated `label` that says what the button explains. Needs `tokens/utilities.css`.
