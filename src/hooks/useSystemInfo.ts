import { useEffect, useState } from "react";

const useSystemInfo = () => {
  const [info, setInfo] = useState({
    os: "",
    browser: "",
    res: "",
    dpr: 0,
    lang: "",
    tz: "",
  });

  useEffect(() => {
    const userAgent = navigator.userAgent;
    const browserMatch = userAgent.match(/(firefox|chrome|safari|edg)\/(\d+)/i);
    const browser = browserMatch
      ? `${browserMatch[1].toUpperCase()} ${browserMatch[2]}`
      : "UNKNOWN";
    const nav = navigator as Navigator & {
      userAgentData?: { platform?: string };
    };

    setInfo({
      os: nav.userAgentData?.platform || navigator.platform,
      browser,
      res: `${window.screen.width}x${window.screen.height}`,
      dpr: window.devicePixelRatio,
      lang: navigator.language,
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  }, []);

  return info;
};

export default useSystemInfo;
