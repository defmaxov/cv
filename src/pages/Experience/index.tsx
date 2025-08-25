import { Flex, Grid, Timeline, Typography } from "antd";
import useBPToken from "../../hooks/useBPToken";

const { Text } = Typography;
const { useBreakpoint } = Grid;

const experienceList = [
  {
    position: "Software Engineer",
    company: "BostonGene, удаленно",
    period: "Ноябрь 2022 – Июнь 2025 (2 года 8 месяцев)",
    description: [
      "Достигнут 95% покрытия тестами (RTL, Jest, Cypress)",
      "Реализовал архитектуру микрофронтендов (single-spa, Webpack Module Federation)",
      "Разработал и поддерживал BFF (Node.js, Express.js, Swagger, OpenTelemetry)",
      "Разработка и поддержка web‑приложений на TypeScript (React, Redux, Ant Design, Webpack 5)",
      "Проектирование API совместно с backend‑разработчиками",
      "Оптимизация CI/CD пайплайнов (Concourse CI, GitLab CI)",
      "Разработка кастомных форм для Keycloak",
      "Работа по методологии Agile/Scrum",
    ],
  },
  {
    position: "Middle Frontend‑разработчик",
    company: "Сбер, Москва",
    period: "Февраль 2019 – Ноябрь 2022 (3 года 10 месяцев)",
    description: [
      "Разработка библиотеки UI‑компонентов (MUI)",
      "Создание дашбордов и сложных визуализаций на TypeScript/React и d3.js",
      "Реализация кастомных расширений для Qlik Sense и интеграция клиентской части",
      "Взаимодействие с дизайнерами и backend‑разработчиками",
      "Работа по Agile/Scrum",
    ],
  },
  {
    position: "Junior Frontend‑разработчик",
    company: "Brandmill, Чебоксары",
    period: "Ноябрь 2017 – Июнь 2018 (8 месяцев)",
    description: [
      "Разработка web‑приложений на jQuery и адаптивной вёрстки",
      "Реализация сложного поведения интерфейса и исправление багов",
      "Поддержка мобильных приложений на .NET MAUI (ранее Xamarin)",
    ],
  },
  {
    position: "Бакалавр с отличием",
    company: "КНИТУ-КАИ им. А.Н.Туполева, Казань",
    period: "2013 - 2017",
    description: [
      "Институт компьютерных технологий и защиты информации",
      "Выпускная работа: Вычисление координат деталей на промышленном конвейере с помощью компьютерного зрения",
      "Специальность: Автоматизированные системы обработки информации и управления",
      "Средний балл: 4.82",
    ],
  },
];

const Experience: React.FC = () => {
  const screens = useBreakpoint();
  const isMobile = screens.xs;

  const bpTokens = useBPToken();

  return (
    <Timeline
      mode={isMobile ? "left" : "alternate"}
      style={{ textAlign: isMobile ? "left" : "inherit", padding: bpTokens?.padding }}
      items={experienceList.map((experience, experienceIndex) => ({
        children: (
          <Flex vertical>
            <Text>{experience.position}</Text>
            <Text>{experience.company}</Text>
            <Text type="secondary">{experience.period}</Text>
            <Text>
              <ul>
                {experience.description.map((description) => (
                  <li key={description} style={ !isMobile && experienceIndex % 2 === 1 ? { direction: 'rtl'} : {}}>{description}</li>
                ))}
              </ul>
            </Text>
          </Flex>
        ),
      }))}
    />
  );
};

export default Experience;
