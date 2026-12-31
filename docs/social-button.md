# Social button

Signs in with an account from another service.

Behavior: [React Aria Button](https://react-aria.adobe.com/Button)

The logos keep their own shapes and colors.

```tsx
<SocialButton brand="google" />
<SocialButton brand="apple" />
<SocialButton brand="github" />
<SocialButton brand="figma" />
<SocialButton brand="facebook" />
<SocialButton brand="x" />
```

## Installation

```bash
npx marmurui add social-button
```

### Usage

```tsx
import { SocialButton } from "@/components/social-button"

<SocialButton brand="google" />
```

## Examples

### Icon only

```tsx
<SocialButton brand="google" iconOnly />
```

### Sizes

```tsx
<SocialButton size="lg" brand="google">Google</SocialButton>
<SocialButton size="md" brand="google">Google</SocialButton>
<SocialButton size="sm" brand="google">Google</SocialButton>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| brand | `"google" \| "apple" \| "github" \| "figma" \| "facebook" \| "x"` |  | The service. |
| children | `string` | `"Continue with …"` | Text of the button. |
| iconOnly | `boolean` | `false` | Only the logo. The text goes to screen readers. |
| size | `"lg" \| "md" \| "sm"` | `"lg"` | Height 40, 32 or 24. |
| fullWidth | `boolean` | `false` | As wide as the place it is in. |

## Keyboard

| Key | What it does |
| --- | --- |
| Enter, Space | Presses the button. |
| Tab | Moves to the next control. |
