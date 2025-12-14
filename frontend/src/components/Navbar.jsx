
const Navbar = () => {
  return (
    <>
      <div className='w-full px-6 py-3 shadow-lg h-16 fixed top-0 left-0'>
        <div className='max-w-4xl max-auto flex justify-between items-center mx-auto'>
            <h1 className='text-2xl cursor-pointer font-bold'>Word<span className='text-3xl text-green-500'>To</span>PDF</h1>
            <h1 className='text-2xl cursor-pointer font-bold hover:scale-125 duration-300'>Home</h1>
        </div>
      </div>
    </>
  )
}

export default Navbar