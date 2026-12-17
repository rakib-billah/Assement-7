import Allproduct from "@/app/product/Allproduct";
import Banner from "@/component/Banner";
import DecreaseSection from "@/component/DecreaseSection";
import IncreaseSection from "@/component/Increase";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <IncreaseSection></IncreaseSection>
      <DecreaseSection></DecreaseSection>
      <Allproduct></Allproduct>
    </div>
  );
}
