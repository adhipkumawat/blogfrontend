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
    <div className="p-10  h-screen">
<div className="flex flex-row justify-center gap-300 p-5">
      <div className="text-5xl font-bold text-center"> <img src="https://img.icons8.com/external-xnimrodx-lineal-gradient-xnimrodx/64/external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx.png" alt="external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx"/> Akblog </div>
     <div className="h-10 w-40 capitalize text-center bg-gradient-to-r from-gray-300 to-purple-300 text-xl text-black cursor-pointer rounded-2xl" onClick={() => navigate("/")}>
     <h1 className="mt-2"> logout</h1>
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





