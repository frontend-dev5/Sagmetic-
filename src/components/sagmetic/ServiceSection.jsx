import MainServiceCard from "./MainServiceCard";

export default function ServiceSection() {
  return (
    <>
      <section className="service-section max-md:pb-[50px]  max-lg:pb-[70px] max-2xl:pb-[100px] pb-[120px]">
        <div className="container">
          <MainServiceCard />
        </div>
      </section>
    </>
  );
}
