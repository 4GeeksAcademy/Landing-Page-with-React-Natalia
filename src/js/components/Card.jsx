import React from "react";

const Card = () => {
  const card = [
    {
      title: "Spain",
      description: "Explore Spain’s rich heritage in cities like Granada with its majestic Alhambra, historic Toledo’s medieval charm, and relax on sunny beaches with crystal-clear waters.",
      image: "/src/img/Hiszpania.jpg",
    },
    {
      title: "Greece",
      description: "Step into history among ancient ruins, turquoise waters, and whitewashed villages. Savor fresh Mediterranean flavors while exploring ancient ruins and sunlit islands. Greece is where myths come to life.",
      image: "/src/img/Grecja.jpg",
    },
    {
      title: "Cuba",
      description: "Colorful streets, classic cars, salsa nights, and Caribbean charm. Discover the rhythm and soul of Cuba. Visit stunning beaches, and soak up the vibrant Cuban spirit.",
      image: "/src/img/Kuba.jpg",
    },
    {
      title: "Italy",
      description: "Art, pasta, and la dolce vita. Explore Italy’s rich culture – from Rome’s ruins to Venice’s canals and taste authentic Italian cuisine, from handmade pasta to world-famous wines.",
      image: "/src/img/Włochy.jpg",
    },
  ];

  return (
    <div className="container my-5">
      <div className="row g-4">
        {card.map((card, index) => (
          <div className="col-12 col-sm-6 col-lg-3" key={index}>
            <div className="card h-100 shadow-sm">
              <img
                src={card.image}
                className="card-img-top"
                alt={card.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{card.title}</h5>
                <p className="card-text">{card.description}</p>
                <button className="btn btn-primary mt-auto">Learn more</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
