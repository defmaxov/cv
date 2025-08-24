import { useEffect } from "react";

function useLogoTheme(theme: "light" | "dark") {
  useEffect(() => {
    const link: HTMLLinkElement =
      document.querySelector("link[rel~='icon']") ??
      document.createElement("link");

    link.id = "favicon";
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = theme === "dark" ? "/logo-dark.svg" : "/logo-light.svg";

    document.head.appendChild(link);
  }, [theme]);
}

export default useLogoTheme;
