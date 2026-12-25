import {Link} from "react-router-dom"
const Header = () => {
  return (
    <>
    <div className="bg-amber-600 p-3 flex justify-between">
        <h1 className="text-2xl uppercase font-extrabold text-white">craving</h1>
        <div className="flex gap-3">
            <Link to={"/login"} className="text-white hover:border hover:border-white hover:rounded w-15">Login</Link>
            <Link to={"/register"} className="bg-white text-orange-600 w-20 p-2 border rounded">Register</Link>
        </div>
    </div>
    </>
  )
}

export default Header