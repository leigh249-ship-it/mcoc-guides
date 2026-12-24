// Shape of a guide under the "Modes" nav item. Pages: /modes/<id>.
// Sections with nothing in them are simply left out.
export interface ModeSection {
  heading: string;
  text?: string[];
  list?: string[];
  table?: { caption?: string; head: string[]; rows: string[][] };
  // Champion names must match the champion database to be linked.
  champions?: { name: string; note?: string }[];
}

export interface ModeGuide {
  id: string;
  title: string;
  subtitle: string;
  blurb: string;
  checked: string; // date the sources were last read
  sections: ModeSection[];
  sources: { label: string; url: string }[];
}
