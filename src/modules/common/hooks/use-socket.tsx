import { useEffect, useState } from "react"
import { io, Socket } from "socket.io-client"

export const useSocket = (url: string) => {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [connectionError, setConnectionError] = useState<string | null>(null)

  useEffect(() => {
    const newSocket = io(url, {
      transports: ["websocket"],
    })

    newSocket.on("connect", () => {
      setIsConnected(true)
      setConnectionError(null)
    })

    newSocket.on("connect_error", (error: Error) => {
      // Added type annotation
      setIsConnected(false)
      setConnectionError(`Connection error: ${error.message}`)
    })

    newSocket.on("disconnect", () => {
      setIsConnected(false)
      setConnectionError("Disconnected from server")
    })

    setSocket(newSocket)

    return () => {
      newSocket.disconnect()
    }
  }, [url])

  const emit = (eventName: string, data?: any) => {
    if (socket) {
      socket.emit(eventName, data)
    }
  }

  const on = (eventName: string, callback: (data: any) => void) => {
    if (socket) {
      socket.on(eventName, callback)
    }
  }

  const off = (eventName: string, callback?: (data: any) => void) => {
    if (socket) {
      socket.off(eventName, callback)
    }
  }

  return {
    emit,
    on,
    off,
    isConnected,
    connectionError,
  }
}
