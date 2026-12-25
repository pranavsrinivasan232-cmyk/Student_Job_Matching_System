export type ClassValue =
  | string
  | number
  | boolean
  | undefined
  | null
  | ClassValue[]
  | Record<string, boolean | undefined | null>

function flattenClassValues(inputs: ClassValue[]): string[] {
  const result: string[] = []
  for (const input of inputs) {
    if (!input) continue
    if (typeof input === "string" || typeof input === "number") {
      result.push(String(input))
    } else if (Array.isArray(input)) {
      result.push(...flattenClassValues(input))
    } else if (typeof input === "object") {
      for (const [key, value] of Object.entries(input)) {
        if (value) result.push(key)
      }
    }
  }
  return result
}

export function cn(...inputs: ClassValue[]): string {
  return flattenClassValues(inputs).join(" ").trim()
}
