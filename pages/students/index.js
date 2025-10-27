
import React from "react";
import Link from "next/link";
import { Table, Button } from "antd";

export default function StudentsPage({ students }) {
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "City",
      dataIndex: ["address", "city"],
      key: "city",
      render: (city) => city || "-",
    },
    {
      title: "Details",
      key: "details",
      render: (_, record) => (
        <Link href={`/students/${record.id}`} passHref legacyBehavior>
          <Button type="primary">Details</Button>
        </Link>
      ),
    },
  ];

  return (
    <div>
      <h1>Students</h1>
      <Table
        rowKey="id"
        dataSource={students}
        columns={columns}
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
}

export async function getStaticProps() {
  
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const students = await res.json();

  return {
    props: { students },
    
    revalidate: 60 * 60, // 1 hour
  };
}
