import React from "react";
import { useState } from "react";

const Login = ({handleLogin}) => {
  //two way binding
  const submitHandler = (elem) => {
    elem.preventDefault(); // form reload atkanu hoyese
    handleLogin(email,password) // child through data pass
    setEmail("") // punurai notun email jeno add hoi
    setPassword("") // punurai notun pass jeno add hoi
  };

  // usestate
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 border-emerald-600 p-20 rounded-xl">
        <form
          onSubmit={(elem) => {
            // form handling
            submitHandler(elem);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email} // value re eamil akare dise
            onChange={(elem) => { 
              setEmail(elem.target.value); // setEmail koira value fixed koira dise
            }}
            required
            className="outline-none bg-transparent border-emerald-600 font-medium text-lg py-2 px-6 rounded-full border-2 placeholder:text-gray-400"
            type="email"
            placeholder="Enter your email"
          />
          <input value={password} // value re password akare dise
            onChange={(elem) => {
              setPassword(elem.target.value); // setPassword koira value fixed koira dise
            }}
            required
            className="outline-none bg-transparent border-emerald-600 border-2 font-medium text-lg py-2 px-6 mt-3 rounded-full placeholder:text-gray-400"
            type="password"
            placeholder="Enter your password"
          />
          <button className="border-none outline-none hover:bg-emerald-700 text-white mt-7 font-semibold rounded-lg bg-emerald-600 text-lg py-2 px-8">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
