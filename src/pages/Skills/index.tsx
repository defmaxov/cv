import { Flex, Tag } from "antd";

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
  return (
    <Flex vertical gap={8}>
      {skillsByCategory.map((category) => (
        <Flex key={category.name} gap={4} wrap align="center">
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
