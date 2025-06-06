class Analytics {
  constructor() {
    this.sessionId = '';
    this.pageViews = 0;
    this.firstVisit = null;
    this.lastVisit = null;
    this.startTime = 0;
    this.initializeSession();
  }

  initializeSession() {
    const storedSession = sessionStorage.getItem("analyticsSession");
    if (storedSession) {
      const session = JSON.parse(storedSession);
      this.sessionId = session.sessionId;
      this.pageViews = session.pageViews;
      this.firstVisit = new Date(session.firstVisit);
      this.lastVisit = new Date(session.lastVisit);
      this.startTime = Date.now();
    } else {
      this.sessionId = this.generateSessionId();
      this.pageViews = 0;
      this.firstVisit = new Date();
      this.lastVisit = new Date();
      this.startTime = Date.now();

      // Store initial referral for the session
      if (document.referrer && !sessionStorage.getItem('initialReferral')) {
        sessionStorage.setItem('initialReferral', document.referrer);
      }

      this.saveSession();
    }
  }

  saveSession() {
    sessionStorage.setItem(
      "analyticsSession",
      JSON.stringify({
        sessionId: this.sessionId,
        pageViews: this.pageViews,
        firstVisit: this.firstVisit,
        lastVisit: this.lastVisit,
      })
    );
  }

  generateSessionId() {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    );
  }

  async getIpInfo() {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_IP_LOOKUP_URL || "https://ipapi.co/json/"}`
      );
      const data = await response.json();
      return {
        ip: data.ip,
        country: data.country_code,
        city: data.city,
        region: data.region,
        continent: data.continent_code,
        latitude: data.latitude,
        longitude: data.longitude,
      };
    } catch (error) {
      console.error("Error fetching IP info:", error);
      return { ip: "unknown" };
    }
  }

  getBrowserInfo() {
    const ua = navigator.userAgent;
    let browserName = "unknown";
    let browserVersion = "unknown";

    if (ua.indexOf("Firefox") > -1) {
      browserName = "Firefox";
      browserVersion = ua.match(/Firefox\/(\d+\.\d+)/)?.[1] || "unknown";
    } else if (ua.indexOf("Chrome") > -1) {
      browserName = "Chrome";
      browserVersion = ua.match(/Chrome\/(\d+\.\d+)/)?.[1] || "unknown";
    } else if (ua.indexOf("Safari") > -1) {
      browserName = "Safari";
      browserVersion = ua.match(/Version\/(\d+\.\d+)/)?.[1] || "unknown";
    } else if (ua.indexOf("MSIE") > -1 || ua.indexOf("Trident/") > -1) {
      browserName = "Internet Explorer";
      browserVersion = ua.match(/(?:MSIE |rv:)(\d+\.\d+)/)?.[1] || "unknown";
    }

    return { name: browserName, version: browserVersion };
  }

  getOSInfo() {
    const ua = navigator.userAgent;
    let osName = "unknown";
    let osVersion = "unknown";

    if (ua.indexOf("Win") > -1) {
      osName = "Windows";
      osVersion = ua.match(/Windows NT (\d+\.\d+)/)?.[1] || "unknown";
    } else if (ua.indexOf("Mac") > -1) {
      osName = "macOS";
      osVersion =
        ua.match(/Mac OS X (\d+[._]\d+)/)?.[1].replace("_", ".") || "unknown";
    } else if (ua.indexOf("Linux") > -1) {
      osName = "Linux";
    } else if (ua.indexOf("Android") > -1) {
      osName = "Android";
      osVersion = ua.match(/Android (\d+\.\d+)/)?.[1] || "unknown";
    } else if (ua.indexOf("iOS") > -1) {
      osName = "iOS";
      osVersion = ua.match(/OS (\d+_\d+)/)?.[1].replace("_", ".") || "unknown";
    }

    return { name: osName, version: osVersion };
  }

  getDeviceType() {
    const ua = navigator.userAgent;
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
      return "Tablet";
    }
    if (
      /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(
        ua
      )
    ) {
      return "Mobile";
    }
    return "Desktop";
  }

  async trackPageView() {
    this.pageViews++;
    this.lastVisit = new Date();
    this.saveSession();

    const ipInfo = await this.getIpInfo();
    const browserInfo = this.getBrowserInfo();
    const osInfo = this.getOSInfo();

    const visitorData = {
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
    };

    try {
      await fetch("/api/v1/store/visitor", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(visitorData),
      });
    } catch (error) {
      console.error("Error sending visitor data:", error);
    }
  }
}

function initClientAnalytics() {
  const analytics = new Analytics();
  if (typeof window !== 'undefined') {
    // Function to send analytics data

    // Track initial page load
    analytics.trackPageView();

    // Listen for route changes
    const pushState = history.pushState;
    history.pushState = function() {
      pushState.apply(history, arguments);
      analytics.trackPageView();
    };

    window.addEventListener('popstate', () => {
      analytics.trackPageView();
    });
  }
}

initClientAnalytics();
