import { Formik, Form } from "formik";
import * as Yup from "yup";
import { MyTextInput, MySelect, MyCheckbox } from "../components";

export const FormikAbstractation = () => {
  return (
    <div>
      <h1>Formik Abstratactation Tutorial</h1>

      <Formik
        initialValues={{
          firstName: "",
          lastName: "",
          email: "",
          terms: false,
          jobType: "",
        }}
        onSubmit={(values) => {
          console.log(values);
        }}
        validationSchema={Yup.object({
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
          terms: Yup.boolean().oneOf(
            [true],
            "Debe de hacertar las condiciones",
          ),
          jobType: Yup.string()
            .notOneOf(["Jr"], "Esta opcion no es permitida")
            .required("Requerido"),
        })}
      >
        {(formik) => (
          <Form>
            <MyTextInput label="First Name" name="firstName" placeholder="Escribe Nombre" />
            <MyTextInput label="Last Name" name="lastName" placeholder="Escribe Apellido" />
            <MyTextInput label="Email" name="email" placeholder="Escribe Email" />
            <MySelect label="Job Type" name="jobType" as="select" >
              <option value="">Pick Something</option>
              <option value="developer">Developer</option>
              <option value="designer">UX</option>
              <option value="Senior">Senio</option>
              <option value="Jr">Jr</option>
            </MySelect>

            <MyCheckbox label="Terms and conditions" name="terms" />

            <button type="submit">Submit</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
