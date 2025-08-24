import { useCallback, useState } from "react";
import { Layout, ConfigProvider, theme } from "antd";
import { BrowserRouter } from "react-router";
const { Content } = Layout;

import Header from "./components/Header";
import MainContent from "./components/MainContent";
import useLogoTheme from "./hooks/useLogoTheme";
import "./App.css";

const App: React.FC = () => {
  const isDefaultThemeDark =
    window.matchMedia("(prefers-color-scheme: dark)")?.matches ?? true;

  const [darkTheme, setIsDarkTheme] = useState(isDefaultThemeDark);
  const toggleTheme = useCallback(() => {
    setIsDarkTheme((darkMode) => !darkMode);
  }, []);

  useLogoTheme(darkTheme ? "dark" : "light");

  return (
    <BrowserRouter>
      <ConfigProvider
        theme={{
          algorithm: [
            darkTheme ? theme.darkAlgorithm : theme.defaultAlgorithm,
            theme.compactAlgorithm,
          ],
          token: {
            colorPrimary: darkTheme ? "#ffffff" : "#000000",
            colorBgBase: darkTheme ? "#0d0d0d" : "#ffffff",

            colorText: darkTheme ? "#ffffff" : "#0d0d0d",
            // colorTextSecondary: darkTheme ? "#999999" : "#595959",
            // colorTextHeading: darkTheme ? "#00ffcc" : "#000000",
            // colorTextLabel: darkTheme ? "#b3b3b3" : "#8c8c8c",
            // colorTextDisabled: darkTheme ? "#4d4d4d" : "#bfbfbf",

            fontFamily: "'Share Tech Mono', monospace",
            borderRadius: 0,
          },
          components: {
            Layout: {
              bodyBg: darkTheme ? "#0d0d0d" : "#f2f2f2",
              headerBg: darkTheme ? "#f2f2f2" : "#0d0d0d",
              headerColor: darkTheme ? "#0d0d0d" : "#ffffff",
              footerBg: darkTheme ? "#0d0d0d" : "#f2f2f2",
            },
            Button: {
              colorPrimary: darkTheme ? "#ffffff" : "#000000",
              colorText: darkTheme ? "#ffffff" : "#000000",
              colorPrimaryHover: darkTheme ? "#ffffff" : "#333333",
              controlHeight: 40,
              lineWidth: 2,
            },
            Typography: {
              colorTextHeading: darkTheme ? "#ffffff" : "#000000",
              colorText: darkTheme ? "#e6e6e6" : "#1a1a1a",
              fontSizeHeading1: 44,
            },
            Timeline: {
              colorBgContainer: darkTheme ? "#0d0d0d" : "#ffffff",
              dotBorderWidth: 2,
              tailColor: darkTheme ? "#333333" : "#cccccc",
              colorText: darkTheme ? "#ffffff" : "#0d0d0d",
            },
            Menu: {
              itemBg: darkTheme ? "#0d0d0d" : "#f2f2f2",
              colorBorder: "transparent",
            },
            Divider: {
              colorSplit: darkTheme ? "#ffffff" : "#000000",
            },
            Splitter: {
              // colorFill: darkTheme ? "#ffffff" : "#000000",
              colorPrimary: darkTheme ? "#ffffff" : "#000000",
            },
          },
        }}
      >
        <Layout
          className={darkTheme ? "dark" : "light"}
          style={{ height: "100%" }}
        >
          <Header toggleTheme={toggleTheme} darkTheme={darkTheme} />

          <Content style={{ padding: "12px" }}>
            <MainContent darkTheme={darkTheme} />
          </Content>
        </Layout>
      </ConfigProvider>
    </BrowserRouter>
  );
};

export default App;
