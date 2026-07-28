import { useState, useCallback } from 'react'

export function useCopyAddress(address: string, timeoutMs = 2000) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(false)

  const copy = useCallback(async () => {
    setError(false)

    // Modern Clipboard API
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(address)
        setCopied(true)
        setTimeout(() => setCopied(false), timeoutMs)
        return
      } catch {
        // fall through to legacy approach
      }
    }

    // Legacy fallback
    try {
      const textarea = document.createElement('textarea')
      textarea.value = address
      textarea.setAttribute('readonly', '')
      textarea.style.cssText = 'position:absolute;left:-9999px;top:-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      const success = document.execCommand('copy')
      document.body.removeChild(textarea)
      if (success) {
        setCopied(true)
        setTimeout(() => setCopied(false), timeoutMs)
      } else {
        setError(true)
        setTimeout(() => setError(false), timeoutMs)
      }
    } catch {
      setError(true)
      setTimeout(() => setError(false), timeoutMs)
    }
  }, [address, timeoutMs])

  return { copy, copied, error }
}
