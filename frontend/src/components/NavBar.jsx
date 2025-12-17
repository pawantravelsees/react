import Logo from "./Logo";
import NavMenu from "./NavMenu";
import Assistance from "./Assistance";

function NavBar() {
    const customfontSize = {
        customfontSize:28,
        padding:0
    }
 
    return (
        <>
            <header className="">
                <nav className=" flex container justify-content-center mx-auto py-0 px-4">
                        <Logo />
                    <ul className="flex mx-auto gap-0">
                        <NavMenu name='Flight' icons={<span className="material-symbols-outlined" style={ customfontSize}>travel</span>}
                            link='/' />
                        <NavMenu name='Hotel' icons={<span className="material-symbols-outlined" style={customfontSize}>hotel</span>}
                            link='/hotel' />
                        <NavMenu name='Bus' icons={<span className="material-symbols-outlined" style={customfontSize}>directions_bus</span>}
                            link='/bus' />
                        <NavMenu name='Cab' icons={<span className="material-symbols-outlined" style={customfontSize}>local_taxi</span>}
                            link='/cab' />
                        <NavMenu name='Package' icons={<span className="material-symbols-outlined" style={customfontSize}>work</span>}
                            link='/package' />
                        <NavMenu name='Offers' icons={<span className="material-symbols-outlined" style={customfontSize}>local_offer</span>}
                            link='/offer' />
                        <NavMenu name='Visa' icons={<span className="material-symbols-outlined" style={customfontSize}>globe_book</span>}
                            link='/visa' />
                      
                    </ul>
                    <Assistance />
                </nav>
            </header>
        </>
    )
}

export default NavBar;