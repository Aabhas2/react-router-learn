import React from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData()

  // const [data, setData] = useState({})
  // useEffect(() => {
  //   fetch('https://api.github.com/users/Aabhas2')
  //   .then(response => response.json())
  //   .then(data => {
  //     console.log(data);
  //     setData(data);
  //   })
  // }, [])
  return (
    <div className="text-center m-4 bg-gray-700 text-white p-4 text-3xl">
      Github followers:{data.followers}
      <img className="flex flex-wrap justify-center items-center" src={data.avatar_url} alt="git-pic" width={300} />
    </div>
  );
}

export default Github
export const githubInfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/Aabhas2')
  return response.json()
}