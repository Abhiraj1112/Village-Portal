import HeroBanner from "./components/HeroBanner";
import SocialMediaPosts from "./components/SocialMediaPosts";
import MobilePortalView from "./components/MobilePortalView";
import SectionHeading from "./components/SectionHeading";

export default function Home() {
  return (
    <main className="min-h-screen bg-[linear-gradient(to_bottom,#f8fafc,#ffffff)]">

      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">

        <HeroBanner />

        <section className="mt-10">

          <SectionHeading
            eyebrow="Portal Vision"
            title="एक ऐसा डिजिटल मंच जो गांव के दिल से जुड़ा हो"
            subtitle="यह डिज़ाइन साफ़, premium और mobile friendly रखा गया है।"
          />

        </section>

        <SocialMediaPosts />

        <MobilePortalView />

      </div>

    </main>
  );
}