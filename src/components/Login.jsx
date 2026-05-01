import Header from './Header';
import { useState } from 'react';

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <>
      <Header />
      <div className='w-full h-screen'>
        <img
          src='https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg'
          alt='logo'
          className='w-full h-full object-cover'
        />
      </div>
      <form className='absolute top-0 left-1/2 transform -translate-x-1/2 z-10 mt-40 w-96 bg-black bg-opacity-75 p-12 rounded-lg flex flex-col'>
        <h1 className='text-white text-3xl font-bold mb-4'>
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </h1>
        {!isSignIn && (
          <input
            type='text'
            className='p-3 m-2 bg-gray-700 text-white rounded'
            placeholder='Full Name  '
          />
        )}
        <input
          className='p-3 m-2 bg-gray-700 text-white rounded'
          type='text'
          placeholder='Username'
          required
        />
        <input
          className='p-3 m-2 bg-gray-700 text-white rounded'
          type='password'
          placeholder='Password'
          required
        />
        <button
          className='p-3 m-2 cursor-pointer bg-red-600 text-white font-bold rounded hover:bg-red-700'
          type='submit'
        >
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </button>

        <h2 className='text-white text-sm mt-4'>
          {isSignIn ? "Don't have an account?" : 'Already have an account?'}{' '}
          <span
            onClick={() => setIsSignIn(!isSignIn)}
            className='text-blue-500 cursor-pointer'
          >
            {isSignIn ? 'Sign Up' : 'Sign In'}
          </span>
        </h2>
      </form>
    </>
  );
};

export default Login;
