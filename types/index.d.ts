// A decision Claude proposes: its label, the proposal in one sentence and, optionally, answers of its
// own in place of agree and disagree, each with an optional longer text (`details`, same order; ''
// for none) that is sent in its place.
export type Proposal = { label: string; text: string; options?: string[]; details?: string[] }
// Agree, disagree, the index of the chosen answer button, an answer the user writes in the remark
// field ('own', the circle just before the field), or nothing yet.
export type Decision = 'agree' | 'disagree' | 'own' | number | null
// A row of the bar: the proposal with its choice and remark.
export type Row = { p: Proposal; d: Decision; r: string }
// The last hidden set: each row with its choice and remark.
export type LastHidden = { rows: Row[]; show: boolean }

declare module 'claude-code' {
  interface PluginState {
    'decision-bar': {
      rows: Row[]
      sentRemarks: Record<string, string>
      hiddenLabels: string[]
      lastHidden: LastHidden | null
      collapsed: boolean
      editing: string[]
      answered: Record<string, string>
      answeredRemarks: Record<string, string>
      fieldRounds: Record<string, number>
      texts: Record<string, string>
    }
  }
}
