# Theme tokens

Use the names below inside a variant’s `tokens` object. For example, `"editor-bg": "#f6faf9"` changes the editor background. In a CSS snippet, add the `--mw-` prefix and use `var()` to read a token.

```css
[data-mw-region="sidebar"] {
  border-right: 1px solid var(--mw-border-strong);
}
```

[Create a theme](./creating-themes) shows a complete file. <a href="/themes/harbor.theme.json" download>Download Harbor</a> to try both variants.

## Core tokens

Include these seven tokens in each variant to avoid fallback warnings. A more specific token in the same variant overrides a derived value.

| Token | Controls |
| --- | --- |
| `bg-primary` | Main background, active tab, toolbar, editor, and view backgrounds |
| `bg-secondary` | Sidebar, inactive tabs, timeline and calendar headers |
| `bg-elevated` | Dialogs, editor tooltips, and résumé surfaces |
| `border-default` | Standard borders, timeline grid lines, and calendar grid |
| `text-primary` | Main text, editor text, event titles, and headings |
| `text-muted` | Secondary details, editor comments, gutter labels, and event dates |
| `accent` | Selected controls and the base color for accent shades |

## Interface

| Purpose | Tokens |
| --- | --- |
| Hover, pressed state, and overlay | `bg-hover`, `bg-active`, `bg-backdrop` |
| Borders and keyboard focus | `border-subtle`, `border-strong`, `ring-focus` |
| Supporting text and button labels | `text-secondary`, `text-on-accent` |
| Accent states | `accent-hover`, `accent-subtle`, `accent-muted`, `accent-border` |
| Accent shades, light to dark | `accent-50`, `accent-100`, `accent-200`, `accent-300`, `accent-400`, `accent-500`, `accent-600`, `accent-700`, `accent-800`, `accent-900`, `accent-950` |
| Errors | `status-error`, `status-error-bg` |
| Warnings | `status-warning`, `status-warning-bg` |
| Success | `status-success`, `status-success-bg` |
| Information | `status-info`, `status-info-bg` |
| Panel backgrounds | `sidebar-bg`, `tab-bg`, `tab-active-bg`, `toolbar-bg`, `dialog-bg` |
| Corner radii | `radius-sm`, `radius-md`, `radius-lg` |
| Shadows | `shadow-sm`, `shadow-md` |
| Font families and interface size | `font-ui`, `font-mono`, `font-editor`, `font-size-ui` |

Use CSS lengths such as `"0.5rem"` for radii and `"14px"` for font size. Font families can include fallbacks, such as `"Georgia, serif"`.

## Layout

These optional tokens apply to the app. Use a nonnegative length such as `"8px"` or `"0.5rem"`. Zero can also be written as `"0"`. Invalid values produce an import warning and fall back to the default. The app limits the rendered dimensions to the ranges below.

| Token | Default | Range | Controls |
| --- | --- | --- | --- |
| `tab-width` | `13rem` | 5–32rem | Preferred tab width. Tabs shrink to share the row. |
| `tab-radius` | `0.4375rem` | CSS radius | Corner radius of each tab |
| `tab-padding-y` | `0.2rem` | 0–0.5rem | Space above and below the tab label |
| `tab-gap` | `0.0625rem` | 0–1rem | Gap between items in the row, including each side of a divider |
| `tab-row-height` | `40px` | 32–64px | Height of the tab row and sidebar controls when the system supplies no title bar height |
| `tab-row-padding-top` | `0.275rem` | 0–0.5rem | Space above the tabs |
| `tab-row-padding-left` | `1.5rem` | 0–4rem | Leading space in each pane |
| `tab-row-padding-left-collapsed` | `0.75rem` | 0–4rem | Leading space in the first pane when the left sidebar is hidden, after the toggle area |
| `toolbar-height` | `28px` | 24–64px | Height of the desktop browser menu bar |
| `toolbar-padding-x` | `0.5rem` | 0–1.5rem | Horizontal padding in each menu bar button |
| `chrome-edge-padding` | `0.5rem` | 0–24px | Inset of the left sidebar toggle and spacing at the right edge of the last pane |
| `chrome-panel-padding` | `0.75rem` | 0–24px | Inset of the right sidebar toggle and right panel controls |
| `sidebar-row-padding-y` | `0.2rem` | 0–0.75rem | Vertical padding of open tabs and files in the sidebar |
| `sidebar-row-padding-x` | `0.5rem` | 0–1.5rem | Horizontal padding of sidebar tree items |
| `menu-item-padding-x` | `0.5rem` | 0–1.5rem | Horizontal padding in app menu and context menu items |
| `menu-item-padding-y` | `1px` | 0–0.75rem | Vertical padding in desktop app menu and context menu items |
| `dialog-padding` | `0.5rem` | 0–1.5rem | Base inset for dialog headers, form edges, and settings sections |
| `button-padding-x` | `0.5rem` | 0–1.5rem | Horizontal padding of standard dialog actions and settings tabs |
| `button-padding-y` | `0.25rem` | 0–0.75rem | Vertical padding of primary and secondary dialog actions and settings tabs |
| `editor-max-width` | `768px` | 20–200rem | Width used to center the editor text, gutter, and inline content |
| `editor-padding-x` | `1rem` | 0–4rem | Outer space on both sides of the editor scroller |
| `editor-gutter-gap` | `0px` | 0–3rem | Extra space between the gutter and the text |

The desktop window can reserve space for its own controls. The tab row’s left padding starts after any reserved space. In a split view, only the first pane uses the collapsed value. On small screens, the app uses a separate tab switcher and keeps larger menu bar controls.

[Try a compact layout](./creating-themes#adjust-the-layout) to see these settings together.

## Editor

| Purpose | Tokens |
| --- | --- |
| Background and text | `editor-bg`, `editor-fg` |
| Gutter | `editor-gutter-bg`, `editor-gutter-fg` |
| Cursor and selection | `editor-cursor`, `editor-selection`, `editor-active-line` |
| Tooltips | `editor-tooltip-bg`, `editor-tooltip-fg`, `editor-tooltip-border` |
| Selected suggestion | `editor-tooltip-selected-bg`, `editor-tooltip-selected-fg` |
| Dates and repetition | `syntax-date`, `syntax-recurrence` |
| Sections, tags, and lists | `syntax-section`, `syntax-tag`, `syntax-list` |
| Keys and values | `syntax-key`, `syntax-value` |
| Comments and subdued text | `syntax-comment`, `syntax-muted` |
| Links and headings | `syntax-link`, `syntax-heading` |
| Code and quotations | `syntax-code-bg`, `syntax-blockquote-border` |

## Bundled views

Set these tokens in the theme JSON. The app sends them to the embedded views and includes them in HTML exports. Local CSS stays in the host app.

| Purpose | Tokens |
| --- | --- |
| Timeline surfaces | `timeline-bg`, `timeline-header-bg` |
| Grid lines | `timeline-marker-stroke`, `timeline-marker-hover-stroke` |
| Weekends and current time | `timeline-weekend-fill`, `timeline-now-line` |
| Groups | `timeline-group-fill`, `timeline-group-stroke`, `timeline-group-text` |
| Event labels | `timeline-event-title`, `timeline-event-date` |
| Event bars and progress | `timeline-event-bar-fill`, `timeline-event-bar-stroke`, `timeline-percent-fill` |
| Calendar surfaces | `calendar-bg`, `calendar-header-bg`, `calendar-grid-border` |
| Calendar dates and events | `calendar-today-bg`, `calendar-event-text` |
| Résumé surfaces | `resume-bg`, `resume-surface`, `resume-border` |
| Résumé text | `resume-heading`, `resume-link` |

## CSS regions

Use `[data-mw-region="…"]` to scope a rule to `sidebar`, `right-sidebar`, `tabs`, `toolbar`, `editor`, `view`, or `dialog`. The `view` region is the panel around the visualization. To limit a rule to one mode, start the selector with `:root[data-theme="light"]` or `:root[data-theme="dark"]`.

Avoid broad rules that hide dialogs. If a snippet makes the controls hard to reach, [start in safe mode](./themes#recover-from-a-broken-theme).
