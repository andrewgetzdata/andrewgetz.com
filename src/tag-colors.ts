// The color of every tag, on cards, post pages and the /stuff-i-made filters.
// To change one, swap its color name for any of these:
//   gray, blue, purple, teal, green, amber, red, pink
// A tag that is not listed here shows as gray.
const tagColors: Record<string, TagColor> = {
  'writing': 'gray',
  'code': 'gray',
  'web development': 'teal',
  'craft': 'amber',
  'design': 'amber',
  'personal': 'amber',
  'portfolio': 'amber',
};

// Each name is a `.badge-<name>-subtle` class in public/design-system.css.
const colorNames = ['gray', 'blue', 'purple', 'teal', 'green', 'amber', 'red', 'pink'] as const;
type TagColor = (typeof colorNames)[number];

const defaultColor: TagColor = 'gray';

/** The classes that draw a tag as a bubble in its color. */
export function tagClass(tag: string): string {
  const listed = Object.hasOwn(tagColors, tag) ? tagColors[tag] : defaultColor;
  const color = colorNames.includes(listed) ? listed : defaultColor;
  return `badge badge-${color}-subtle`;
}
