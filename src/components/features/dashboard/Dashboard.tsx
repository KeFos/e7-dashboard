import { Link } from 'react-router'

const Dashboard = () => (
  <div className="relative m-8">
    <div className="absolute inset-0 bg-[url(https://e7codex.com/assets/_wallpapers/story/img_vms01a_2.webp)] bg-cover bg-no-repeat opacity-40"/>
    <div className="relative p-8 rounded-md grid grid-cols-1 gap-4">
      <h1 className="text-3xl font-bold">Epic Seven Dashboard</h1>
      <p>
        Inspired by CeciliaBot and E7Codex.
        Explore Epic Seven heroes' profile and skills (latest hero update is <Link className="text-blue-400" to="/heroes/haru">Haru</Link>).
      </p>
      <Link className="rounded-sm w-fit px-8 py-2 bg-blue-600/70" to="/heroes">
        Go to Hero List
      </Link>
    </div>
  </div>
)


export default Dashboard
