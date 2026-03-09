import { useState } from "react";

function Badge({ disabled }) {
  const [name, setName] = useState("");

  const changeName = () => {
    setName(() => "Ann");
  };

return (
  <span className={"p-4 border " + disabled && "bg-amber-600"}>{name}</span>
);
}
export default Badge;
