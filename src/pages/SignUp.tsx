import { FileLock, LockKeyhole, RotateCcw, RotateCcwIcon, RotateCcwKey, User, UserRound } from 'lucide-react';
const SignUp = () => {
  return (
    <div className="flex items-center justify-center h-screen  bg-black relative">
      <form className="border w-[360px]  h-[360px] border-black  bg-gradient-to-br from-teal-200 to-cyan-400 rounded-2xl" >
        <div className="h-[90px] w-[90px] bg-green-800 -m-6 ml-30 absolute rounded-full flex items-center justify-center">
        <UserRound size={60} className="absolute text-white  "/>
        </div>
        <InputField icon={<User/>} type="email" placeholder="Email ID"/>
        <div className="-mt-19">
        <InputField icon={<LockKeyhole/>} type="password" placeholder="Password"/>
        </div>
         <div className="-mt-19">
        <InputField icon={<FileLock/>} type="password" placeholder="Confirm Password"/>
        </div>
        <div className="mt-7 ml-5 w-[300px] h-[30px] bg-gray-800 flex items-center justify-center rounded-2xl">
      <button className="text-white">LOGIN</button>
        </div>
      </form>
    </div>
  );
};
const InputField=({icon,type,placeholder})=>{
  return(
    <div className="mt-25 ml-5 h-[42px] w-[320px] bg-blue-100  relative rounded-e-full">
      <div className="h-[40px] w-[33px] bg-white p-1  ">
        <div >
      <span>{icon}</span>
        </div>
        <div className=" ml-10 -mt-6   border-red-400">
      <InputBox type={type} placeholder={placeholder}  />
        </div>
      </div>
    </div>
  );
};

const InputBox=({type ,placeholder})=>{
  return(
   <input type={type} placeholder={placeholder} className="absolute w-[270px] h-[35px] rounded-e-full focus:outline-none placeholder:gray-400" /> 
  );
};

export default SignUp
