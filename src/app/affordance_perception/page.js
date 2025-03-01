import Head from 'next/head';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Research() {
  return (
    <div className="bg-primaryBg text-primaryText min-h-screen flex flex-col snap-y snap-mandatory overflow-y-scroll">
      <Head>
        <title>Research | Affordance Perception</title>
      </Head>

      {/* Sidebar Navigation (Fixed Left) */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-primaryBg shadow-lg p-6 z-20 hidden md:block">
        <h2 className="text-xl font-bold mb-4">Research Sections</h2>
        <nav className="flex flex-col space-y-4">
          <a href="#overview" className="text-primaryText hover:text-accent transition">Overview</a>
          <a href="#methodology-analysis" className="text-primaryText hover:text-accent transition">Methodology & Analysis</a>
          <a href="#outcomes" className="text-primaryText hover:text-accent transition">Outcomes</a>
        </nav>
      </aside>

      {/* Landing Section with Background Image */}
      <div
        className="relative bg-cover bg-center h-screen flex flex-col justify-center items-center text-center px-6 md:ml-64"
        style={{ backgroundImage: `url(${basePath}/Ramp_Project.png)` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-0" style={{ backdropFilter: 'blur(5px)' }}></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">
            Effects of Postural Sway and Illumination on Affordance Perception
          </h1>
          <p className="text-lg text-secondaryText text-center">
            Exploring how lighting and movement influence the way we perceive affordances, with implications for balance, safety, and virtual reality applications.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="justify-center items-center p-6 w-full overflow-y-auto snap-y snap-mandatory">
        <section className="max-w-3xl mx-auto space-y-12">
        <div id="overview" className="py-6 min-h-screen flex flex-col justify-center space-y-24 snap-start">
            <div>
              <h2 className="text-lg font-semibold">1. Introduction</h2>
              <p>Affordances represent the possibilities for action within an environment (Gibson, 1977). This research investigates how postural sway and illumination interact to influence affordance perception, particularly the ability to stand on sloped surfaces.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold">2. Research Objectives</h2>
              <ul className="list-disc list-inside">
                <li>Examine the relationship between lighting conditions and postural sway.</li>
                <li>Investigate whether increased postural sway enhances affordance perception.</li>
                <li>Explore how virtual reality (VR) can be used to measure affordance perception.</li>
                <li>Provide insights applicable to real-world scenarios, such as mobility and safety considerations.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-semibold">3. Background & Significance</h2>
              <p>Lighting conditions significantly impact perception and movement. Previous studies indicate that reduced lighting increases postural sway as individuals move more to gather additional sensory input.</p>
              <h3 className="text-md font-semibold mt-2">Key Insights from Literature</h3>
              <ul className="list-disc list-inside">
                <li>Low light conditions increase postural sway.</li>
                <li>Exploratory movements provide more perceptual data for affordance judgments.</li>
                <li>Affordance perception is crucial in daily decision-making (e.g., stepping onto slopes, crossing roads, avoiding falls).</li>
              </ul>
            </div>
          </div>

          <div id="methodology-analysis" className="py-6 min-h-screen flex flex-col justify-center space-y-24 snap-start">
            
            
            <div >
              <h3 className="text-md font-semibold">5. Participants</h3>
              <ul className="list-disc list-inside">
                <li>25 to 30 participants recruited from psychology courses.</li>
                <li>Incentivized with course credit.</li>
                <li>Ethical approval obtained from the Institutional Review Board (IRB).</li>
              </ul>
            </div>

            <div >
              <h3 className="text-md font-semibold">6. Experimental Setup</h3>
              <ul className="list-disc list-inside">
                <li>Conducted in the Perception, Action, and Cognition Lab.</li>
                <li>Utilized a VR system (Unity + Oculus Pro headset).</li>
                <li>Participants judged whether they could stand on virtual ramps (10°–50° slope).</li>
              </ul>
            </div>

            <div >
              <h3 className="text-md font-semibold">7. Hypothesis</h3>
              <ul className="list-disc list-inside">
                <li>Under dim lighting, standing participants will exhibit the most exploratory movements (postural sway).</li>
                <li>Limited movement (leaning against a wall) will reduce perceptual accuracy, especially in low light.</li>
                <li>Perceptual accuracy is highest under bright light and full mobility.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-md font-semibold">8. Data Analysis</h3>
              <ul className="list-disc list-inside">
                <li>Head movement complexity analyzed using MATLAB.</li>
                <li>Multiple logistic regression to assess the impact of light and movement on affordance perception.</li>
              </ul>
            </div>
          </div>

          <div id="outcomes" className="py-6 min-h-screen flex flex-col justify-center space-y-24  snap-start">

            <div >
              <h2 className="text-lg font-semibold">9. Expected Outcomes</h2>
              <ul className="list-disc list-inside">
                <li>Identification of conditions that enhance or impair affordance perception.</li>
                <li>Insights into human balance and fall-risk prediction.</li>
                <li>Practical applications for virtual reality training, rehabilitation, and safety-oriented environment design.</li>
              </ul>
            </div>
            
          <div >
            <h2 className="text-lg font-semibold">10. References</h2>
            <p className="text-secondaryText text-sm">
              Brooke-Wavell, K., et al. (2002). Influence of the visual environment on postural stability.<br/>
              Gibson, J. J. (1977). The theory of affordances.<br/>
              Hajnal, A., et al. (2018). Fractality of body movements predicts perception of affordances.<br/>
              Overstreet, T. R. (in preparation). Effects of Ambient Light Intensity on Affordance Perception.
            </p>
          </div>

          </div>



        </section>
      </main>
    </div>
  );
}
