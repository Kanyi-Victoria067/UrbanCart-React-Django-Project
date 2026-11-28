function Upload() {
  const handleSubmit = async (e) => {
    e.preventDefault(); //Ensures only the page with the form loads and not the entire website.

    const formData = new FormData(e.target); //Form values are all inside the formData variable.
    
    const response = await fetch("http://127.0.0.1:8000/upload/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    });

    const result = await response.json();

    alert(result.message);
    e.target.reset();
  };
  return (
    <div>
      <h1>Upload Product</h1>

      <form action="" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Product Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="e.g. soap"
            className="form-control"
            required
          ></input>
        </div>

        <div className="mb-3">
          <label htmlFor="quantity" className="form-label">
            Product Quantity
          </label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            placeholder="e.g. 4"
            className="form-control"
            required
          ></input>
        </div>

        <div className="mb-3">
          <label htmlFor="price" className="form-label">
            Price
          </label>
          <input
            type="number"
            id="price"
            name="price"
            placeholder="e.g. 700(KSH)"
            className="form-control"
            required
          ></input>
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Product Description
          </label>
          <textarea
            name="description"
            id="description"
            className="form-control"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-warning">
          Upload
        </button>
      </form>
    </div>
  );
}
export default Upload;
