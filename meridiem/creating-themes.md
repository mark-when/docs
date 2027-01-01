# Create a theme

Start with <a href="/themes/harbor.theme.json" download>harbor.theme.json</a>. This file defines both versions of Harbor. The same four events appear below in light and dark mode.

![Harbor light with teal and orange event bars on a pale background](/themes/harbor-light.png)

![Harbor dark with mint and peach event bars on a deep blue background](/themes/harbor-dark.png)

## Make your first change

1. Rename the file to `cove.theme.json`. Inside the file, change `id` to `cove` and `name` to `Cove`.
2. Under `variants.light.tokens`, change `syntax-date` to `#7043a1`. Leave the dark variant alone.
3. In **Settings → Appearance**, choose **Import theme JSON** and select your file. Choose **Light** and open a Markwhen document. Dates should now be purple. Switch to **Dark** to see the original peach dates.

Reimporting a file with the same ID updates your imported copy. Give each new theme a unique ID, especially when starting from **Export current theme**. The ID `default` is reserved. Avoid reusing built-in or desktop theme IDs.

## Understand the file

A theme has a display name, a stable ID, and at least one variant. A token is a named value such as `syntax-date`. Multiple parts of the app can use the same token.

<<< @/public/themes/harbor.theme.json

| Field | What to put here |
| --- | --- |
| `schemaVersion` | The number `1` |
| `id` | 1–64 characters. Start with a letter or digit. The remaining characters can also include `.`, `_`, and `-`. |
| `name` | The label in the theme picker |
| `author`, `description` | Optional text |
| `variants` | `light`, `dark`, or both |
| `isDark` | `false` inside `light` and `true` inside `dark` |
| `tokens` | An object whose keys are [token names](./theme-tokens) and whose values are CSS strings |
| `tagPalette` | An optional array of colors for automatically colored tags. Use hex colors for consistent results across views. |

For autocomplete, <a href="/themes/theme-v1.schema.json" download>download the JSON Schema</a> beside your theme and add `"$schema": "./theme-v1.schema.json"` as a top-level field. The app also checks token names and values when you import.

## Pick the colors that matter

Start with the seven [core tokens](./theme-tokens#core-tokens). The app derives related colors from them and fills in other missing tokens from Default Light or Default Dark.

- **Set the background once.** `bg-primary` supplies the editor, timeline, calendar, and résumé backgrounds. To give just the timeline its own background, set `timeline-bg`.
- **Use a hex accent.** A three- or six-digit hex value lets the app calculate hover colors, lighter and darker shades, and contrasting button text. If your changes seem to have no effect, choose **Reset to theme default** under **Accent color**.
- **Separate tag text from event colors.** `syntax-tag` colors the text of `#crew` in the editor. `tagPalette` colors its swatch and corresponding events. The palette repeats when the app runs out of colors. A [color declared in the document](/syntax/tags#colors) takes priority.

## Adjust the layout

To fit more tabs on screen, add these entries to the existing `tokens` object in each variant. Keeping the same dimensions in both variants avoids a shift when your system changes appearance.

```json
{
  "tab-width": "10rem",
  "tab-row-height": "34px",
  "tab-row-padding-left": "8px",
  "tab-row-padding-left-collapsed": "4px",
  "sidebar-row-padding-y": "1px"
}
```

Open several tabs, then toggle the left sidebar to check both offsets. To compare with the original, <a href="/themes/harbor-compact.theme.json" download>download Harbor Compact</a> and import it alongside Harbor. The two themes share a palette and have different IDs, so you can switch between them. See [layout tokens](./theme-tokens#layout) for the full list of defaults and limits.

## Preview edits on desktop

In **Settings → Appearance → Custom themes**, choose **Open themes folder**. Save `cove.theme.json` directly in that folder, select Cove, and edit the file in a text editor. The desktop app watches for changes. Choose **Reload** to rescan manually.

For an optional companion stylesheet, use one of these layouts.

```text
themes/
  cove.theme.json
  cove.css
```

```text
themes/
  cove/
    theme.json
    theme.css
```

Companion CSS applies while that theme is active. For a tweak you want to keep across themes, add a [CSS snippet](./themes#customize-the-editor-with-css) instead. Only install CSS you trust. CSS can change the layout or hide controls.

## Check your theme before sharing

Try the same document in both modes. Check the selected text, cursor, menus, and event labels against their backgrounds. Export a view as HTML and open it in a browser to see what readers get without your local CSS.

If a token is ignored, look for warnings under **Custom themes**. Write just the CSS value, such as `"#086960"`. Declarations, URLs, and imports are rejected. Unknown but valid names are kept as custom properties, so check spelling if a color has no visible effect.

Send the JSON file to share the theme. If you also use a companion stylesheet, include it separately with the desktop folder layout above.
