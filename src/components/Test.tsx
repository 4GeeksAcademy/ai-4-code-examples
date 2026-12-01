const Test = ({ name = "arbitrary person" }) => {
  return (
    <h2>
      Hello <code>[{name}]</code>
    </h2>
  );
};

export default Test;
