import { Flex, Tag } from "antd";
import useBPToken from "../../hooks/useBPToken";

const skillsByCategory = [
  {
    name: "Frontend:",
    list: [
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Sass",
      "React",
      "Redux",
      "Ant Design",
      "MUI",
      "Vue.js",
      "d3.js",
      "Webpack",
      "Vite",
      "single-spa",
    ],
  },
  { name: "Backend:", list: ["Node.js", "Express.js", "Swagger"] },
  { name: "Тестирование:", list: ["Jest", "React Testing Library", "Cypress"] },
  {
    name: "DevOps/Инфраструктура:",
    list: ["GitLab CI", "Concourse CI", "Docker", "OpenTelemetry"],
  },
  { name: "Методологии:", list: ["Agile", "Scrum"] },
];

const Skills: React.FC = () => {
  const bpTokens = useBPToken();

  return (
    <Flex
      vertical
      gap={bpTokens?.padding}
      style={{ padding: bpTokens?.padding }}
    >
      {skillsByCategory.map((category) => (
        <Flex key={category.name} wrap align="center">
          <span>{category.name}</span>
          {category.list.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </Flex>
      ))}
    </Flex>
  );
};

export default Skills;
