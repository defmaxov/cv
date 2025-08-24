import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  useNavigate,
  Navigate,
  useLocation,
} from "react-router";
import { Divider, Menu, Space, type MenuProps } from "antd";
import About from "../../pages/About";
import Skills from "../../pages/Skills";
import Experience from "../../pages/Experience";
import Contacts from "../../pages/Contacts";
import useSystemInfo from "../../hooks/useSystemInfo";
import PageLayout from "../../pages/PageLayout";
import { pagesList } from "../../constants";

import "./MainContent.css";

type MenuItem = Required<MenuProps>["items"][number];

const items: MenuItem[] = pagesList.map((pageName) => ({
  label: pageName,
  key: pageName,
}));

const getComponentByName = (key: string) => {
  switch (key) {
    case "about":
      return <About />;
    case "skills":
      return <Skills />;
    case "experience":
      return <Experience />;
    case "contacts":
      return <Contacts />;

    default:
      return null;
  }
};

const MainContent: React.FC<{ darkTheme: boolean }> = ({ darkTheme }) => {
  const [currentSection, setCurrentSection] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const info = useSystemInfo();

  useEffect(() => {
    setCurrentSection(location.pathname.replace("/", ""));
  }, [location.pathname]);

  return (
    <div className="main-content dotted-bottom">
      <Menu
        className="custom-menu dotted-top"
        onClick={(e) => navigate(e.key)}
        selectedKeys={[currentSection]}
        mode="horizontal"
        items={items}
      />
      <Routes>
        <Route element={<PageLayout />}>
          {pagesList.map((pageName) => (
            <Route
              key={pageName}
              path={`/${pageName}`}
              element={getComponentByName(pageName)}
            />
          ))}
        </Route>
        <Route path="*" element={<Navigate to={pagesList[0]} replace />} />
      </Routes>
      <div className="footer dotted-top">
        <div>
          <Space>USER: GUEST</Space>
          <Divider type="vertical" />
          <Space>MODE: {darkTheme ? "DARK" : "LIGHT"}</Space>
          <Divider type="vertical" />
          <Space>
            RES: {info.res} DPR: {info.dpr}
          </Space>
        </div>
        {info.os && (
          <>
            <Space>OS: {info.os}</Space>
            <Divider type="vertical" />
            <Space>BROWSER: {info.browser}</Space>
            <Divider type="vertical" />
            <Space>LANG: {info.lang}</Space>
            <Divider type="vertical" />
            <Space>TZ: {info.tz}</Space>
          </>
        )}
      </div>
    </div>
  );
};

export default MainContent;
