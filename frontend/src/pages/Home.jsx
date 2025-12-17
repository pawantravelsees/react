import { useEffect } from "react";
function Home() {
    useEffect(() => {
        document.title = 'Tripodeal | Home Page'; 
    }, [])
    return (
        <>
        <h1>Home</h1>
        </>
    )
}

export default Home;