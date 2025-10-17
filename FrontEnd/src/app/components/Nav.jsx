

const Nav = () => {
  return (
 <section className=" flex  gap-96 p-4 g cursor-pointer">
    <div className="text  font-extrabold">325-DAYS</div>
    <nav className="">
        <ul className="flex gap-28">
            <li className="hover:underline hover:font-extrabold ">DASHBOARD</li>
            <li className="hover:underline hover:font-extrabold">LEADERBOARD</li>
            <li className="hover:underline hover:font-extrabold">FRIENDS</li>
            <li className="hover:underline hover:font-extrabold">MESSAGES</li>
            <li className="hover:underline hover:font-extrabold">PROFILE</li>
        </ul>
    </nav>
 </section>
  )
}

export default Nav
 