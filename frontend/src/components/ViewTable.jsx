// import ViewTable from "./components/ViewTable";
import { Pencil, Trash, Type } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { queryClient } from "../../utils/queryClient";
import { baseUrl } from "../../data/globalVariables";

const ViewTable = ({ data }) => {
  //   const items = [
  //     {
  //       id: 1,
  //       name: "hamdee",
  //       email: "haha@gmail.com",
  //       age: 23,
  //       role: "developer",
  //       salary: "$2000",
  //     },
  //     {
  //       id: 2,
  //       name: "ahmed",
  //       email: "hahssa@gmail.com",
  //       age: 23,
  //       role: "developer",
  //       salary: "$2000",
  //     },
  //   ];
  if (!data.length) {
    return <h1>No Data Available</h1>;
  }
  const mutation = useMutation({
    mutationFn: async (id) => {
      const response = await fetch(baseUrl + "/" + id, {
        method: "DELETE",
        header: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      return data;
    },
    onError: (error) => {
      console.log(error.message);
      toast.error(error.message);
    },
    onSuccess: (data) => {
      console.log("Data deleted successfully", data);
      toast.success("Data deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["employee_details"] });
    },
  });
  return (
    <div className="flex items-center justify-center container mx-auto p-4">
      {/* <ViewTable /> */}
      <div className="flex justify-center items-center border h-screen w-screen p-10 rounded-lg shadow-lg">
        <table className="space-x-10 gap-10  border-collapse border  border-slate-400">
          <thead className="space-x-10 gap-10">
            <tr className="space-x-10 gap-10">
              {/* <th className="space-x-10 gap-10">ID</th> */}
              <th className="">NAME</th>
              <th className="">EMAIL</th>
              <th className="">AGE</th>
              <th className="">ROLE</th>
              <th className="">SALARY</th>
              <th className="">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {data.map((items, id) => (
              <tr className key={id}>
                {/* <td className="">{items.id}</td> */}
                <td className="">{items.name}</td>
                <td className="">{items.email}</td>
                <td className="">{items.age}</td>
                <td className="">{items.role}</td>
                <td className="">{items.salary}</td>
                <td className="flex gap-4 flex-row">
                  <Pencil className="cursor-pointer" />
                  <Trash
                    className="cursor-pointer"
                    onClick={() => mutation.mutate(items.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewTable;
