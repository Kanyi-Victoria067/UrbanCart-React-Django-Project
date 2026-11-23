//Inline CSS.
//External CSS where the files are in different folders.
import '../css/Home.css';

function Home() {
  return (
    <div>
      <h1 style={{ color: "orange", fontSize: "34px", fontWeight: "bolder" }}>
        Welcome to UrbanCart
      </h1>

      <img
        src="images/car1.png"
        alt=""
        style={{ width: "305px", height: "205px", marginRight: "15px" }}
      />
      <img
        src="images/car2.png"
        alt=""
        style={{ width: "305px", height: "205px", marginRight: "15px" }}
      />
      <img
        src="images/car3.png"
        alt=""
        style={{ width: "305px", height: "205px", marginRight: "15px" }}
      />

      <p style={{fontWeight: "bold"}}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error
        repellendus repudiandae nisi, sapiente expedita necessitatibus
        architecto recusandae consectetur? Ad, cum culpa. Qui consequatur iusto
        maxime animi iure debitis, sequi molestiae? Necessitatibus,
        reprehenderit nostrum officia perspiciatis sapiente, tempora et adipisci
        dolore neque, quisquam tempore dolor explicabo maiores. Facilis quas
        inventore perspiciatis, necessitatibus quaerat pariatur unde, veritatis
        eius corporis accusamus voluptatem asperiores. Quam animi aliquam
        nesciunt voluptatem vitae fuga alias distinctio aspernatur voluptate non
        voluptatum quibusdam quisquam, aliquid, provident nemo obcaecati
        voluptatibus numquam quo? Non sed nam explicabo repellat consequuntur
        tenetur esse.
      </p>

      <button>Shop Now</button>
    </div>
  );
}

export default Home;
