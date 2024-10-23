import { Loader } from "@mantine/core"
import React from "react"

interface ResponseRenderProps<T> {
  data: T | undefined
  render: (data: T) => React.ReactNode
  empty?: React.ReactNode
  loading?: boolean
  loader?: React.ReactNode
}

function ResponseRender<T>({
  data,
  render,
  empty,
  loading,
  loader,
}: ResponseRenderProps<T>) {
  if (loading) {
    return loader ? <>{loader}</> : <Loader />
  }

  if (
    (Array.isArray(data) && data.length === 0) ||
    data === null ||
    data === undefined
  ) {
    return empty ? <>{empty}</> : null
  }

  return <>{render(data)}</>
}

export default ResponseRender
