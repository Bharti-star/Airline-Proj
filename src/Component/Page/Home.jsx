
import Header from "../Header";
import FrontPage from "../FrontPage";
import Footer from "../Footer";
import "./Home.css";

function Home() {
    return (
        <>
            <Header />

            <main className="home-main">
                <FrontPage />
            </main>

            <Footer />
        </>
    );
}

export default Home;
