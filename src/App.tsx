import Alert from "./components/Alert/Alert";

const App = () => {
  return (
    <>
      <div className="container">
        <Alert
          title="Warning!"
          body="All your base are belong to us!"
          severity="success"
        />
        <Alert
          title="Warning!"
          body="All your base are belong to us!"
          severity="info"
        />
        <Alert
          title="Warning!"
          body="All your base are belong to us!"
          severity="warning"
        />
        <Alert
          title="Warning!"
          body="All your base are belong to us!"
          severity="danger"
        />
      </div>
    </>
  );
};

export default App;
