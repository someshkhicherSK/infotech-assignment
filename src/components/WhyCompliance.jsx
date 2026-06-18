import { BsFileEarmarkTextFill } from "react-icons/bs";

export default function WhyCompliance() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-12 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Side */}
        <div>
          <h2
            className="
    font-semibold text-[#121212]
    text-center lg:text-left
    text-[30px] leading-[40px]
    sm:text-[34px] sm:leading-[48px]
    md:text-[46px] md:leading-[60px]
    lg:text-[48px] lg:leading-[70px]
  "
          >
            {/* Mobile */}
            <div className="sm:hidden">
              Why <span className="text-[#4F5DE4]">Compliance</span>
              <br />
              <span className="text-[#4F5DE4]">Matters</span> For Research
              <br />
              Analysts
            </div>

            {/* Tablet */}
            <div className="hidden sm:block lg:hidden">
              Why <span className="text-[#4F5DE4]">Compliance Matters</span> For
              <br />
              Research Analysts
            </div>

            {/* Desktop */}
            <div className="hidden lg:block">
              Why <span className="text-[#4F5DE4]">Compliance Matters</span>
              <br />
              For Research Analysts
            </div>
          </h2>

          {/* Paragraph for Mobile & Tablet */}

          <p
            className="
    lg:hidden
    mt-6
    text-[18px]
    leading-[32px]
    text-[#4F4F4F]
    text-center
  "
          >
            In Today's Regulatory Environment, Even A Small Oversight Can Lead
            To <br className="hidden sm:block" />
            Penalties, Reputational Risks, And Loss Of Client Trust. We Help
            Research <br className="hidden sm:block" />
            Analysts And Firms Navigate Complex Compliance Requirements So They
            <br className="hidden sm:block" />
            Can Focus On Delivering High-Quality Research Without Worry.
          </p>

          {/* Image */}
          <div className="relative mt-10 flex justify-center lg:justify-start">
            {/* arrow imgs */}
            <img
              src="/images/Vector2.png"
              alt=""
              className="
    absolute

    /* Mobile */
    top-[-30px]
    right-[30px]
    w-[30px]

    /* Tablet */
    md:top-[-20px]
    md:right-[130px]
    md:w-[40px]

    /* Desktop */
    lg:top-[-90px]
    lg:right-[85px]
    lg:w-[45px]

    pointer-events-none
  "
            />
            {/* Bottom Pattern */}
            <img
              src="/images/Vector1.png"
              alt=""
              className="
    absolute

    /* Mobile */
    left-[-10px]
    bottom-[-20px]
    w-[80px]

    /* Tablet */
    md:left-[-20px]
    md:bottom-[-25px]
    md:w-[100px]

    /* Desktop */
    lg:left-[-55px]
    lg:bottom-[-35px]
    lg:w-[120px]

    pointer-events-none
  "
            />

            {/* Main Image */}
            <img
              src="/images/WhyCompliance.png"
              alt="Compliance"
              className="w-full max-w-[520px]"
            />
          </div>
        </div>

        {/* Right Side */}
        <div>
          {/* Desktop Paragraph */}
          <p
            className="
            hidden lg:block
            text-[18px]
            leading-[32px]
            text-[#4F4F4F]
          "
          >
            In Today's Regulatory Environment, Even A Small Oversight Can Lead
            To Penalties, Reputational Risks, And Loss Of Client Trust. We Help
            Research Analysts And Firms Navigate Complex Compliance Requirements
            So They Can Focus On Delivering High-Quality Research Without Worry.
          </p>

          <div className="space-y-6 mt-8 lg:mt-10">
            {/* Card 1 */}
            <div className="border border-[#E8EBF3] rounded-xl p-5 bg-white">
              <div className="flex gap-4 items-start">
                {/* <IoSearch className="text-[#4F5DE4] text-xl mt-1 shrink-0" /> */}
                <img
                  src="/images/Regulatory Clarity.png"
                  alt="Search Icon"
                  className="w-6 h-6 mt-1 shrink-0"
                />

                <div>
                  <h3 className="text-[19px] lg:text-[20px] font-medium text-[#121212]">
                    Regulatory Clarity
                  </h3>

                  <p className="text-[18px] leading-[32px] text-[#4F4F4F] mt-2">
                    We Decode Complex Compliance Rules Into Simple, Actionable
                    Steps.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="border border-[#E8EBF3] rounded-xl p-5 bg-white">
              <div className="flex gap-4 items-start">
                <BsFileEarmarkTextFill className="text-[#4F5DE4] text-xl mt-1 shrink-0" />

                <div>
                  <h3 className="text-[19px] lg:text-[20px] font-medium text-[#121212]">
                    Hassle-Free Filings Clarity
                  </h3>

                  <p className="text-[18px] leading-[32px] text-[#4F4F4F] mt-2">
                    From Registration To Ongoing Reporting—We Manage It
                    End-To-End.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="border border-[#E8EBF3] rounded-xl p-5 bg-white">
              <div className="flex gap-4 items-start">
                <img
                  src="/images/Risk Protection.png"
                  alt="Search Icon"
                  className="w-6 h-6 mt-1 shrink-0"
                />
                <div>
                  <h3 className="text-[19px] lg:text-[20px] font-medium text-[#121212]">
                    Risk Protection
                  </h3>

                  <p className="text-[18px] leading-[32px] text-[#4F4F4F] mt-2">
                    Stay Ahead Of Audits, Inspections, And Compliance Gaps With
                    Proactive Support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
