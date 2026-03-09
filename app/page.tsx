export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section style={{
        textAlign: "center",
        padding: "80px 20px",
        background: "#f6f7f4"
      }}>
        <h1 style={{fontSize:"40px"}}>
          Swastik Yoga
        </h1>

        <p style={{marginTop:"20px", fontSize:"18px"}}>
          Improve flexibility, strength and inner balance through yoga.
        </p>

        <p style={{marginTop:"10px"}}>
          Available in India 🇮🇳 and Australia 🇦🇺
        </p>

        <button style={{
          marginTop:"30px",
          padding:"12px 24px",
          fontSize:"16px",
          background:"#4CAF50",
          color:"white",
          border:"none",
          borderRadius:"6px",
          cursor:"pointer"
        }}>
          Book a Session
        </button>
      </section>


      {/* Services Section */}
      <section style={{padding:"60px 20px"}}>

        <h2 style={{textAlign:"center"}}>
          Our Services
        </h2>

        <div style={{
          display:"flex",
          justifyContent:"center",
          gap:"40px",
          marginTop:"40px",
          flexWrap:"wrap"
        }}>

          <div style={{
            width:"250px",
            padding:"20px",
            border:"1px solid #ddd",
            borderRadius:"10px"
          }}>
            <h3>1-on-1 Yoga Sessions</h3>
            <p>
              Personalised yoga practice designed around your flexibility
              and fitness goals.
            </p>
          </div>

          <div style={{
            width:"250px",
            padding:"20px",
            border:"1px solid #ddd",
            borderRadius:"10px"
          }}>
            <h3>Social Yoga Workshops</h3>
            <p>
              Community yoga events perfect for groups, friends
              and wellness gatherings.
            </p>
          </div>

          <div style={{
            width:"250px",
            padding:"20px",
            border:"1px solid #ddd",
            borderRadius:"10px"
          }}>
            <h3>Corporate Wellness</h3>
            <p>
              Workplace yoga sessions focused on posture,
              stress reduction and mobility.
            </p>
          </div>

        </div>

      </section>


      {/* Call To Action */}
      <section style={{
        textAlign:"center",
        padding:"60px",
        background:"#eef6ee"
      }}>

        <h2>Start Your Yoga Journey Today</h2>

        <p style={{marginTop:"10px"}}>
          Contact us to book private sessions or workshops.
        </p>

      </section>

    </div>
  );
}