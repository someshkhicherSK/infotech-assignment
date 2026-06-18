import { FaCheckCircle } from "react-icons/fa";
import Button from "./Button";

const features = [
  "End-To-End Compliance Support",
  "Regulatory Filings Made Simple",
  "Tailored Solutions For Independent Analysts & Firms",
];

export default function Hero() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 items-center gap-12">
          {/* Left Content */}
          <div>
            <h1
              className="
  text-[38px] leading-[48px]
  md:text-[54px] md:leading-[75px]
  lg:text-[64px] lg:leading-[85px]
  font-bold text-[#121212]
  text-center lg:text-left
"
            >
              Simplifying <br />
              <span className="relative inline-block text-[#4F5DE4]">
                Compliance
                <img
                  src="/images/underline-Vector.png"
                  alt=""
                  className="
      absolute
      left-0
      top-[95%]
      w-full
      pointer-events-none
      "
                />
              </span>{" "}
              For <br />
              Research Analysts
            </h1>
            <p
              className="
                     mt-6
    text-[18px]
    leading-[32px]
    text-[#000000]

    text-center
    max-w-[340px]
    mx-auto

    md:max-w-[620px]
    md:text-center

    lg:max-w-[560px]
    lg:mx-0
    lg:text-left
  "
            >
              Stay Focused On Your Insights—We’ll Handle The Compliance. Our
              Expert Solutions Ensure Your Research Practices Meet Every
              Regulatory Requirement With Confidence And Ease.
            </p>

            {/* Features */}
            <ul className="mt-8 space-y-4">
              {features.map((item) => (
                // <li
                //   key={item}
                //   className="flex items-center gap-3 justify-center lg:justify-start"
                // >
                //   <FaCheckCircle className="text-[#4F5DE4] text-lg shrink-0" />

                //   <span className="text-[18px] text-[#000000]">
                //     {item}
                //   </span>
                // </li>
                <li
                  key={item}
                  className="
    flex
    items-start
    gap-3
    justify-start
    max-w-[500px]
    mx-auto
    lg:mx-0
  "
                >
                  <FaCheckCircle className="text-[#4F5DE4] text-[20px] mt-1 shrink-0" />

                  <span
                    className="
      text-[18px]
      leading-[32px]
      text-[#000000]
      text-left
    "
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="secondary">Get Started</Button>

              <Button variant="primary">Book A Consultation</Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/images/home1.png"
              alt="Hero"
              className="w-full max-w-[720px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
