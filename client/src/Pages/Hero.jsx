import {
  MessageCircle,
  ArrowRight,
  Check,
  Paperclip,
  Smile,
} from "lucide-react";
import Navbar from "../Components/Navbar";

const Hero = () => {
  return (
    <>
      <Navbar />
      <section className="min-h-[85vh] bg-[#F8F5F0] px-6 py-16 md:px-16 flex items-center">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 bg-[#F2E5DF] text-[#B65343] px-4 py-2 rounded-full text-sm font-medium mb-7">
              <span className="w-2 h-2 bg-[#B65343] rounded-full"></span>A
              better way to connect
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#292522] leading-[1.12] tracking-tight">
              Conversations
              <br />
              that bring
              <br />
              <span className="text-[#C45B49]">people closer.</span>
            </h1>

            <p className="text-[#817A73] text-base md:text-lg leading-8 mt-7 max-w-lg">
              Stay connected with the people who matter. Share messages,
              exchange ideas, and make every conversation feel effortless.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">
              <button className="flex items-center gap-3 bg-[#C45B49] hover:bg-[#A94738] text-white px-7 py-4 rounded-xl font-semibold transition duration-300">
                Start Messaging
                <ArrowRight size={19} />
              </button>

              <button className="px-7 py-4 rounded-xl border border-[#DAD1C7] text-[#514941] font-semibold hover:bg-[#EFEAE3] transition">
                Explore Features
              </button>
            </div>

            <div className="flex items-center gap-3 mt-10">
              <div className="flex -space-x-3">
                <div className="w-9 h-9 rounded-full bg-[#D9A58F] border-2 border-[#F8F5F0]"></div>
                <div className="w-9 h-9 rounded-full bg-[#A7B49A] border-2 border-[#F8F5F0]"></div>
                <div className="w-9 h-9 rounded-full bg-[#E4C58D] border-2 border-[#F8F5F0]"></div>
              </div>

              <p className="text-sm text-[#817A73]">
                Made for meaningful conversations
              </p>
            </div>
          </div>

          {/* Right Chat Preview */}
          <div className="relative">
            {/* Decorative Circle */}
            <div className="absolute -top-8 -right-5 w-32 h-32 bg-[#EAD6C9] rounded-full blur-3xl opacity-60"></div>

            <div className="relative bg-white rounded-3xl shadow-[0_20px_60px_rgba(80,60,40,0.10)] border border-[#EEE8E0] p-6 max-w-md mx-auto">
              {/* Chat Header */}
              <div className="flex justify-between items-center border-b border-[#F0EBE5] pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#E9D5CA] rounded-full flex items-center justify-center text-[#A94738] font-bold text-lg">
                    S
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#292522]">
                      Sophie Williams
                    </h3>
                    <p className="text-xs text-[#8A9A7D]">● Online now</p>
                  </div>
                </div>

                <MessageCircle className="text-[#C45B49]" size={22} />
              </div>

              {/* Messages */}
              <div className="space-y-5 py-7">
                <p className="text-xs text-center text-[#AAA29A]">
                  TODAY, 10:42 AM
                </p>

                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#E9D5CA] flex items-center justify-center text-xs text-[#A94738] font-bold">
                    S
                  </div>

                  <div className="bg-[#F4F0EA] rounded-2xl rounded-tl-sm p-4 max-w-[80%]">
                    <p className="text-sm text-[#514941]">
                      Hey! How's your day going? 😊
                    </p>
                    <span className="text-[10px] text-[#A59C92] mt-2 block">
                      10:42 AM
                    </span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-[#C45B49] text-white rounded-2xl rounded-tr-sm p-4 max-w-[80%]">
                    <p className="text-sm">
                      Pretty good! Just working on something exciting.
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-2">
                      <span className="text-[10px] text-white/70">
                        10:43 AM
                      </span>
                      <Check size={13} />
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#E9D5CA] flex items-center justify-center text-xs text-[#A94738] font-bold">
                    S
                  </div>

                  <div className="bg-[#F4F0EA] rounded-2xl rounded-tl-sm p-4">
                    <p className="text-sm text-[#514941]">
                      That sounds amazing! Tell me more.
                    </p>
                    <span className="text-[10px] text-[#A59C92] mt-2 block">
                      10:44 AM
                    </span>
                  </div>
                </div>
              </div>

              {/* Message Input Preview */}
              <div className="flex items-center gap-3 bg-[#F8F5F0] rounded-xl px-4 py-3">
                <Paperclip size={18} className="text-[#A59C92]" />
                <span className="text-sm text-[#AAA29A] flex-1">
                  Write a message...
                </span>
                <Smile size={19} className="text-[#A59C92]" />
                <button className="bg-[#C45B49] p-2 rounded-lg text-white">
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>

            {/* Floating Label */}
            <div className="absolute -bottom-5 -left-5 bg-white shadow-lg rounded-xl px-5 py-3 border border-[#EEE8E0]">
              <p className="text-xs text-[#817A73]">Your conversations</p>
              <p className="font-semibold text-[#292522]">Always in sync ✨</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
