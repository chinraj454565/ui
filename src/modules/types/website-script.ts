export enum ScriptPosition {
  HEAD = "HEAD",
  BODY_START = "BODY_START",
  BODY_END = "BODY_END",
}

export interface IWebsiteScript {
  id: string
  title: string
  content: string
  position: ScriptPosition
  isEnabled: boolean
  priority: number
  createdAt: string
  updatedAt: string
  metadata?: Record<string, any>
}

export interface ICreateWebsiteScript {
  title: string
  content: string
  position: ScriptPosition
  isEnabled?: boolean
  priority?: number
  metadata?: Record<string, any>
}

export interface IUpdateWebsiteScript {
  title?: string
  content?: string
  position?: ScriptPosition
  isEnabled?: boolean
  priority?: number
  metadata?: Record<string, any>
}
