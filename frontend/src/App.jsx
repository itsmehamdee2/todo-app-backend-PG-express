import React from "react";
import ViewTable from "./components/ViewTable";
import { useQuery } from "@tanstack/react-query";
import { baseUrl } from "../data/globalVariables.js";
const App = () => {
  async function fetchEmployeeDetails(params) {
    try {
      const response = await fetch(baseUrl);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      return data;
    } catch (error) {
      console.log(`Error fecthing the API ${error.message}`);
    }
  }

  const { isPending, isError, data, error } = useQuery({
    queryKey: ["employee_details"],
    queryFn: fetchEmployeeDetails,
  });
  if (isPending) return "Loading";

  if (isError) return error.message;

  console.log("data from postgres db:", data);
  return (
    <div className="gap-3">
      <ViewTable data={data} />
    </div>
  );
};

export default App;
