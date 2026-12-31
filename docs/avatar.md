# Avatar

A person or a team as a small picture.

Without a picture there are initials, without a name there is an icon. The same happens when a picture does not load.

```tsx
<Avatar name="Marmur" src="/marble.webp" />
<Avatar name="Anna Kovalenko" />
<Avatar />
```

## Installation

```bash
npx marmurui add avatar
```

### Usage

```tsx
import { Avatar } from "@/components/avatar"

<Avatar name="Anna Kovalenko" />
```

## Examples

### Sizes

```tsx
<Avatar size="lg" name="Anna Kovalenko" />
<Avatar size="md" name="Anna Kovalenko" />
<Avatar size="sm" name="Anna Kovalenko" />
<Avatar size="xs" name="Anna Kovalenko" />
```

### Square

For a team, a company or a project, so it is not taken for a person.

```tsx
<Avatar shape="square" name="Marmur" src="/marble.webp" />
<Avatar shape="square" name="North Bank" />
```

### Online

```tsx
<Avatar name="Anna Kovalenko" isOnline />
<Avatar size="md" name="Tom Reed" isOnline />
<Avatar size="sm" name="Mia Laurent" isOnline />
```

### Group

Those who do not fit become a number.

```tsx
<AvatarGroup aria-label="Team" max={4} total={12}>
  <Avatar name="Anna Kovalenko" />
  <Avatar name="Tom Reed" />
  <Avatar name="Mia Laurent" />
  <Avatar name="Leo Sato" />
</AvatarGroup>
```

### With a name

```tsx
<div className="flex items-center gap-3">
  <Avatar name="Anna Kovalenko" />
  <div>
    <p className="text-sm font-semibold text-primary">Anna Kovalenko</p>
    <p className="text-sm text-tertiary">anna@example.com</p>
  </div>
</div>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| name | `string` |  | Name of the person or the team. Gives the initials and the text for screen readers. |
| src | `string` |  | The picture. |
| size | `"lg" \| "md" \| "sm" \| "xs"` | `"lg"` | 40, 32, 24 or 20. An AvatarGroup sets it for everyone inside. |
| shape | `"round" \| "square"` | `"round"` | Round for a person, square for a team. |
| isOnline | `boolean` | `false` | A green dot in the corner. |
| max | `number` |  | On AvatarGroup: how many to show. |
| total | `number` |  | On AvatarGroup: the whole number of people, when only some are here. |
