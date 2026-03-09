export default function Contact() {
  return (
    <div>

      <h1>Contact Us</h1>

      <p>Interested in yoga sessions or workshops? Send us a message.</p>

      <form style={{display:"flex", flexDirection:"column", width:"300px", gap:"10px"}}>

        <input placeholder="Name" />

        <input placeholder="Email" />

        <textarea placeholder="Message" />

        <button type="submit">Send Inquiry</button>

      </form>

    </div>
  );
}