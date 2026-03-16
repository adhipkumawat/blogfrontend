import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Show() {

  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const editUser = (user) => {

  const NewFirst = prompt("Enter new first name", user.firstname);
  const NewLast = prompt("Enter new last name", user.lastname);
  const NewEmail = prompt("Enter new email", user.email);

  axios.put("http://localhost:5000/updateUser/" + user._id, {
    firstname: NewFirst,
    lastname: NewLast,
    email: NewEmail
  })
  .then(res => {

    setUsers(
      users.map(u =>
        u._id === user._id
          ? { ...u, firstname: NewFirst, lastname: NewLast, email: NewEmail }
          : u
      )
    );
  })
  .catch(err => console.log(err));

};

  /* Fetch Users */

  useEffect(() => {
    axios.get("http://localhost:5000/users")
      .then(result => {
        setUsers(result.data);
      })
      .catch(err => console.log(err));
  }, []);

  /* Delete User */

  const deleteUser = (id) => {
    axios.delete("http://localhost:5000/deleteUser/" + id)
      .then(res => {
        console.log(res);

        /* remove user from UI */

        setUsers(users.filter(user => user._id !== id));

      })
      .catch(err => console.log(err));
  };

  return (
    <div className="p-10 bg-gradient-to-r from-gray-400 to-purple-500">
<div className="flex flex-row justify-center gap-300">
      <div className="text-6xl font-bold mb-5 text-center">Users List </div>
     <div
className="h-7 w-25 capitalize text-center bg-green-500 text-xl text-amber-50 cursor-pointer"
onClick={() => navigate("/")}
>
go back
</div>   
</div>
      {users.map((user) => (
        <div key={user._id} className="border p-4 mb-3 flex justify-between">

          <div>
            <p className="text-2xl"><b>Name:</b> {user.firstname} {user.lastname}</p>
            <p className="text-2xl"><b>Email:</b> {user.email}</p>
          </div>

          <div>
            <img src="https://img.icons8.com/ios-glyphs/30/filled-trash.png"width="25"style={{cursor:"pointer"}}onClick={() => deleteUser(user._id)} />
           <img className="mt-5" src="https://img.icons8.com/material-rounded/24/edit--v1.png"width="25"style={{cursor:"pointer"}}onClick={() => editUser(user)} />
          
          </div>
          
          </div>
      ))}
    </div>
  );
}

export default Show;