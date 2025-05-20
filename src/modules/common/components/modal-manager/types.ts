"use client"

import type { ReactNode } from "react"
import type { ResponsiveModalProps } from "../responsive-modal"

export interface ModalSettings
  extends Omit<ResponsiveModalProps, "opened" | "onClose" | "children"> {
  title?: React.ReactNode
  children?: React.ReactNode
  onClose?: () => void
}

export interface OpenModalProps extends ModalSettings {
  modalId?: string
}

export interface UpdateModalProps extends ModalSettings {
  modalId: string
}

export interface OpenContextModalProps<
  TModal extends string,
  TProps = Record<string, unknown>
> {
  modal: TModal
  modalId?: string
  title?: React.ReactNode
  innerProps: TProps
  modalProps?: Omit<ModalSettings, "title" | "children">
}

export interface UpdateContextModalProps<TProps = Record<string, unknown>> {
  modalId: string
  title?: React.ReactNode
  innerProps?: TProps
  modalProps?: Omit<ModalSettings, "title" | "children">
}

export interface ContextModalProps<TProps = Record<string, unknown>> {
  context: ModalContextType
  id: string
  innerProps: TProps
}

export interface ConfirmModalProps {
  title?: React.ReactNode
  children?: React.ReactNode
  labels?: {
    confirm?: string
    cancel?: string
  }
  onConfirm?: () => void
  onCancel?: () => void
  modalProps?: Omit<ModalSettings, "title" | "children">
}

export interface ModalContextType {
  labels: {
    confirm?: string
    cancel?: string
  }
  openModal: (props: OpenModalProps) => string
  openContextModal: <TModal extends string, TProps>(
    props: OpenContextModalProps<TModal, TProps>
  ) => string
  openConfirmModal: (props: ConfirmModalProps) => string
  closeModal: (modalId: string) => void
  closeAllModals: () => void
  updateModal: (props: UpdateModalProps) => void
  updateContextModal: <TProps>(props: UpdateContextModalProps<TProps>) => void
}

export interface ModalProviderProps {
  children: ReactNode
  modals?: Record<string, React.ComponentType<any>>
  labels?: {
    confirm?: string
    cancel?: string
  }
}

export interface ModalState {
  id: string
  isContextModal?: boolean
  component?: React.ComponentType<any>
  innerProps?: Record<string, unknown>
  title?: React.ReactNode
  children?: React.ReactNode
  modalProps?: Omit<
    ResponsiveModalProps,
    "opened" | "onClose" | "children" | "title"
  >
}
