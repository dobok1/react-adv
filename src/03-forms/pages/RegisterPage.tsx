import {  SubmitEvent } from "react";
import { useForm } from "../hooks/useForm";

export const RegisterPage = () => {
  
  const {formData, name, email, password1, password2, onChange, resetForm, isValidEmail}  = useForm({
      name: "",
      email: "",
      password1: "",
      password2: "",
    });
  
  const onSubmit = (event:SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(formData);
  }

  return (
    <div>
      <h1>RegisterPage</h1>
      <form noValidate onSubmit={onSubmit}>

        <input
          type="text"
          placeholder="Name"
          name="name"
          value={name}
          onChange={onChange}
          className={ `${name.trim().length<=0 && 'has-error' }` }
        />
        {
          name.trim().length<=0 && <span>Este campo es necesario</span>
        }
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={email}
          onChange={onChange}
        />
        { !isValidEmail(email) && <span>email invalido</span> }
        <input
          type="password"
          placeholder="Password"
          name="password1"
          value={password1}
          onChange={onChange}
        />
        { password1.trim().length<=0 && <span>Este campo es necesario</span> }
        { password1.trim().length< 6 && password1.trim().length > 0 && <span>La contra deber ser 6 caract</span> }
        <input
          type="password"
          placeholder="Repeat Password"
          name="password2"
          value={password2}
          onChange={onChange}
        />
        { password2.trim().length<=0 && <span>Este campo es necesario</span> }
        { password2.trim().length>0 && password1.trim()!== password2 && <span>ELas contraseñas deben de ser iguales</span> }
        <button type="submit">Create</button>
        <button type="button" onClick={resetForm}>Reset Form</button>
      </form>
    </div>
  );
};
