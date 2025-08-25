import { Button, Space } from "antd";
import Icon, {
  GithubOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import useBPToken from "../../hooks/useBPToken";

import TGLogo from "../../assets/tg_logo.svg?react";

const Contacts: React.FC = () => {
  const bpTokens = useBPToken();

  return (
    <Space size="large" style={{ padding: bpTokens?.padding }}>
      <Button icon={<PhoneOutlined />} href="tel:+79961381334" />
      <Button icon={<MailOutlined />} href="mailto:defmaxov@gmail.com" />
      <Button
        icon={<GithubOutlined />}
        href="https://github.com/defmaxov"
        target="_blank"
      />
      <Button
        icon={<Icon component={TGLogo} />}
        href="https://t.me/defmaxov"
        target="_blank"
      />
    </Space>
  );
};

export default Contacts;
