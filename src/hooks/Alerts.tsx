// src/hooks/useAppToast.ts
import { toast } from "sonner"
import { useCallback } from "react"

type ToastResponse = {
  type: "success" | "error" | "info" | "loading"
  message: string
}

export const useAppToast = () => {
  const notify = useCallback((res: ToastResponse) => {
    switch (res.type) {
      case "success":
        toast.success(res.message)
        break
      case "error":
        toast.error(res.message)
        break
      case "loading":
        toast.loading(res.message)
        break
      default:
        toast(res.message)
    }
  }, [])

  return { notify }
}
