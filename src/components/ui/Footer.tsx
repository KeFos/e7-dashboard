import { Link } from 'react-router'

const Footer = () => (
  <footer className="py-4 px-8 bg-gray-700 grid grid-cols-3 text-gray-300">
    <div className="col-span-2 border-r border-gray-300 grid grid-rows-4">
      <h2 className="font-semibold">Epic Seven Dashboard</h2>
      <p className="row-span-2 text-sm">A fan-made hero references for Epic Seven Community</p>
      <p className="text-xs">Epic Seven is trademark for its respective owner. This fan project not affliated with Smilegate</p>
    </div>
    <div className="pl-8 flex flex-col">
      <h2 className="font-semibold pb-2">EXPLORE</h2>
      <Link to="/heroes" className="text-sm text-amber-300">Hero Roster</Link>
      <Link to="https://github.com/KeFos/e7-dashboard.git" className="text-sm text-amber-300" target="_blank">
        Project Source
      </Link>
    </div>
  </footer>
)

export default Footer
