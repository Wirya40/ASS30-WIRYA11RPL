
import React from "react";
import { Card, Typography } from "antd";
const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <Card>
      <Title level={2}>Welcome</Title>
      <Paragraph>
        This demo app shows static (SSG), dynamic routing, and server-side fetching patterns using Next.js and Ant Design.
      </Paragraph>
      <Paragraph>
        Go to <a href="/students">Students</a> to view the list.
      </Paragraph>
    </Card>
  );
}
