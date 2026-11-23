//Internal CSS. For each element being styled, create a variable and store all styles there. Written just before return.

function About() {
  const headingStyles = {
    color: "red",
    fontSize: "35px",
    fontWeight: "bold",
  };

  const paragraphStyles = {
    fontStyle: "italic",
  };

  const imageStyles = {
    width: "405px",
    height: "205px",
    borderRadius: "15px",
  };

  return (
    <div>
      <h1 style={headingStyles}>About UrbanCart</h1>

      <p style={paragraphStyles}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui expedita ab
        adipisci quam rem, ipsam similique suscipit laudantium nisi. Enim,
        molestiae optio dignissimos provident velit nisi ipsa consequatur ipsam
        maxime? Omnis, nesciunt vitae culpa inventore quae ut animi nobis beatae
        alias, cupiditate eaque saepe quidem molestiae. Laudantium illum minima
        maxime dolorum, facilis ipsam accusamus aliquam aperiam repellat magni
        autem iste?
      </p>

      <img src="images/car2.png" alt="" style={imageStyles} />
    </div>
  );
}

export default About;
