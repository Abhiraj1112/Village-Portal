import { schemesData } from "../data/schemesData";

export default function SchemesPage() {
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
          py-8
          text-white
          sm:px-8
          lg:px-10
          "
        >

          <h1
            className="
            text-3xl
            font-black
            sm:text-5xl
            "
          >
            विकास योजनाएँ
          </h1>

          <p
            className="
            mt-4
            max-w-2xl
            text-sm
            leading-7
            text-emerald-50
            sm:text-base
            "
          >
            गांव की योजनाएँ, प्रगति और पारदर्शिता
            को डिजिटल रूप में देखें।
          </p>

        </section>

        {/* GRID */}

        <section
          className="
          mt-8
          grid
          grid-cols-1
          gap-5
          md:grid-cols-2
          xl:grid-cols-3
          "
        >

          {schemesData.map((item) => (

            <div
              key={item.id}
              className="
              rounded-[2rem]
              bg-white
              p-5
              shadow-md
              transition
              hover:-translate-y-1
              "
            >

              <div
                className="
                flex
                flex-col
                gap-3
                sm:flex-row
                sm:items-start
                sm:justify-between
                "
              >

                <h2
                  className="
                  text-xl
                  font-bold
                  text-slate-900
                  "
                >
                  {item.title}
                </h2>

                <div
                  className="
                  inline-flex
                  w-fit
                  rounded-full
                  bg-emerald-100
                  px-4
                  py-2
                  text-sm
                  "
                >
                  {item.status}
                </div>

              </div>

              <p
                className="
                mt-4
                leading-7
                text-slate-600
                "
              >
                {item.desc}
              </p>

              <div
                className="
                mt-5
                grid
                gap-3
                sm:grid-cols-2
                "
              >

                <div
                  className="
                  rounded-2xl
                  bg-slate-100
                  p-4
                  "
                >
                  श्रेणी
                  <div className="font-bold">
                    {item.category}
                  </div>
                </div>

                <div
                  className="
                  rounded-2xl
                  bg-slate-100
                  p-4
                  "
                >
                  बजट
                  <div className="font-bold">
                    {item.budget}
                  </div>
                </div>

              </div>

              <div className="mt-6">

                <div
                  className="
                  flex
                  justify-between
                  "
                >
                  <span>प्रगति</span>

                  <span>
                    {item.progress}%
                  </span>
                </div>

                <div
                  className="
                  mt-3
                  h-3
                  overflow-hidden
                  rounded-full
                  bg-slate-200
                  "
                >

                  <div
                    style={{
                      width: `${item.progress}%`,
                    }}
                    className="
                    h-full
                    rounded-full
                    bg-emerald-600
                    "
                  />

                </div>

              </div>

            </div>

          ))}

        </section>

      </div>

    </div>
  );
}