import { NavLink } from 'react-router'

const Navbar = () => {
  const navClass = ({ isActive }: { isActive: boolean }) => `
    rounded-md px-3 py-2 text-sm font-medium ${isActive ?
      'bg-gray-950/50 text-white' :
      'text-gray-300 hover:bg-white/5 hover:text-white'
    }
  `
  return (
    <nav className="relative bg-gray-700 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-start">
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-start">
              <img src="/gifs/e7-aither-cheering.gif" alt="Your Company" className="h-8 w-auto" />
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                <NavLink to="/" end aria-current="page" className={navClass}>Dashboard</NavLink>
                <NavLink to="/heroes" end className={navClass}>View Heroes</NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
