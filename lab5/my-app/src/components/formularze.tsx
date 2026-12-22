import { useState } from "react";

export function Formularz() {
  const [text, setText] = useState("");
  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div>{text}</div>
    </div>
  );
}

export function Haslo() {
  const [pass, setPass] = useState("");
  const [repeatPass, setRepeatPass] = useState("");
  let hint = "";
  if (pass === "" && repeatPass === "") {
    hint = "Proszę wprowadzić hasło";
  } else if (pass !== repeatPass) {
    hint = "Hasła nie są zgodne";
  }
  return (
    <div>
      <input
        type="text"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />
      <input
        type="text"
        value={repeatPass}
        onChange={(e) => setRepeatPass(e.target.value)}
      />
      <div>{hint}</div>
    </div>
  );
}
export function Logowanie() {
  const [userName, setUserName] = useState("");
  const [pass, setPass] = useState("");
  const [repeatPass, setRepeatPass] = useState("");

  const areFieldsEmpty = userName === "" || pass === "" || repeatPass === "";

  const serviceLogin = () => {
    if (pass !== repeatPass) {
      alert('Hasła nie są zgodne');
    } else {
      alert('Zalogowano poprawnie');
    }
  };

  return (
    <div>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <input
        type="text"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />
      <input
        type="text"
        value={repeatPass}
        onChange={(e) => setRepeatPass(e.target.value)}
      />
      <button disabled={areFieldsEmpty} onClick={serviceLogin}>
        Logowanie
      </button>
    </div>
  );
}
