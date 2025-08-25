import { Avatar, Button, Flex, Grid, Typography } from "antd";
import { avatar } from "../../assets/avatar";
import useBPToken from "../../hooks/useBPToken";

const { Paragraph } = Typography;
const { useBreakpoint } = Grid;

import "./About.css";

const handleCVDownload = () => {
  const link = document.createElement("a");
  link.href = "/maxim_pavlov_cv_ru.pdf";
  link.download = "maxim_pavlov_cv_ru.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const About: React.FC = () => {
  const screens = useBreakpoint();
  const isMobile = screens.xs;

  const bpTokens = useBPToken();

  return (
    <Flex vertical={isMobile} style={{ padding: bpTokens?.padding }}>
      <Flex align="center" justify="center" flex={1}>
        <Avatar
          className="photo"
          src={avatar}
          size={isMobile ? 192 : 256}
          shape="square"
        />
      </Flex>
      <Flex
        vertical
        gap={bpTokens?.padding}
        justify="center"
        align="center"
        flex={1}
      >
        <Paragraph style={{ textAlign: "left" }}>
          Привет дорогой, Гость! Меня зовут Максим Павлов. Я
          Frontend-разработчик с более чем 7 годами практики в создании и
          поддержке высоконагруженных веб‑приложений. Специализируюсь на
          разработке интерфейсов на TypeScript/React, проектировании архитектуры
          микрофронтендов и оптимизации процессов CI/CD.
        </Paragraph>

        <Button onClick={() => handleCVDownload()}>СКАЧАТЬ РЕЗЮМЕ</Button>
      </Flex>
    </Flex>
  );
};

export default About;
