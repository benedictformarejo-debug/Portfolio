import FogPhoto from "../../components/FogPhoto";

// Put your photos in /public/images and pass them with src="/images/yourphoto.jpg".
// Each slot keeps its exact shape, so the photo is cropped to fit.
export default function About() {
  return (
    <div className="page">
      <p className="fogcap">Let that fog settle…</p>

      <div className="abtop">
        <div>
          <h1 className="name">
            Benedict
            <br />
            Formarejo
          </h1>
          <span className="pinyin">/ben·e·dikt for·ma·re·ho/</span>
        </div>
        <div className="collage c1">
          <FogPhoto className="a" />
          <FogPhoto className="b" />
          <FogPhoto className="c" />
          <FogPhoto className="d" />
        </div>
      </div>

      <div className="row">
        <div className="collage c2">
          <FogPhoto className="a" src="/motortrade.png" alt="MotorTrade" />
          <FogPhoto className="b" src="/owwa.webp" alt="OWWA" />
          <span className="cap2">Where it started</span>
        </div>
        <div>
          <span className="label" style={{ marginBottom: 16 }}>Info</span>
          <p>I’m an IT student and part-time web developer based in Davao City, Philippines.</p>
          <p>
            My first real IT work was as an assistant at MotorTrade during senior high school, fixing
            PCs and helping staff with everyday computer and internet problems. It taught me that good
            tech is the kind people don’t have to think about.
          </p>
          <p>
            Now I build full-stack projects alongside my coursework, and I’m always open to learning
            something new.
          </p>
        </div>
      </div>

      <div className="row edu">
        <div>
          <span className="label">Education</span>
          <h2>
            St. John Paul II College of Davao<span>BS Information Technology</span>
          </h2>
          <small>2023 – present</small>
          <p style={{ color: "var(--fg2)", fontSize: 14, maxWidth: "30em" }}>
            Learning the fundamentals in class and putting them to work in projects, from a resort
            booking system to a face recognition attendance system.
          </p>
        </div>
        <div className="collage c3">
          <FogPhoto className="a" src="/sjp.jpeg" alt="St. John Paul II College of Davao" />
          <span className="cap2">Where I study</span>
        </div>
      </div>

      <div className="row found">
        <div>
          <span className="label" style={{ marginBottom: 16 }}>How I work</span>
          <h3>Make it simple</h3>
          <p style={{ color: "var(--fg2)", fontSize: 14 }}>
            I like interfaces where the next step is obvious. If a flow needs explaining, I try to
            simplify the flow.
          </p>
        </div>
        <div>
          <span className="label" style={{ marginBottom: 16, visibility: "hidden" }}>.</span>
          <h3>Keep learning</h3>
          <p style={{ color: "var(--fg2)", fontSize: 14 }}>
            I’m early in my career, so I treat every project as practice and every bug as a lesson.
          </p>
        </div>
      </div>

      <div className="row">
        <div>
          <span className="label">Things I love to do</span>
          {/* TODO: replace with your real ones */}
          <p className="love">
            Playing games with friends
            <br />
            Traveling to new places
          </p>
        </div>
        <div className="collage c4">
          <FogPhoto className="a" />
          <FogPhoto className="b" />
        </div>
      </div>
    </div>
  );
}
