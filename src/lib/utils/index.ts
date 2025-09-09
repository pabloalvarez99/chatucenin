export { cn } from './cn'

/**
 * Format timestamp for chat messages
 * @param timestamp - Date or timestamp string
 * @returns Formatted time string
 */
export function formatMessageTime(timestamp: string | Date): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInMs = now.getTime() - date.getTime()
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60))
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))

  if (diffInMinutes < 1) {
    return 'Just now'
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`
  } else if (diffInHours < 24) {
    return `${diffInHours}h ago`
  } else if (diffInDays === 1) {
    return 'Yesterday'
  } else if (diffInDays < 7) {
    return `${diffInDays}d ago`
  } else {
    return date.toLocaleDateString()
  }
}

/**
 * Generate a random anonymous username
 * @returns Anonymous username
 */
export function generateAnonymousUsername(): string {
  const adjectives = [
    'Quick', 'Bright', 'Silent', 'Swift', 'Clever', 'Bold', 'Calm', 'Wise', 
    'Kind', 'Strong', 'Smart', 'Cool', 'Fast', 'Sharp', 'Clear', 'Brave'
  ]
  const animals = [
    'Fox', 'Eagle', 'Wolf', 'Bear', 'Tiger', 'Lion', 'Owl', 'Hawk', 
    'Deer', 'Rabbit', 'Cat', 'Dog', 'Bird', 'Fish', 'Turtle', 'Snake'
  ]
  
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)]
  const animal = animals[Math.floor(Math.random() * animals.length)]
  const number = Math.floor(Math.random() * 999) + 1
  
  return `${adjective}${animal}${number}`
}

/**
 * Validate UCN email domain
 * @param email - Email to validate
 * @returns Boolean indicating if email is from UCN domain
 */
export function isValidUCNEmail(email: string): boolean {
  return email.endsWith('@alumnos.ucn.cl')
}

/**
 * Extract username from UCN email
 * @param email - UCN email address
 * @returns Username without domain
 */
export function extractUsernameFromEmail(email: string): string {
  if (!isValidUCNEmail(email)) {
    return email
  }
  return email.split('@')[0]
}

/**
 * Debounce function for reducing API calls
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}