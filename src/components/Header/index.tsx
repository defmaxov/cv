import { Layout, Button, Space, Row } from "antd";
import { useLocation } from "react-router";
import Icon, {
  CloseOutlined,
  MoonOutlined,
  QuestionCircleOutlined,
  SunOutlined,
} from "@ant-design/icons";
import LogoSVG from "../../assets/logo.svg?react";

const { Header: AntHeader } = Layout;

const Header: React.FC<{ toggleTheme: () => void; darkTheme: boolean }> = ({
  toggleTheme,
  darkTheme,
}) => {
  const { pathname } = useLocation();

  return (
    <AntHeader
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 0,
        height: 32,
      }}
    >
      <Space style={{ paddingLeft: 12 }}>
        <Icon
          component={LogoSVG}
          style={{
            color: "inherit",
            border: "1px solid",
            fontSize: 12,
            padding: 2,
          }}
        />
        <span
          style={{ textTransform: "uppercase" }}
        >{`${window.location.origin}${pathname}`}</span>
      </Space>
      <Space>
        <Row gutter={0}>
          <Button
            onClick={() => toggleTheme()}
            color="default"
            variant="text"
            style={{
              padding: 0,
              width: 24,
              height: 24,
              background: "none",
              color: "inherit",
            }}
            icon={darkTheme ? <SunOutlined /> : <MoonOutlined />}
          />
          <Button
            disabled
            color="default"
            variant="text"
            style={{
              padding: 0,
              width: 24,
              height: 24,
              opacity: 0.5,
              background: "none",
              color: "inherit",
            }}
            icon={<QuestionCircleOutlined />}
          />
          <Button
            disabled
            color="default"
            variant="text"
            style={{
              padding: 0,
              width: 24,
              height: 24,
              opacity: 0.5,
              background: "none",
              color: "inherit",
            }}
            icon={<CloseOutlined />}
          />
        </Row>
      </Space>
      {/* <Space>
        <Avatar size={64} src="/avatar.png" />
        <div>
          <Title level={3} style={{ margin: 0 }}>
            Maxim Pavlov
          </Title>
          <Paragraph style={{ margin: 0 }}>Frontend Developer</Paragraph>
        </div>
      </Space>
      <Space>
        <Button type="primary">Download CV</Button>
        <Button>Switch to Game Mode</Button>
      </Space> */}
    </AntHeader>
  );
};

export default Header;
