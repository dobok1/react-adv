import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";

export const FormikComponents = () => {
  
  return (
    <div>
      <h1>Formik Components Tutorial</h1>

      <Formik 
        initialValues={{
        firstName: "",
        lastName: "",
        email: "",
        terms: false,
        jobType: ''
      }}
      onSubmit={ (values)=> {
        console.log(values);
      }}
      validationSchema={
        Yup.object({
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
        terms: Yup.boolean()
                  .oneOf([true], 'Debe de hacertar las condiciones'),
        jobType: Yup.string()
                    .notOneOf(['Jr'], 'Esta opcion no es permitida')
                    .required('Requerido')
        })
      }
      >
        { (formik) => (
            <Form>
              <label htmlFor="firtName">First Name</label>
              <Field name="firstName" type="text" />
              <ErrorMessage name="firstName" component="span" />

              <label htmlFor="lastName">Last Name</label>
              <Field name="lastName" type="text" />
              <ErrorMessage name="lastName" component="span" />

              <label htmlFor="email">Email Address</label>
              <Field name="email" type="text" />
              <ErrorMessage name="email" component="span" />

              <label htmlFor="jobType">Job Type</label>
              <Field name="jobType" as="select" >
                  <option value="">Pick Something</option>
                  <option value="developer">Developer</option>
                  <option value="designer">UX</option>
                  <option value="Senior">Senio</option>
                  <option value="Jr">Jr</option>
              </Field>
              <ErrorMessage name="jobType" component="span" />

              <label>
                  <Field name="terms" type="checkbox" />
                    Terms and Conditions
              </label>
              <ErrorMessage name="terms" component="span" />

              <button type="submit">Submit</button>
            </Form>
          )
        }
        
      </Formik>
    </div>
  );
};
