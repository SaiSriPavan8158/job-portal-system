import background from "../assets/background.jpg";


function Home() {

    return (

        <div style={{
            height: "90vh",
            backgroundImage: `url(${background})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>

        </div>

    );
}

export default Home;