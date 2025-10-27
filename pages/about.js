// pages/about.js
import React from "react";
import { Card, Typography } from "antd";
const { Title, Paragraph } = Typography;

export default function About() {
  return (
    <Card>
      <Title level={2}>About</Title>
      <Paragraph>
        Example multi-page Next.js application with Ant Design, demonstrating SSG, SSR and dynamic routing.
      </Paragraph>
    </Card>
  );
}
