import { Link } from "react-router-dom";

const FUNDRAISER_URL = "https://www.globalgiving.org/fundraisers/88992/";

export default function Donate() {
  return (
    <div className="w-full text-[#0D1B2A] pb-16">
      {/* Hero Section */}
      <div 
        className="relative w-full h-80 md:h-96 bg-cover bg-center flex items-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1600&q=80')` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 w-full z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-md">
            Support SCPAF
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        
        {/* Intro Text */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0D1B2A] leading-snug">
              You Are The Difference
            </h2>
          </div>
          <div>
            <p className="text-slate-700 leading-relaxed text-base md:text-lg mb-4">
              For far too many, on too many days to count, you are THE DIFFERENCE. The difference between a painful existence and a hopeful life... you're the difference.
            </p>
            <p className="text-slate-700 leading-relaxed text-base md:text-lg">
              What you do and all that you give makes the difference in our ability to service those countless individuals who live daily with Sickle Cell Disease.
            </p>
          </div>
        </div>

        <section className="bg-white border border-slate-200 rounded-xl shadow-md p-8 md:p-12 max-w-4xl mx-auto mb-16 text-center" aria-labelledby="online-giving">
          <h3 id="online-giving" className="text-2xl font-bold text-[#0D1B2A] mb-3">
            Give online
          </h3>
          <p className="text-slate-700 mb-6">
            Continue to GlobalGiving to view our current fundraiser and choose your donation.
          </p>
          <a
            href={FUNDRAISER_URL}
            className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-lg shadow transition text-lg"
          >
            Donate on GlobalGiving
          </a>
        </section>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-slate-100 rounded-lg border border-slate-200 p-8 text-center flex flex-col justify-between shadow-sm">
            <div>
              <h4 className="font-bold text-xl text-[#0D1B2A] mb-4">Sponsor an event</h4>
              <p className="text-slate-600 text-sm mb-6">
                Partner with us for community workshops, awareness campaigns, and major annual programs.
              </p>
            </div>
            <div>
              <Link to="/sponsors/become-a-sponsor" className="inline-block bg-[#20818B] hover:bg-[#18666f] text-white font-semibold px-6 py-2.5 rounded transition text-sm">
                Learn about sponsorship
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Contact Footer Banner */}
        <div className="bg-slate-100 border border-slate-300 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row items-center">
          <div className="bg-[#8C2532] text-white w-full md:w-1/3 p-8 flex items-center justify-center text-center">
            <h3 className="text-xl md:text-2xl font-bold">
              Volunteer with SCPAF
            </h3>
          </div>
          <div className="w-full md:w-2/3 p-8 text-center md:text-left">
            <p className="text-slate-700 mb-2">Have questions or prefer to give offline?</p>
            <p className="text-xl md:text-2xl font-bold text-[#20818B]">
              Call us at <a href="tel:+1 (902)7897763" className="hover:underline">+ 1 (902) 789-7763</a>
            </p>
            <p className="text-sm text-slate-600 mt-2">
              Email inquiries: <a href="mailto:contact@stopsicklecelldisease.org" className="text-red-600 font-semibold hover:underline">contact@stopsicklecelldisease.org</a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
