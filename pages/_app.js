
import "antd/dist/reset.css";
import React from "react";
import App from "next/app";
import Layout from "../components/Layout";

function MyApp({ Component, pageProps, router }) {
 
  let current = "/";
  if (router.pathname.startsWith("/students")) current = "/students";
  else current = router.pathname;

  return (
    <Layout current={current}>
      <Component {...pageProps} />
    </Layout>
  );
}

MyApp.getInitialProps = async (appContext) => {
 
  const appProps = await App.getInitialProps(appContext);
  return { ...appProps };
};

export default MyApp;
