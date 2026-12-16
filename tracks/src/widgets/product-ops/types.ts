export type Text = { ru: string; en: string };

export type TopicDef = {
  id: string;
  title: Text;
  detail: Text;
  why: Text;
  where: Text;
  href?: string;
};

export type StageDef = {
  id: string;
  index: string;
  title: Text;
  when: Text;
  summary: Text;
  why: Text;
  build?: Text;
  source: { label: Text; href: string; note: Text };
  practice: { label: Text; href: string; note: Text };
  topics: TopicDef[];
};
