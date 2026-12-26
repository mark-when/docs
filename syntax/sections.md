# Sections

Write `section` followed by an optional title. Put `endSection` on its own line to close the innermost section. The keywords are case-sensitive. Indentation is optional.

```mw
section Family
  section Babysitting #home
  2027-01-08 17:00 / 21:00: Dinner out
    sitter: Grandma

  # Bedtime
  - Choose two books
  - Lights out at eight
  endSection

  2027-01-10: Family reunion
endSection

2027-01-12: Dentist appointment
```

Here, the bedtime heading and checklist belong to the dinner event. The reunion belongs to Family, and the dentist appointment sits outside both sections. A tag like `#home` still labels its section.

If you leave out a closing line, the section extends to the end of the document and the parser reports a warning. A stray `endSection` also produces a warning.

## Presentation

Place [properties](/syntax/properties) directly below the opening line. The default `style: group` creates a collapsible group. The parser reports `expanded: false` as a request to start collapsed. Use `style: section` for a full-width section in the timeline.

```mw
section Launch
style: group
expanded: false
timezone: America/New_York

2027-04-15 09:00: Review
endSection
```

## Migrating heading-based documents

Starting with parser 2.0, Markdown headings in an event stay in its description. Replace each structural heading with `section Title` and close it with `endSection` before a sibling or parent section begins.

The parser package includes a converter. With the package installed, run the following command using a **different output file**.

```sh
npx --no-install markwhen-convert-sections old.mw > converted.mw
```

Review the result before replacing the original. The converter treats every heading from `#` through `######` outside fenced YAML as a section, including any you intended as prose. It stops if it encounters explicit section markers.
