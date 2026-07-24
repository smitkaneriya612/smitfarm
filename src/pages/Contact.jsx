import "./Contact.css";

function Contact() {
  return (
    <div className="contact">

      <div className="contact-container">

        <div className="contact-info">
          <h1>Contact SmitFarm</h1>
          <p>
            Contact us for premium quality cotton and farming information.
          </p>

          <h3>📍 Bantwa, Gujarat</h3>
          <h3>📞 +91 6353760133</h3>
          <h3>📧 info@smitfarm.com</h3>
        </div>


        <div className="contact-form">

          <h2>Send Message</h2>

          <form>

            <input 
              type="text"
              placeholder="Your Name"
            />

            <input 
              type="email"
              placeholder="Your Email"
            />

            <textarea 
              placeholder="Your Message">
            </textarea>

            <button>
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;