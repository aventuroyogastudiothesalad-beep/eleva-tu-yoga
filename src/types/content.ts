// ─── Language ───────────────────────────────────────────────────────────────

export type Lang = 'it' | 'en' | 'es'

export type I18n = {
  it: string
  en: string
  es: string
}

// ─── Meta ────────────────────────────────────────────────────────────────────

export interface ContentMeta {
  title: I18n
  author: string
  version: string
  last_updated: string
}

// ─── Shared ──────────────────────────────────────────────────────────────────

export interface AccordionItem {
  id: string
  title: I18n
  body: I18n
}

export interface TimelineItem {
  time: string
  title: I18n
  text: I18n
}

export interface PoseCategory {
  id: string
  label: I18n
  color: 'purple' | 'teal' | 'coral'
  poses: string[]
}

// ─── Sections ────────────────────────────────────────────────────────────────

export interface FilosofiaSection {
  nav: I18n
  tag: I18n
  title: I18n
  description: I18n
  quote: I18n
  questions: {
    id: string
    question: I18n
    answer: I18n
  }[]
  first_class_box: I18n
}

export interface RegleCard {
  id: string
  color: 'purple' | 'teal' | 'coral'
  label: I18n
  title: I18n
  text: I18n
}

export interface StrutturaSection {
  nav: I18n
  tag: I18n
  title: I18n
  description: I18n
  rules: RegleCard[]
  timeline: TimelineItem[]
  pose_categories: PoseCategory[]
}

export interface BiomeccanicaSection {
  nav: I18n
  tag: I18n
  title: I18n
  description: I18n
  accordion: AccordionItem[]
  note: I18n
}

export interface PoseFamily {
  family: I18n
  peak: string
  prep: I18n
  counter: I18n
}

export interface SequenziazioneSection {
  nav: I18n
  tag: I18n
  title: I18n
  description: I18n
  key_elements: { title: I18n; text: I18n }[]
  steps: { num: string; title: I18n; text: I18n }[]
  pose_families: PoseFamily[]
}

// Classes

export interface ClassPhase {
  time: string
  title: I18n
  text: I18n
}

export interface FrameworkOption {
  it: string
  en: string
  es: string
}

export interface FrameworkBlock {
  id: string
  part: string
  title: I18n
  goal: I18n
  example?: I18n
  options: FrameworkOption[]
}

export interface YogaClass {
  id: string
  level: I18n
  peak_pose: string
  duration?: string
  type?: 'framework' | 'standard'
  theme: {
    title: I18n
    sutra: string
    quote: I18n
  }
  // standard classes use phases
  phases?: ClassPhase[]
  // framework classes (clase corta) use blocks + principles
  principles?: I18n[]
  blocks?: FrameworkBlock[]
}

export interface ClassiSection {
  nav: I18n
  tag: I18n
  title: I18n
  description: I18n
  list: YogaClass[]
}

export interface OnlineSection {
  nav: I18n
  tag: I18n
  title: I18n
  description: I18n
  adjustments: { title: I18n; text: I18n }[]
  checklist: AccordionItem[]
}

export interface FeedbackSection {
  nav: I18n
  tag: I18n
  title: I18n
  description: I18n
  items: AccordionItem[]
  cue_order_box: I18n
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export interface Content {
  meta: ContentMeta
  sections: {
    filosofia: FilosofiaSection
    struttura: StrutturaSection
    biomeccanica: BiomeccanicaSection
    sequenziazione: SequenziazioneSection
    classi: ClassiSection
    online: OnlineSection
    feedback: FeedbackSection
  }
}
