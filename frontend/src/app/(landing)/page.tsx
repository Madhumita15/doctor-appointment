
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#100c16] text-gray-200">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-sm mb-6">
            Your Health, Our Priority
          </span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
            Quality Healthcare,
            <span className="text-purple-400"> Just One Click Away.</span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg leading-8 max-w-xl">
            Find experienced doctors, book appointments at your convenience,
            and manage your healthcare journey with MediCare.
            Your health deserves the best care.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              href="/doctors"
              className="px-7 py-3 rounded-lg bg-purple-700 hover:bg-purple-600 text-white font-semibold transition"
            >
              Book Appointment
            </Link>

            <Link
              href="/doctors"
              className="px-7 py-3 rounded-lg border border-purple-500/60 text-purple-300 hover:bg-purple-500/10 font-semibold transition"
            >
              Explore Doctors
            </Link>
          </div>

          <div className="flex gap-8 mt-12">
            <div>
              <h3 className="text-2xl font-bold text-purple-400">24/7</h3>
              <p className="text-sm text-gray-500 mt-1">Easy Access</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400">Easy</h3>
              <p className="text-sm text-gray-500 mt-1">Appointment Booking</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400">Secure</h3>
              <p className="text-sm text-gray-500 mt-1">Patient Records</p>
            </div>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="relative">
          <div className="absolute inset-0 bg-purple-700/20 blur-[100px] rounded-full"></div>

          <div className="relative bg-[#1d1627] border border-purple-500/20 rounded-3xl p-8 md:p-12">
            <div className="w-20 h-20 rounded-2xl bg-purple-600/20 flex items-center justify-center text-5xl mb-8">
              🩺
            </div>

            <h2 className="text-3xl font-bold text-white">
              Better Care Starts Here
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              Connect with qualified healthcare professionals and get
              the care you need without unnecessary hassle.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Find trusted doctors",
                "Schedule appointments easily",
                "Manage your appointments",
                "Stay in control of your healthcare",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-[#17121f] border-y border-purple-900/30 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-purple-400 font-semibold mb-3">
              WHAT WE OFFER
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Healthcare Made Simple
            </h2>

            <p className="text-gray-400 mt-4">
              Everything you need to manage your doctor appointments
              in one convenient place.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">

            {[
              {
                icon: "👨‍⚕️",
                title: "Find Doctors",
                description:
                  "Explore available doctors and choose the right healthcare professional for your needs.",
              },
              {
                icon: "📅",
                title: "Book Appointments",
                description:
                  "Schedule your doctor appointments easily by selecting your preferred date and time.",
              },
              {
                icon: "📋",
                title: "Manage Appointments",
                description:
                  "View your appointment history, track upcoming visits, and cancel appointments when needed.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-[#211a2c] border border-purple-900/40 rounded-2xl p-8 hover:border-purple-500/60 hover:-translate-y-1 transition duration-300"
              >
                <div className="text-4xl mb-6">{service.icon}</div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-7 text-sm">
                  {service.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">

        <div className="text-center mb-14">
          <p className="text-purple-400 font-semibold mb-3">
            DESIGNED FOR EVERYONE
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            A Better Experience for Everyone
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Patient */}
          <div className="bg-[#1d1627] border border-purple-500/20 rounded-2xl p-8 md:p-10">
            <div className="text-4xl mb-6">🧑‍⚕️</div>

            <h3 className="text-2xl font-bold text-white">
              For Patients
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Take control of your healthcare journey with a simple
              appointment management experience.
            </p>

            <ul className="mt-7 space-y-4 text-sm text-gray-300">
              <li>✓ Browse and explore doctors</li>
              <li>✓ Book doctor appointments</li>
              <li>✓ View your appointment history</li>
              <li>✓ Cancel your appointments</li>
            </ul>

            <Link
              href="/doctors"
              className="inline-block mt-8 px-6 py-3 bg-purple-700 hover:bg-purple-600 rounded-lg text-white font-medium transition"
            >
              Find a Doctor
            </Link>
          </div>

          {/* Admin */}
          <div className="bg-[#1d1627] border border-purple-500/20 rounded-2xl p-8 md:p-10">
            <div className="text-4xl mb-6">🖥️</div>

            <h3 className="text-2xl font-bold text-white">
              For Administrators
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Manage the appointment system efficiently and maintain
              visibility over all patient bookings.
            </p>

            <ul className="mt-7 space-y-4 text-sm text-gray-300">
              <li>✓ View all patient appointments</li>
              <li>✓ Monitor booking information</li>
              <li>✓ Manage appointment records</li>
              <li>✓ Keep track of appointment activity</li>
            </ul>

            <Link
              href="/login"
              className="inline-block mt-8 px-6 py-3 border border-purple-500/60 text-purple-300 hover:bg-purple-500/10 rounded-lg font-medium transition"
            >
              Admin Login
            </Link>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#17121f] border-y border-purple-900/30 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          <div className="text-center mb-14">
            <p className="text-purple-400 font-semibold mb-3">
              SIMPLE PROCESS
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-white">
              How It Works
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              {
                number: "01",
                title: "Create Account",
                description: "Register and access your patient account.",
              },
              {
                number: "02",
                title: "Choose a Doctor",
                description: "Explore doctors and find the right one.",
              },
              {
                number: "03",
                title: "Book Appointment",
                description: "Select your preferred date and time.",
              },
              {
                number: "04",
                title: "Manage Booking",
                description: "View or cancel your appointments anytime.",
              },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-700/20 border border-purple-500/30 flex items-center justify-center text-2xl font-bold text-purple-400">
                  {step.number}
                </div>

                <h3 className="text-lg font-bold text-white mt-6">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-6 mt-3">
                  {step.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="bg-gradient-to-r from-purple-900/60 to-[#251735] border border-purple-500/30 rounded-3xl p-10 md:p-16 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Your Health Deserves the Best Care
          </h2>

          <p className="text-gray-300 mt-5 max-w-2xl mx-auto leading-7">
            Dont wait to prioritize your health. Find the right doctor
            and schedule your appointment today.
          </p>

          <Link
            href="/doctors"
            className="inline-block mt-8 px-8 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg text-white font-semibold transition"
          >
            Get Started
          </Link>

        </div>
      </section>

    </main>
  );
}
