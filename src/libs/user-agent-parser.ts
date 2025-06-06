/**
 * Utility functions for parsing user agent strings
 */

export interface ParsedUserAgent {
  browser: {
    name: string
    version: string
  }
  os: {
    name: string
    version: string
  }
  device: {
    type: 'Desktop' | 'Mobile' | 'Tablet'
    vendor?: string
    model?: string
  }
  raw: string
}

/**
 * Parse user agent string and extract browser, OS, and device information
 */
export function parseUserAgent(userAgent: string): ParsedUserAgent {
  if (!userAgent) {
    return {
      browser: { name: 'Unknown', version: 'Unknown' },
      os: { name: 'Unknown', version: 'Unknown' },
      device: { type: 'Desktop' },
      raw: ''
    }
  }

  const ua = userAgent.toLowerCase()

  return {
    browser: parseBrowser(userAgent),
    os: parseOS(userAgent),
    device: parseDevice(userAgent),
    raw: userAgent
  }
}

/**
 * Parse browser information from user agent
 */
function parseBrowser(userAgent: string): { name: string; version: string } {
  const ua = userAgent.toLowerCase()

  // Chrome (must be checked before Safari)
  if (ua.includes('chrome') && !ua.includes('edg')) {
    const match = userAgent.match(/Chrome\/(\d+\.\d+)/)
    return {
      name: 'Chrome',
      version: match ? match[1] : 'Unknown'
    }
  }

  // Edge
  if (ua.includes('edg')) {
    const match = userAgent.match(/Edg\/(\d+\.\d+)/)
    return {
      name: 'Edge',
      version: match ? match[1] : 'Unknown'
    }
  }

  // Firefox
  if (ua.includes('firefox')) {
    const match = userAgent.match(/Firefox\/(\d+\.\d+)/)
    return {
      name: 'Firefox',
      version: match ? match[1] : 'Unknown'
    }
  }

  // Safari (must be checked after Chrome)
  if (ua.includes('safari') && !ua.includes('chrome')) {
    const match = userAgent.match(/Version\/(\d+\.\d+)/)
    return {
      name: 'Safari',
      version: match ? match[1] : 'Unknown'
    }
  }

  // Opera
  if (ua.includes('opera') || ua.includes('opr')) {
    const match = userAgent.match(/(?:Opera|OPR)\/(\d+\.\d+)/)
    return {
      name: 'Opera',
      version: match ? match[1] : 'Unknown'
    }
  }

  // Internet Explorer
  if (ua.includes('msie') || ua.includes('trident')) {
    const match = userAgent.match(/(?:MSIE |rv:)(\d+\.\d+)/)
    return {
      name: 'Internet Explorer',
      version: match ? match[1] : 'Unknown'
    }
  }

  return { name: 'Unknown', version: 'Unknown' }
}

/**
 * Parse operating system information from user agent
 */
function parseOS(userAgent: string): { name: string; version: string } {
  const ua = userAgent.toLowerCase()

  // Windows
  if (ua.includes('windows')) {
    if (ua.includes('windows nt 10.0')) return { name: 'Windows', version: '10/11' }
    if (ua.includes('windows nt 6.3')) return { name: 'Windows', version: '8.1' }
    if (ua.includes('windows nt 6.2')) return { name: 'Windows', version: '8' }
    if (ua.includes('windows nt 6.1')) return { name: 'Windows', version: '7' }
    return { name: 'Windows', version: 'Unknown' }
  }

  // macOS
  if (ua.includes('mac os x')) {
    const match = userAgent.match(/Mac OS X (\d+[._]\d+)/)
    const version = match ? match[1].replace('_', '.') : 'Unknown'
    return { name: 'macOS', version }
  }

  // iOS
  if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
    const match = userAgent.match(/OS (\d+[._]\d+)/)
    const version = match ? match[1].replace('_', '.') : 'Unknown'
    return { name: 'iOS', version }
  }

  // Android
  if (ua.includes('android')) {
    const match = userAgent.match(/Android (\d+\.\d+)/)
    return {
      name: 'Android',
      version: match ? match[1] : 'Unknown'
    }
  }

  // Linux
  if (ua.includes('linux')) {
    return { name: 'Linux', version: 'Unknown' }
  }

  return { name: 'Unknown', version: 'Unknown' }
}

/**
 * Parse device information from user agent
 */
function parseDevice(userAgent: string): { type: 'Desktop' | 'Mobile' | 'Tablet'; vendor?: string; model?: string } {
  const ua = userAgent.toLowerCase()

  // Tablet detection
  if (ua.includes('ipad')) {
    return { type: 'Tablet', vendor: 'Apple', model: 'iPad' }
  }

  if (ua.includes('tablet') || (ua.includes('android') && !ua.includes('mobile'))) {
    return { type: 'Tablet' }
  }

  // Mobile detection
  if (ua.includes('iphone')) {
    return { type: 'Mobile', vendor: 'Apple', model: 'iPhone' }
  }

  if (ua.includes('ipod')) {
    return { type: 'Mobile', vendor: 'Apple', model: 'iPod' }
  }

  if (ua.includes('android') && ua.includes('mobile')) {
    return { type: 'Mobile', vendor: 'Android' }
  }

  if (ua.includes('mobile') || ua.includes('phone')) {
    return { type: 'Mobile' }
  }

  // Default to desktop
  return { type: 'Desktop' }
}

/**
 * Format parsed user agent for display
 */
export function formatUserAgentForDisplay(parsed: ParsedUserAgent): {
  browser: string
  os: string
  device: string
} {
  return {
    browser: `${parsed.browser.name} ${parsed.browser.version}`,
    os: `${parsed.os.name} ${parsed.os.version}`,
    device: parsed.device.vendor && parsed.device.model 
      ? `${parsed.device.type} (${parsed.device.vendor} ${parsed.device.model})`
      : parsed.device.type
  }
}
