export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="fg">
          <div>
            <b className="fb">restamina</b>
            <p>A steadier way to eat well, build healthy rhythms, and feel more like yourself.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="/#methods">Fasting guide</a>
            <a href="/wellness">Wellness library</a>
            <a href="/diet-plans">Diet plans</a>
            <a href="/water-intake">Water intake</a>
          </div>
          <div>
            <h4>Move &amp; reset</h4>
            <a href="/fitness">Fitness</a>
            <a href="/meditation">Meditation</a>
            <a href="/yoga">Yoga</a>
            <a href="/gym">Gym training</a>
            <a href="/medication-alarm">Medication routines</a>
          </div>
        </div>
        <div className="fw" aria-hidden="true">restamina</div>
        <p className="fd">© 2026 Restamina. These static guides are for general information only, not medical advice. Consult a qualified healthcare professional before changing your care, diet, or exercise routine.</p>
      </div>
    </footer>
  );
}
