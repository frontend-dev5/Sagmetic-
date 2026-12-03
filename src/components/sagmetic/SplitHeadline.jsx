export default function SplitHeadline({ agencyRef }) {
  return (
    <h1 className="overflow-visible font-futura-headline font-extrabold text-white  max-2xl:max-w-[700px]  max-xl:max-w-[600px]">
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
