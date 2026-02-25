import { useState } from "react";

// define the props we're recieving when calling component
type FormProps = {
  moviesearch: (searchTerm: string) => void | Promise<void>
}

export default function Form({ moviesearch }: FormProps) {
  const [formData, setFormData] = useState({ searchterm: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    moviesearch(formData.searchterm);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="searchterm"
          onChange={handleChange}
          value={formData.searchterm}
          placeholder="Search a movie title"
        />
        <input type="submit" value="submit" />
      </form>
    </div>
  )
}