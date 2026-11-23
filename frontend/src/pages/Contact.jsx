//External CSS.
import "./Contact.css";

function Contact() {
  return (
    <div>
      <h1 className='text-danger'>Contact Us</h1>

      <p className="fw-bold">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, at
        rem, voluptatibus sit temporibus tenetur recusandae magnam iure maiores
        voluptate commodi. Assumenda ut iste, esse placeat corrupti quaerat
        molestiae alias! Sequi beatae perspiciatis accusantium eveniet nam,
        numquam fugit incidunt cumque ratione illo voluptatibus aspernatur
        cupiditate inventore explicabo odio placeat repudiandae atque aperiam
        corporis quae tempore, quis veritatis porro. Ipsa, ratione! Adipisci
        laboriosam illo a vitae rem quos obcaecati. Natus tempora nesciunt
        facilis esse deleniti autem expedita aspernatur modi beatae odio ab
        doloremque ducimus ex recusandae enim dolorum, corrupti sed asperiores.
      </p>

      <table className="table">

        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone Number</th>
          <th>Payment</th>
        </tr>

        <tr>
          <td>Jane Imani</td>
          <td>janeima@gmail.com</td>
          <td>0712345678</td>
          <td>Pending</td>
        </tr>

        <tr>
          <td>Kate Wanja</td>
          <td>katewanja@gmail.com</td>
          <td>0712345674</td>
          <td>Pending</td>
        </tr>

        <tr>
          <td>Luke Keller</td>
          <td>lukekeller@gmail.com</td>
          <td>0712345675</td>
          <td>Pending</td>
        </tr>

        <tr>
          <td>Kennedy Juma</td>
          <td>kenjuma@gmail.com</td>
          <td>0712345676</td>
          <td>Pending</td>
        </tr>

        <tr>
          <td>Amanda Low</td>
          <td>amandalow@gmail.com</td>
          <td>0712345677</td>
          <td>Pending</td>
        </tr>

      </table>

    </div>
  );
}
export default Contact;
