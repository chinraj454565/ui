import axios from "axios"

interface VisitorData {
  path: string
  userAgent: string
  referrer: string
  deviceType: string
  browserName: string
  browserVersion: string
  osName: string
  osVersion: string
  sessionId: string
  visitDuration: number
  pageViews: number
  firstVisit: Date
  lastVisit: Date
}

class Analytics {
  private sessionId!: string
  private pageViews!: number
  private firstVisit!: Date
  private lastVisit!: Date
  private startTime!: number

  constructor() {
    this.initializeSession()
  }

  private initializeSession() {
    const storedSession = localStorage.getItem("analyticsSession")
    if (storedSession) {
      const session = JSON.parse(storedSession)
      this.sessionId = session.sessionId
      this.pageViews = session.pageViews
      this.firstVisit = new Date(session.firstVisit)
      this.lastVisit = new Date(session.lastVisit)
      this.startTime = Date.now()
    } else {
      this.sessionId = this.generateSessionId()
      this.pageViews = 0
      this.firstVisit = new Date()
      this.lastVisit = new Date()
      this.startTime = Date.now()
      this.saveSession()
    }
  }

  private saveSession() {
    localStorage.setItem(
      "analyticsSession",
      JSON.stringify({
        sessionId: this.sessionId,
        pageViews: this.pageViews,
        firstVisit: this.firstVisit,
        lastVisit: this.lastVisit,
      })
    )
  }

  private generateSessionId(): string {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    )
  }

  // private async getIpInfo(): Promise<{
  //   ip: string
  //   country?: string
  //   city?: string
  //   region?: string
  //   continent?: string
  //   latitude?: number
  //   longitude?: number
  // }> {
  //   try {
  //     const response = await axios.get(
  //       `${process.env.NEXT_PUBLIC_IP_LOOKUP_URL}` || "https://ipapi.co/json/"
  //     )
  //     return {
  //       ip: response.data.ip,
  //       country: response.data?.country_code,
  //       city: response.data?.city,
  //       region: response.data?.region,
  //       continent: response.data?.continent,
  //       latitude: response.data?.latitude,
  //       longitude: response.data?.longitude,
  //     }
  //   } catch (error) {
  //     console.error("Error fetching IP info:", error)
  //     return { ip: "unknown" }
  //   }
  // }

  private getBrowserInfo(): { name: string; version: string } {
    const ua = navigator.userAgent
    let browserName = "unknown"
    let browserVersion = "unknown"

    if (ua.indexOf("Firefox") > -1) {
      browserName = "Firefox"
      browserVersion = ua.match(/Firefox\/(\d+\.\d+)/)?.[1] || "unknown"
    } else if (ua.indexOf("Chrome") > -1) {
      browserName = "Chrome"
      browserVersion = ua.match(/Chrome\/(\d+\.\d+)/)?.[1] || "unknown"
    } else if (ua.indexOf("Safari") > -1) {
      browserName = "Safari"
      browserVersion = ua.match(/Version\/(\d+\.\d+)/)?.[1] || "unknown"
    } else if (ua.indexOf("MSIE") > -1 || ua.indexOf("Trident/") > -1) {
      browserName = "Internet Explorer"
      browserVersion = ua.match(/(?:MSIE |rv:)(\d+\.\d+)/)?.[1] || "unknown"
    }

    return { name: browserName, version: browserVersion }
  }

  private getOSInfo(): { name: string; version: string } {
    const ua = navigator.userAgent
    let osName = "unknown"
    let osVersion = "unknown"

    if (ua.indexOf("Win") > -1) {
      osName = "Windows"
      osVersion = ua.match(/Windows NT (\d+\.\d+)/)?.[1] || "unknown"
    } else if (ua.indexOf("Mac") > -1) {
      osName = "macOS"
      osVersion =
        ua.match(/Mac OS X (\d+[._]\d+)/)?.[1].replace("_", ".") || "unknown"
    } else if (ua.indexOf("Linux") > -1) {
      osName = "Linux"
    } else if (ua.indexOf("Android") > -1) {
      osName = "Android"
      osVersion = ua.match(/Android (\d+\.\d+)/)?.[1] || "unknown"
    } else if (ua.indexOf("iOS") > -1) {
      osName = "iOS"
      osVersion = ua.match(/OS (\d+_\d+)/)?.[1].replace("_", ".") || "unknown"
    }

    return { name: osName, version: osVersion }
  }

  private getDeviceType(): string {
    const ua = navigator.userAgent
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
      return "Tablet"
    }
    if (
      /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(
        ua
      )
    ) {
      return "Mobile"
    }
    return "Desktop"
  }

  public async trackPageView(): Promise<void> {
    this.pageViews++
    this.lastVisit = new Date()
    this.saveSession()

    const browserInfo = this.getBrowserInfo()
    const osInfo = this.getOSInfo()

    const visitorData: VisitorData = {
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      deviceType: this.getDeviceType(),
      browserName: browserInfo.name,
      browserVersion: browserInfo.version,
      osName: osInfo.name,
      osVersion: osInfo.version,
      sessionId: this.sessionId,
      visitDuration: Math.floor((Date.now() - this.startTime) / 1000),
      pageViews: this.pageViews,
      firstVisit: this.firstVisit,
      lastVisit: this.lastVisit,
    }

    try {
      await axios.post("/api/v1/store/visitor", visitorData)
    } catch (error) {
      console.error("Error sending visitor data:", error)
    }
  }
}

const analytics = new Analytics()

export default analytics
