export default function SplitHeadline({ agencyRef }) {
  return (
    <h1 className="overflow-visible font-futura-headline font-extrabold text-white text-[56px] leading-[54px] sm:text-[104px] sm:leading-[96px] lg:text-[92px] lg:leading-[84px] xl:text-[112px] xl:leading-[100px] 2xl:text-[166px] 2xl:leading-[148px]">
      AI-Powered Digital Solutions That Move Buisness{" "}
      <span
        ref={agencyRef}
        className="inline-block font-instrument-serif italic mt-[-50px] max-3xl:mt-[-10px] font-normal text-[#DE2D26]"
      >
        Forward
      </span>
    </h1>
  );
}
