import { panchayatData } from "../data/panchayatData";

export default function PanchayatPortal() {
  return (
    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* HERO */}

        <section
          className="
          rounded-[2rem]
          bg-gradient-to-br
          from-emerald-600
          via-emerald-700
          to-teal-700
          px-6
          py-10
          text-white
          "
        >

          <div className="max-w-3xl">

            <h1
              className="
              text-3xl
              font-black
              sm:text-5xl
              "
            >
              पंचायत पोर्टल
            </h1>

            <p
              className="
              mt-4
              leading-8
              text-emerald-50
              "
            >
              पंचायत की जानकारी, सेवाएँ और
              गांव के विकास की पारदर्शिता।
            </p>

          </div>

        </section>

        {/* TOP CARDS */}

        <section
          className="
          mt-8
          grid
          gap-5
          sm:grid-cols-2
          lg:grid-cols-3
          "
        >

          <div
            className="
            rounded-[2rem]
            bg-white
            p-6
            shadow-md
            "
          >
            <p className="text-sm text-slate-500">
              पंचायत प्रमुख
            </p>

            <h2
              className="
              mt-3
              text-2xl
              font-black
              "
            >
              {panchayatData.sarpanch}
            </h2>
          </div>

          <div
            className="
            rounded-[2rem]
            bg-white
            p-6
            shadow-md
            "
          >
            <p className="font-bold">
              घोषणाएँ
            </p>

            <div className="mt-4 space-y-3">

              {
                panchayatData
                .announcements
                .map((a)=>(

                  <div
                    key={a}
                    className="
                    rounded-xl
                    bg-slate-100
                    p-3
                    "
                  >
                    {a}
                  </div>

                ))
              }

            </div>

          </div>

          <div
            className="
            rounded-[2rem]
            bg-white
            p-6
            shadow-md
            "
          >

            <p className="font-bold">
              सेवाएँ
            </p>

            <div
              className="
              mt-4
              grid
              grid-cols-2
              gap-3
              "
            >

              {
                panchayatData
                .services
                .map((s)=>(

                  <div
                    key={s}
                    className="
                    rounded-xl
                    bg-emerald-50
                    p-3
                    text-sm
                    "
                  >
                    {s}
                  </div>

                ))
              }

            </div>

          </div>

        </section>

        {/* MEETINGS */}

        <section
          className="
          mt-8
          rounded-[2rem]
          bg-white
          p-6
          shadow-md
          "
        >

          <h2
            className="
            text-2xl
            font-black
            "
          >
            पंचायत बैठकें
          </h2>

          <div
            className="
            mt-6
            grid
            gap-5
            md:grid-cols-2
            xl:grid-cols-3
            "
          >

            {
              panchayatData
              .meetings
              .map((m)=>(

                <div
                  key={m.title}
                  className="
                  rounded-3xl
                  border
                  p-5
                  "
                >

                  <div className="text-sm text-slate-500">
                    {m.date}
                  </div>

                  <h3
                    className="
                    mt-3
                    text-lg
                    font-bold
                    "
                  >
                    {m.title}
                  </h3>

                  <div
                    className="
                    mt-5
                    inline-flex
                    rounded-full
                    bg-emerald-100
                    px-4
                    py-2
                    text-sm
                    "
                  >
                    {m.status}
                  </div>

                </div>

              ))
            }

          </div>

        </section>

      </div>

    </div>
  );
}