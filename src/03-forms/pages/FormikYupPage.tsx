import {  useFormik } from "formik";
import * as Yup from "yup";

export const FormikYupPage = () => {
  const { handleSubmit, errors, touched, getFieldProps } = useFormik({
      initialValues: {
        firstName: "",
        lastName: "",
        email: "",
      },
      onSubmit: (values) => {

        console.log(values);
      },
      validationSchema: Yup.object({
        firstName: Yup.string()
          .max(15, "Debe de tener 15 caracteres o menos")
          .required("Requerido"),
        lastName: Yup.string()
          .max(15, "Debe de tener 10 caracteres o menos")
          .required("Requerido"),
        email: Yup.string()
          .min(6, "Debe de ser un correo minimo de 6 caracteres")
          .email("Debe ser un correo valido")
          .required("Requerido"),
      }),
    });

  return (
    <div>
      <h1>Formik Yup Tutorial</h1>
      <form noValidate onSubmit={handleSubmit}>
        <label htmlFor="firtName">First Name</label>
        <input type="text" { ...getFieldProps('firstName') } />
        {touched.firstName && errors.firstName && (
          <span>{errors.firstName}</span>
        )}

        <label htmlFor="firtName">Last Name</label>
        <input type="text" { ...getFieldProps('lastName') } />
        {touched.lastName && errors.lastName && <span>{errors.lastName}</span>}

        <label htmlFor="firtName">Email Address</label>
        <input type="email" { ...getFieldProps('email') } />
        {touched.email && errors.email && errors.email && (
          <span>{errors.email}</span>
        )}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
