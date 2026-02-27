import "./day2";

export default function About() {
  let a = 10;
  let b = 20;

  return (
    <>
      {a > b ? (
        <h2>This a is big</h2>
      ) : (
        <h2>This b is big</h2>
      )}
    </>
  );
}
