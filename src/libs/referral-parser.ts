/**
 * Utility functions for parsing and formatting referral URLs
 */

export interface ParsedReferral {
  displayName: string
  originalUrl: string
  domain: string
  isInternal: boolean
}

/**
 * Parse referral URL and return a user-friendly display name
 */
export function parseReferral(referralUrl: string, currentDomain: string = 'beautybarn.com'): ParsedReferral {
  if (!referralUrl || referralUrl.trim() === '') {
    return {
      displayName: 'Direct',
      originalUrl: '',
      domain: '',
      isInternal: false
    }
  }

  try {
    const url = new URL(referralUrl)
    const domain = url.hostname.toLowerCase()
    
    // Remove www. prefix for cleaner domain names
    const cleanDomain = domain.replace(/^www\./, '')
    
    // Check if it's an internal referral
    const isInternal = cleanDomain.includes(currentDomain.replace(/^www\./, ''))
    
    if (isInternal) {
      return {
        displayName: 'Beautybarn',
        originalUrl: referralUrl,
        domain: cleanDomain,
        isInternal: true
      }
    }

    // Handle common search engines and social media
    const domainMappings: Record<string, string> = {
      'google.com': 'Google',
      'google.co.in': 'Google',
      'google.co.uk': 'Google',
      'bing.com': 'Bing',
      'yahoo.com': 'Yahoo',
      'duckduckgo.com': 'DuckDuckGo',
      'facebook.com': 'Facebook',
      'instagram.com': 'Instagram',
      'twitter.com': 'Twitter',
      'x.com': 'X (Twitter)',
      'linkedin.com': 'LinkedIn',
      'pinterest.com': 'Pinterest',
      'youtube.com': 'YouTube',
      'whatsapp.com': 'WhatsApp',
      'telegram.org': 'Telegram',
      'reddit.com': 'Reddit',
      'amazon.com': 'Amazon',
      'amazon.in': 'Amazon',
      'flipkart.com': 'Flipkart',
      'myntra.com': 'Myntra',
      'nykaa.com': 'Nykaa'
    }

    // Check for exact domain matches
    if (domainMappings[cleanDomain]) {
      return {
        displayName: domainMappings[cleanDomain],
        originalUrl: referralUrl,
        domain: cleanDomain,
        isInternal: false
      }
    }

    // Check for partial matches (e.g., google.co.uk, facebook.com)
    for (const [key, value] of Object.entries(domainMappings)) {
      if (cleanDomain.includes(key.split('.')[0])) {
        return {
          displayName: value,
          originalUrl: referralUrl,
          domain: cleanDomain,
          isInternal: false
        }
      }
    }

    // For other domains, extract the main domain name
    const domainParts = cleanDomain.split('.')
    const mainDomain = domainParts.length >= 2 ? domainParts[domainParts.length - 2] : cleanDomain
    
    // Capitalize first letter
    const displayName = mainDomain.charAt(0).toUpperCase() + mainDomain.slice(1)

    return {
      displayName: displayName,
      originalUrl: referralUrl,
      domain: cleanDomain,
      isInternal: false
    }
  } catch (error) {
    // If URL parsing fails, return the original URL
    return {
      displayName: referralUrl,
      originalUrl: referralUrl,
      domain: '',
      isInternal: false
    }
  }
}

/**
 * Get the initial referral from session storage or current referrer
 */
export function getInitialReferral(): string {
  if (typeof window === 'undefined') return ''
  
  // Check if we already have an initial referral stored
  const storedReferral = sessionStorage.getItem('initialReferral')
  if (storedReferral) {
    return storedReferral
  }
  
  // If this is the first visit in the session, store the current referrer
  const currentReferrer = document.referrer
  if (currentReferrer) {
    sessionStorage.setItem('initialReferral', currentReferrer)
    return currentReferrer
  }
  
  return ''
}

/**
 * Clear the stored initial referral (useful for testing)
 */
export function clearInitialReferral(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('initialReferral')
  }
}
