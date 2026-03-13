import { useState } from "react";

function Form() {
	  const [name, setName] = useState("");
	  const [email, setEmail] = useState("");
	  const [age, setAge] = useState("");
	  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const response = await fetch(
		"https://react-example-e186a-default-rtdb.firebaseio.com/tweets.json",
		{
			method: "GET",
			headers: {
			"Content-Type": "application/json",
			},
		}
		);
		const data: { [key: string]: { name: string; age: string } } = await response.json();

		const obj: { name: string, age: string } = Object.values(data).filter((v) => v.name === name)[0];
		setAge(String(Number(obj.age) + 10));
	};
	return (
		<form style={{ display: "flex", flexDirection: "column" }} onSubmit={handleSubmit}>
          <label>Name: </label>
          <input
            type={"text"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          ></input>
          <label>Email: </label>
          <input
            type={"email"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></input>
		  <label>Age: </label>
          <input
            type={"number"}
            style={{ marginBottom: 20 }}
            value={age}
            onChange={(e) => setAge(e.target.value)}
          ></input>
          <button type={"submit"}>Submit</button>
        </form>
	)
}

export default Form;
