import Navbar from './Navbar'

const Layout = ({children}) => {
  return (
    <div>
        <Navbar/>
        <div className="flex">
            <div className="flex-1 p-3">{children}</div>
        </div>
    </div>
  )
}

export default Layout