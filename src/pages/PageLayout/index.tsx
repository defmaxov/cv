import { Button, Flex, Grid, Typography } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router";
import { pagesList } from "../../constants";

const { Title } = Typography;
const { useBreakpoint } = Grid;

const PageLayout: React.FC = () => {
  const screens = useBreakpoint();
  const isMobile = screens.xs;

  const location = useLocation();
  const currentPage = location.pathname.replace("/", "");
  const navigate = useNavigate();

  return (
    <section className="dotted-top" style={{ minHeight: 0 }}>
      <Flex vertical align="center" style={{ height: "100%" }}>
        <Flex
          className="dotted-bottom"
          justify="center"
          style={{ width: "100%", borderBottom: "1px solid" }}
        >
          <Title level={isMobile ? 3 : 1}>{location.pathname}</Title>
        </Flex>

        <Flex
          className="without-scrollbar"
          vertical
          gap={16}
          align="center"
          style={{
            height: "100%",
            width: "100%",
            padding: 8,
            overflowY: "auto",
          }}
        >
          <Outlet />
        </Flex>

        <div
          className="dotted-bottom"
          style={{ width: "100%", borderBottom: "1px solid" }}
        />

        <Flex
          className="dotted-bottom"
          gap={8}
          justify="center"
          style={{
            padding: 8,
            width: "100%",
            borderBottom: "1px solid",
          }}
        >
          {pagesList.indexOf(currentPage) !== 0 && (
            <Button
              type="text"
              onClick={() =>
                navigate(pagesList[pagesList.indexOf(currentPage) - 1])
              }
            >
              &lt;&lt; PREVIOUS PAGE
            </Button>
          )}
          {pagesList.indexOf(currentPage) !== pagesList.length - 1 && (
            <Button
              type="text"
              onClick={() =>
                navigate(pagesList[pagesList.indexOf(currentPage) + 1])
              }
            >
              NEXT PAGE &gt;&gt;
            </Button>
          )}
        </Flex>
      </Flex>
    </section>
  );
};

export default PageLayout;
