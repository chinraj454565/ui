import { Loader } from "@mantine/core"
import React from "react"

interface ResponseRenderProps<T> {
  data: T | undefined
  render: (data: T) => React.ReactNode
  empty?: React.ReactNode
  loading?: boolean
  loadingMore?: boolean
  loader?: React.ReactNode
}

function ResponseRender<T>({
  data,
  render,
  empty,
  loading,
  loadingMore,
  loader,
}: ResponseRenderProps<T>) {
  // Only show loader for initial loading, not when loading more
  if (loading && !loadingMore) {
    return loader ? <>{loader}</> : <Loader />
  }

  if (!data) {
    return null
  }

  if (Array.isArray(data) && data.length === 0) {
    return empty ? <>{empty}</> : null
  }

  return <>{render(data)}</>
}

export default ResponseRender
