import { useForm } from "react-hook-form";
import { createStudent } from "../services/api";
import { useApp } from "../context/AppContext";

const generateCode = () =>
  Math.random().toString(36).substring(2, 8).toUpperCase();

const CreateStudent = () => {

  const { fetchData } = useApp();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    await createStudent({
      ...data,
      referralCode: generateCode()
    });
    fetchData();
    alert("Student Created");
  };

  return (
    <div className="container">
      <h2>Create Student</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("name", { required: true })}
          placeholder="Enter name"
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreateStudent;