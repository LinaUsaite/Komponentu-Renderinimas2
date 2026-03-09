function Users() {
  const users = [
    { id: 1, name: "Asta", role: "Admin", skills: ["HTML", "CSS"] },
    { id: 2, name: "Mantas", role: "Editor", skills: ["JavaScript"] },
    { id: 3, name: "Ieva", role: "Viewer", skills: ["HTML", "CSS"] },
  ];

  return (
    <div className="users-list">
      {users.map((user) => {
        return (
          <div className="user-card border bg-amber-500 p-2" key={user.id}>
            <h1>{user.name}</h1>
            <p>{user.role}</p>
            <div className="skills-list">
              {user.skills.map((skill, index) => {
                return <p key={index} className="bg-emerald-400 ">{skill}</p>;
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Users;
