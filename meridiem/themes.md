# Themes

Open **Settings → Appearance** in Meridiem or Ante Meridiem to change the editor, sidebar, tabs, and bundled views together. You can switch themes while working. Your `.mw` file stays the same.

## Choose a light and dark theme

To use Paper during the day and Nord at night, choose **System** under **Appearance mode**. Set **Light theme** to **Paper** and **Dark theme** to **Nord**. The app switches when your operating system does. Each picker remembers its own selection.

![Appearance settings with System selected, Paper for light mode and Nord for dark mode](/themes/appearance.png)

Choose **Light** or **Dark** to stay in one mode. All six built-in themes have both variants.

| Theme | Palette |
| --- | --- |
| Default | Neutral gray surfaces and sage green controls |
| Paper | Warm whites and browns with a terracotta accent |
| Solarized | Cream or deep teal surfaces with blue accents |
| Catppuccin | Latte in light mode and Mocha in dark mode |
| Nord | Cool grays and icy blues |
| High Contrast | Strong borders and high-contrast text |

Under **Accent color**, pick a swatch or choose **Custom**. The override follows you across themes. Choose **Reset to theme default** to use each theme’s own accent again.

## Import a theme

1. <a href="/themes/harbor.theme.json" download>Download the Harbor starter theme</a>.
2. In **Settings → Appearance → Custom themes**, choose **Import theme JSON** and open the file. You can also choose **Paste JSON**, paste the contents, and click **Import**.
3. Try **Light** and **Dark** to see both variants. Importing a theme selects it for each variant it includes. A dark-only theme appears when you switch to dark mode.

For narrower tabs, a shorter toolbar, and tighter sidebar spacing, <a href="/themes/harbor-compact.theme.json" download>download Harbor Compact</a> and import it the same way.

Want to change Harbor’s colors? [Create a theme](./creating-themes) walks through the file and shows how to preview edits on desktop.

## Keep a tag the same color

A theme supplies colors for tags that have no color of their own. If a color carries meaning, set it in the [document header](/syntax/tags#colors).

```mw
---
#blocked: #c24136
---
2027-05-04: Await permit #blocked
2027-05-05: Book ferry #travel
```

Switch themes and watch the swatches in the editor. `#blocked` stays red. `#travel` follows the theme palette. The [timeline styling rules](/visualizations/timeline/styling#styling-precedence) also let you style individual events.

## Customize the editor with CSS

Use **CSS snippets** for local changes to the interface. For example, to make dates stand out in light mode, choose **Add CSS snippet**, give it a name, paste this rule, and choose **Save snippet**.

```css
:root[data-theme="light"] {
  --mw-syntax-date: #9a3412;
}
```

New snippets are enabled when you save them. Toggle a snippet off to compare, or choose **Disable all snippets**. On desktop, **Open snippets folder** lets you edit individual `.css` files. Enable each file in Appearance.

CSS runs in the app and editor. To change the timeline, calendar, résumé, or an HTML export, use [theme tokens](./theme-tokens) in JSON. For shortcuts that insert text as you type, see [editor snippets](./snippets).

## Share your colors

| What you want to share | What to send |
| --- | --- |
| An interactive view with the colors you see now | Export the view as **HTML** from the app. The file includes the active variant, accent override, and tag colors. |
| A theme someone else can install | Choose **Export current theme** in Appearance. The JSON contains the theme definition, including any other variant it provides. Your personal accent override and CSS snippets stay separate. |
| Events with specific tag colors | Share the `.mw` file with the tag colors defined in its header. Readers can choose their own theme. |

The [desktop CLI](/cli#mw-render-file) accepts `--theme light` and `--theme dark`. Use the app’s HTML export for a named or imported theme.

## Recover from a broken theme

Open the Command Palette with **Cmd+P** or **Ctrl+P** and run **Appearance: Reset theme and disable all CSS snippets**. This restores both Default variants, clears your accent override, and turns off snippets. It keeps your theme and snippet files.

If you can’t reach the controls, start in safe mode.

- **Browser** — add `?safeTheme=1` before any `#` in the app URL. If the URL already has a query, add `&safeTheme=1` instead.
- **Desktop** — quit the app completely and launch its executable with `--safe-theme`.

Safe mode bypasses your customizations for that session. In Appearance, choose **Reset theme & disable all snippets** before reopening normally if you want the reset to stick.
