import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function App() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/academy.json")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  if (!data) return <div className="p-10">Loading...</div>;

  const section = "py-20 px-6 md:px-16";

  return (
    <div className="bg-sky-50 text-gray-800">

      {/* HERO */}
      <section
        className="w-full h-screen bg-cover bg-no-repeat bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${data.hero.image})` }}
      >
        <div className="bg-black/50 p-10 rounded-xl">
          <h1 className="text-5xl text-white font-bold">{data.hero.title}</h1>
          <p className="mt-4 text-white">{data.hero.subtitle}</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className={section}>
        <h2 className="text-3xl font-bold text-center mb-8">About</h2>
        <p className="max-w-3xl mx-auto text-center">
          {data.about.description}
        </p>
      </section>

      {/* COACHES */}
      <section className={`${section} bg-sky-100`}>
        <h2 className="text-3xl font-bold text-center mb-10">Coaches</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {data.coaches.map((c: any, i: number) => (
            <div key={i} className="bg-white rounded-xl shadow overflow-hidden">
              <img src={c.image} className="h-56 w-full object-cover" />
              <div className="p-6 text-center">
                <h3 className="font-semibold text-lg">{c.name}</h3>
                <p className="text-sm">{c.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMS */}

{/* PROGRAMS */}
<section className="py-20 px-6 md:px-16">

  <h2 className="text-3xl font-bold text-center mb-12 text-sky-900">
    Training Programs
  </h2>

  <div className="flex overflow-x-auto gap-6 pb-4">

    {data.programs.map((program: any, i: number) => (

      <motion.div
        key={i}
        whileHover={{ scale: 1.04 }}
        className="min-w-[280px] bg-white rounded-xl shadow-lg p-6"
      >

        <h3 className="text-xl font-semibold text-sky-800">
          {program.title}
        </h3>

        <p className="text-gray-600 mt-2">
          {program.description}
        </p>

        <ul className="mt-4 space-y-2">

          {program.points.map((point: string, j: number) => (

            <li key={j} className="flex items-start gap-2 text-sm text-gray-700">

              <span className="text-sky-600">✔</span>

              <span>{point}</span>

            </li>

          ))}

        </ul>

      </motion.div>

    ))}

  </div>

</section>


      {/* SCHEDULE */}
      <section className={`${section} bg-sky-100`}>
        <h2 className="text-3xl font-bold text-center mb-10">Training Schedule</h2>

        <div className="max-w-xl mx-auto">
          {data.schedule.map((s: any, i: number) => (
            <div
              key={i}
              className="flex justify-between border-b py-3"
            >
              <span>{s.program}</span>
              <span>{s.time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FACILITIES */}

{/* FACILITIES */}
<section className="py-20 px-6 md:px-16">

  <h2 className="text-3xl font-bold text-center mb-12 text-sky-900">
    Facilities
  </h2>

  <div className="flex overflow-x-auto gap-6 pb-4">

    {data.facilities.map((facility: any, i: number) => (

      <motion.div
        key={i}
        whileHover={{ scale: 1.04 }}
        className="min-w-[280px] bg-white rounded-xl shadow-lg overflow-hidden"
      >

        <img
          src={facility.image}
          className="w-full h-[180px] object-cover"
        />

        <div className="p-5">

          <h3 className="text-lg font-semibold text-sky-800">
            {facility.title}
          </h3>

          <p className="text-sm text-gray-600 mt-2">
            {facility.description}
          </p>

        </div>

      </motion.div>

    ))}

  </div>

</section>


      {/* GALLERY */}
      <section className="py-20 px-6 md:px-16 bg-sky-100"> <h2 className="text-3xl font-bold text-center mb-12 text-sky-900"> Gallery </h2> <div className="flex overflow-x-auto gap-6 pb-4"> {data.gallery.map((item: any, i: number) => ( <motion.div key={i} whileHover={{ scale: 1.05 }} className="min-w-[260px]" > <img src={item.image} className="w-full h-[200px] object-cover rounded-lg shadow" /> <p className="text-sm text-center mt-3 text-gray-700"> {item.caption} </p> </motion.div> ))} </div> </section>

      {/* TESTIMONIALS */}

{/* TESTIMONIALS */}
<section className="py-20 px-6 md:px-16">

  <h2 className="text-3xl font-bold text-center mb-12 text-sky-900">
    Testimonials
  </h2>

  <div className="flex overflow-x-auto gap-6 pb-4 snap-x">

    {data.testimonials.map((testimonial: any, i: number) => (

      <motion.div
        key={i}
        whileHover={{ scale: 1.03 }}
        className="min-w-[300px] bg-white rounded-xl shadow-lg p-6 snap-start"
      >

        <p className="text-gray-700 italic">
          "{testimonial.message}"
        </p>

        <div className="mt-4">

          <p className="font-semibold text-sky-800">
            {testimonial.name}
          </p>

          <p className="text-sm text-gray-500">
            {testimonial.role}
          </p>

        </div>

      </motion.div>

    ))}

  </div>

</section>


      {/* FEES */}
      <section className={`${section} bg-sky-100`}>
        <h2 className="text-3xl font-bold text-center mb-10">Fees</h2>

        <div className="max-w-xl mx-auto">
          {data.fees.map((f: any, i: number) => (
            <div
              key={i}
              className="flex justify-between border-b py-3"
            >
              <span>{f.program}</span>
              <span>{f.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* LOCATION */}
      <section className={section}>
        <h2 className="text-3xl font-bold text-center mb-8">Location</h2>
        <p className="text-center">{data.location.address}</p>
      </section>

      {/* CONTACT */}
      <section className={`${section} bg-sky-200`}>
        <h2 className="text-3xl font-bold text-center mb-10">Contact</h2>

        <div className="text-center space-y-2">
          <p>📞 {data.contact.phone}</p>
          <p>📧 {data.contact.email}</p>
        </div>
      </section>

    </div>
  );
}
