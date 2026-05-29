import Button from "@mui/material/Button";

import { FONT_CHIVO_MONO } from "@/lib/fonts";

import SolutionCard from "./common/solution-card";
import { solutionsData } from "./constants/solutionsData";

export default function SolutionsSection() {
  return (
    <section className="relative overflow-hidden pt-6 lg:py-12 mx-auto max-w-[1440px]">
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 gap-10 xl:gap-[150px] min-[1440px]:grid-cols-[507px_1fr]">
          <div className="xl:sticky xl:top-24 self-start h-fit">
            <h2 className="max-w-[410px] text-[32px] leading-[1.1] tracking-[-1.5px] text-white sm:text-[30px] lg:text-[37px]">
              All of our solutions are tailor-made to your needs
            </h2>

            <Button
              variant="outlined"
              className="hero-btn-secondary mt-8! !sm:mt-12"
              data-transition="all"
              sx={{
                fontFamily: FONT_CHIVO_MONO,
                width: 210,
                height: 48,
                fontSize: 15,
                fontWeight: 400,
                borderRadius: "10px",
                border: "1px solid #E9F4F9",
                color: "#E9F4F9",
                mt: { xs: 4, sm: 6 },
              }}
            >
              {" "}
              Request Demo
            </Button>
          </div>

          <div className="relative w-full min-[1440px]:max-w-[614px]">
            <div className="absolute bottom-[-50px] md:bottom-[131px] right-[-19px] md:right-[-112px] z-0 w-[100px] sm:w-[200px] md:w-[556.77px] h-[100px] sm:h-[200px] md:h-[556.77px] rounded-full opacity-[0.1] bg-[linear-gradient(103.43deg,#00B4FD_-1.02%,#003ACE_83.53%)] blur-[100px]" />

            <div className="grid w-full grid-cols-1 gap-x-10 sm:gap-x-[76px] gap-y-10 sm:gap-y-[52px] sm:grid-cols-2 md:grid-cols-2 min-[1440px]:grid-cols-2">
              {solutionsData.map((item) => (
                <div key={item.id} className="w-full sm:w-[268px] max-w-full">
                  <SolutionCard
                    title={item.title}
                    description={item.description}
                    icon={item.icon}
                    buttonText={item.buttonText}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
