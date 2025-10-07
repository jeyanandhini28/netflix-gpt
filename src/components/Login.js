import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const toggleSignInForm = () => {
    setIsSignIn(!isSignIn);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/d482944d-eab4-4a64-89c9-a07a508a6e42/web/IN-en-20250929-TRIFECTA-perspective_4cf0c8a1-bd35-4d72-a49f-165021531dde_large.jpg"
          alt="posters"
        />
      </div>

      <form className="absolute w-4/12 p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80">
        <h2 className="font-bold text-3xl">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h2>
        {!isSignIn && (
          <input
            type="text"
            placeholder="User Name"
            className="w-full p-4 m-2 rounded-lg bg-black bg-opacity-50 border border-x-white"
          />
        )}
        <input
          type="text"
          placeholder=" Email or Mobile number"
          className="w-full p-4 m-2 rounded-lg bg-black bg-opacity-50 border border-x-white"
        />
        <input
          type="password"
          placeholder=" Password"
          className="w-full p-4 m-2 rounded-lg bg-black bg-opacity-50  border border-x-white"
        />
        <button className="bg-red-600 w-full py-2 m-2 rounded-lg font-bold">
          {isSignIn ? "Sign In" : "Sign Up"}
        </button>
        <p className="w-full py-2 m-2  text-center">Or</p>

        <button className="w-full py-2 m-2 rounded-lg font-bold bg-white bg-opacity-50">
          Use a Sign-in code
        </button>

        {/* <a href="/" className="w-full text-center">
          Forget Password
        </a>
        <input
          type="checkbox"
          className="w-full py-2 m-4 left-2"
        /> */}
        <p className="py-2 m-2 cursor-pointer" onClick={toggleSignInForm}>
          {isSignIn
            ? "New to netflix ? Sign up now."
            : "Already Registered ? sign In now."}
        </p>
      </form>
    </div>
  );
};

export default Login;
