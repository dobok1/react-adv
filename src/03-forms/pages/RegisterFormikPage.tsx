import { Form, Formik } from "formik";
import * as Yup from "yup";
import { MyTextInput } from "../components";

export const RegisterFormikPage = () => {
  
  
  return (
    <div>
      <h1>RegisterFormikPage</h1>
      <Formik 
        initialValues={{
          name: "",
          email: "",
          password1: "",
          password2: "",
        }}
        onSubmit={(values)=>{
          console.log({values})
        }}
        validationSchema={ Yup.object({
          name: Yup.string()
                   .max(15,'Debe ser maximo 15 caracteres')
                   .min(2, 'El nombre de ser minimo 2 caracteres')
                   .required('Requerido'),
          email: Yup.string()
                    .min(6,'Correo minimo 6 caracteres')
                    .required('Requerido'),
          password1: Yup.string()                       
                       .min(6,'Password minimo 6 caracteres')
                       .required('Requerido'),
          password2: Yup.string()
                       .oneOf([Yup.ref('password1')], 'Password no conincide')
                       .required('Requerido'),
        })}
        onReset={
          ()=>{}
        }
      >
        {
          ({handleReset}) => (
              <Form>
                <MyTextInput placeholder="Ingresar Nombre" type="text" label="Nombre" name={"name"}  />
                <MyTextInput placeholder="correo@gmail.com" type="email" label="Email" name={"email"}  />
                <MyTextInput placeholder="******" type="password" label="Password" name={"password1"}  />
                <MyTextInput placeholder="******" type="password" label="Repeat Password" name={"password2"}  />
                
                <button type="submit">Create</button>
                <button type="button" onClick={handleReset}>Reset Form</button>
              </Form>
          )
        }
      </Formik>
    </div>
  );
};
