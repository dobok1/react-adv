import { Formik, Form } from "formik";
import formJson from "../data/custom-form.json";
import { MySelect, MyTextInput } from "../components";
import * as Yup from 'yup';

interface Props {
  [key: string]: any;
}

const initialValues: Props = {};
const requiredFields: { [key:string]: any}  = {};

for (const input of formJson) {
  initialValues[input.name] = input.value;

  if(!input.validations) continue;

  let schema = Yup.string();

  for( const rule of input.validations ){
    if( rule.type === 'required') {
      schema = schema.required('Este Campo es requerido');
    }
    if(rule.type === 'minLength'){
      schema = schema.min( (rule as any).value || 2,`minimo de ${(rule as any).value || 2} caracteres`);
    }
    if(rule.type === 'email'){
      schema = schema.email("Revise le formato del email");
    }
  }

  requiredFields[input.name] = schema;
}

const validationSchema = Yup.object({ ...requiredFields});

export const DynamicForm = () => {
  return (
    <div>
      <h1>DynamicForm</h1>
      <Formik
        initialValues={initialValues}
        onSubmit={(values) => {
          console.log(values);
        }}
        validationSchema={validationSchema}
      >
        {({ initialValues }) => (
          <Form noValidate>
            {formJson.map(({ type, name, placeholder, label, options }) => {
              if (type === "input" || type === "password" || type === "email") {
                return (
                  <MyTextInput
                    key={name}
                    type={type as any}
                    name={name}
                    label={label}
                    placeholder={placeholder}
                  />
                );
              } else if( type === 'select'){
                return (<MySelect 
                          name={name}
                          key={name} 
                          label={label} 
                        >
                          <option value={''}>Select an Option</option>
                          {options?.map( ({id, label}) => (
                            <option key={id} value={id}>{label}</option>
                          ))}
                        </MySelect>)
              }
              throw new Error(`El type ${type} no es doportado`)
            })}
            <button type="submit">Submit</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
