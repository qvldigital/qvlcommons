`Skeleton` as placeholder while data loads (`loading.tsx`, lists, cards). Mirror the layout of the final content, keep the area the same height to avoid jumps. No shimmer gradient; with reduced motion it stands still.

```jsx
<Skeleton lines={3} />
<Skeleton height={44} />
```
