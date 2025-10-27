
import React from "react";
import Link from "next/link";
import { Layout as AntLayout, Menu } from "antd";
const { Header, Content, Footer } = AntLayout;

export default function Layout({ children, current = "/" }) {
  return (
    <AntLayout style={{ minHeight: "100vh" }}>
      <Header style={{ position: "sticky", top: 0, zIndex: 1, width: "100%" }}>
        <div style={{ float: "left", color: "#fff", fontWeight: 700, fontSize: 18, marginRight: 24 }}>
          My Students App
        </div>
        <Menu theme="dark" mode="horizontal" selectedKeys={[current]}>
          <Menu.Item key="/">
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="/students">
            <Link href="/students">Students</Link>
          </Menu.Item>
          <Menu.Item key="/about">
            <Link href="/about">About</Link>
          </Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: "24px", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
        <div style={{ minHeight: 360 }}>{children}</div>
      </Content>

      <Footer style={{ textAlign: "center" }}>© {new Date().getFullYear()} My Students App</Footer>
    </AntLayout>
  );
}
