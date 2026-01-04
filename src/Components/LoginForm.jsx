import React, { useState } from "react";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
      {console.log(formData)}
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email:
        <input
          type="email"
          name="myEmail"
          required
          minLength="4"
          value={formData.email}
          onChange={(e) => setFormData((prev)=>({...prev, email:e.target.value}))}
        />
      </label>
      <label>
        Password:
        <input
          type="password"
          name="myPassword"
          required
          minLength="6"
          value={formData.password}
          onChange={(e) => setFormData((prev)=>({...prev, password:e.target.value}))}
        />
      </label>
      <button type="submit" disabled={formData.email.length < 4 || formData.password.length < 6}>Submit</button>
    </form>
  );
};

export default LoginForm;
