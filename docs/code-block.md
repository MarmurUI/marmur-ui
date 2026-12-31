# Code block

A piece of code to read and copy. Every example on this site uses it.

```tsx
<CodeBlock title="settings.tsx">{code}</CodeBlock>
```

## Installation

```bash
npx marmurui add code-block
```

### Usage

```tsx
import { CodeBlock } from "@/components/code-block"

<CodeBlock title="install.sh">npm install</CodeBlock>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| title | `ReactNode` |  | Above the code, on the left: a file name, for example. |
| children | `string` |  | The code. JSX gets its colors by itself. |
