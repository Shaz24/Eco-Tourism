import Header from "@/components/Header";
import HomestayGrid from "@/components/HomestayGrid";

const Homestays = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <HomestayGrid />
      </div>
    </div>
  );
};

export default Homestays;