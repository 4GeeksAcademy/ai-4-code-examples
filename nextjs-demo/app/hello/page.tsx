import Alert from "@/components/alert/Alert";

const HelloPage = () => {
  return (
    <>
      <h1>Hello from /hello!</h1>
      <Alert
        title="You are on /hello!"
        body="This is normal behavior, do not worry."
        severity="danger"
      />
    </>
  );
};

export default HelloPage;
