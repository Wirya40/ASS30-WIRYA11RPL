
import React from "react";
import { Descriptions, Card, Divider, List, Typography } from "antd";

const { Title } = Typography;

export default function StudentDetail({ student, posts }) {
  if (!student) return <div>Student not found</div>;

  return (
    <div>
      <Title level={2}>Student Details</Title>

      <Card style={{ marginBottom: 24 }}>
        <Descriptions title={student.name} bordered column={1}>
          <Descriptions.Item label="Username">{student.username}</Descriptions.Item>
          <Descriptions.Item label="Email">{student.email}</Descriptions.Item>
          <Descriptions.Item label="Phone">{student.phone}</Descriptions.Item>
          <Descriptions.Item label="Website">{student.website}</Descriptions.Item>
          <Descriptions.Item label="Company">{student.company?.name}</Descriptions.Item>
          <Descriptions.Item label="City">{student.address?.city}</Descriptions.Item>
          <Descriptions.Item label="Street">{student.address?.street} {student.address?.suite}</Descriptions.Item>
        </Descriptions>
      </Card>

      <Divider />
      <Title level={4}>Posts by {student.username}</Title>
      <List
        grid={{ gutter: 16, column: 1 }}
        dataSource={posts}
        renderItem={(p) => (
          <List.Item>
            <Card title={p.title}>
              <p>{p.body}</p>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
}


export async function getStaticPaths() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  const paths = users.map((u) => ({ params: { id: String(u.id) } }));

  return { paths, fallback: false };
}


export async function getStaticProps({ params }) {
  const id = params.id;

  
  const [studentRes, postsRes] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`),
  ]);

  const student = await studentRes.json();
  const posts = await postsRes.json();

  return {
    props: { student, posts },
   
    revalidate: 60 * 60, 
  };
}
